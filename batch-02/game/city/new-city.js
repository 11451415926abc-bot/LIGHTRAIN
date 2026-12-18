// CITYNEW_MODULE_BEGIN
/* New LIGHTRAIN city, no legacy city runtime dependency. */
const LR_NEW_CITY=(()=>{
"use strict";

/* LIGHTRAIN clean-room layout and deadline scheduler. Pure route data. */
const CELL=48,PLOT=24,MIN_CLEAR=0.45;
const compactProspectiveSite={zones:[],portals:[]};
const leadForSpeed=mps=>Math.max(192,mps*3.8);
const detailLead=mps=>Math.max(46,mps*1.75);
const closeFront=140;
const finite=Number.isFinite;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const overlap=(a,b)=>a[0]<b[1]&&b[0]<a[1];
function hash(seed,n,v=0){
  const lo=n>>>0, hi=Math.floor(n/4294967296)>>>0;
  let a=(seed ^ Math.imul(lo,0x81dab12d) ^ Math.imul(hi,0xd3a2646d) ^ Math.imul(v,0x9e3779b1))>>>0;
  a=Math.imul(a^(a>>>16),0x21f0aaad);a=Math.imul(a^(a>>>15),0x735a2d97);
  return (a^(a>>>15))>>>0;
}
function fr(seed,n,v){return hash(seed,n,v)/4294967296;}
function span(v){
  if(!v||!finite(v[0])||!finite(v[1])||v[1]<=v[0])return null;
  return [Number(v[0]),Number(v[1])];
}
function rules(spec){
  const extent=span(spec?.sealedRange);
  if(!extent)return null;
  const zones=[];
  for(const z of spec.exclusions??[]){
    const s=span([z.from,z.to]); if(!s)continue;
    const mask=z.side===-1?1:z.side===1?2:3;
    zones.push([s[0],s[1],mask]);
  }
  zones.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
  const portals=LR_CITY_PORTALS.edges(spec?.portals);
  return {lo:extent[0],hi:extent[1],zones,portals,influence:LR_CITY_PORTALS.intervals(portals),frontage:null};
}
const lotCenter=(lane,side,seed)=>(lane+.5)*PLOT+(fr(seed,lane,27+side)-.5)*1.05;
function frontage(seed,r){
  if(!r.portals.length)return null;
  if(r.frontage?.seed!==seed){
    r.frontage={seed,...LR_CITY_PORTALS.prepare(r.portals,r.lo,r.hi,r.zones,seed,hash,(lane,side)=>lotCenter(lane,side,seed))};
  }
  return r.frontage;
}
function lotLayout(cell,seed,r){
  const available=[];
  for(const side of [-1,1])for(let i=0;i<2;i++){
    const lane=cell*2+i;
    const a=lane*PLOT,b=a+PLOT;
    if(a<r.lo||b>r.hi)continue;
    const site=LR_CITY_SITE_LANE.study(lane,side,seed,hash,r);
    if(site){
      if(site.kind==='empty')continue;
      const buffer=site.kind==='buffer',m=LR_CITY_DISTRICTS.get(lane,side,seed,hash,buffer?'culture':'fuel');
      const s=buffer?(lane+.5)*PLOT:site.s;
      available.push({...m,id:lane+":"+side,side,s,front:buffer?17.9:17.9,width:buffer?18:68,depth:buffer?2.5:28,
        height:buffer?1.23:6.2,civicKind:buffer?'fuel-buffer':'fuel',siteKind:site.kind,siteBlock:site.block,
        siteCenter:site.s,siteOffset:lane-site.anchor,accessWidth:0,vehicleAccess:false,
        tone:hash(seed,lane,171+side)%7,light:fr(seed,lane,141+side)});
      continue;
    }
    const original=LR_CITY_DISTRICTS.get(lane,side,seed,hash);
    const s=lotCenter(lane,side,seed);
    const reach=original.width*.5+.38+MIN_CLEAR;
    const near=LR_CITY_PORTALS.filter(r.portals,LR_CITY_PORTALS.footprint(lane,original.civicKind))[0];
    // Whole leased plot (plus the drive-facing apron) protects the structure. A
    // compact civil pocket has no gate; its actual props stay away from plot edges.
    const road=near?[a,b]:[s-reach,s+reach];
    if(LR_CITY_PORTALS.hard(road,side,r.zones))continue;
    const mix=LR_CITY_PORTALS.place(r.portals,lane,side,seed,hash,original,s,frontage(seed,r)?.target);
    if(mix.vehicleAccess&&LR_CITY_PORTALS.hard(LR_CITY_PORTALS.footprint(lane,mix.civicKind),side,r.zones))continue;
    // Keep oil-station approaches and their adjacent plots at the exact former
    // dimensions. Entry lots, portal transitions and displaced uses keep theirs too.
    const stationNeighbor=side===-1&&(
      (lane%5===0&&LR_CITY_SITE_LANE.study(lane-1,side,seed,hash,compactProspectiveSite))||
      ((lane%5+5)%5===4&&LR_CITY_SITE_LANE.study(lane+1,side,seed,hash,compactProspectiveSite)));
    const compact=!stationNeighbor&&!mix.portalRole&&!mix.relocated&&!mix.vehicleAccess&&!mix.accessWidth;
    // Shared seam key: if the seed keeps a through passage on one edge, BOTH
    // neighbors keep their former shape. One side's code does not infer the other.
    const sharedPassage=hash(seed,lane,963+side)%7===0||hash(seed,lane+1,963+side)%7===0;
    const stackWidth=compact&&!sharedPassage?Math.max(mix.width,21.65+.65*fr(seed,lane,1364+side)):mix.width;
    const alley=!mix.portalRole&&!mix.vehicleAccess&&!mix.accessWidth&&hash(seed,lane,850+side)%5<2;
    available.push({
      id:lane+":"+side,side,s,...mix,width:stackWidth,alley,closeFrontageMask:compact?((hash(seed,lane+1,963+side)%7!==0?1:0)|(hash(seed,lane,963+side)%7!==0?2:0)):0,
      compactGround:!stationNeighbor&&!mix.portalRole,linkedPassage:sharedPassage,stationNeighbor:!!stationNeighbor,
      tone:hash(seed,lane,171+side)%7, light:fr(seed,lane,141+side)
    });
  }
  return available;
}

function createCityScheduler(adapter,opts={}){
  for(const op of ["create","shell","detail","mountShell","mountDetail","discard"])if(typeof adapter[op]!=="function")throw new Error("missing city adapter "+op);
  const seed=opts.seed>>>0,cap=clamp(Math.floor(opts.capacity??84),8,96);
  const now=opts.now??(()=>performance.now());
  const cells=new Map();
  const stats={ticks:0,totalJobs:0,lastMs:0,maxJobMs:0,maxTickMs:0,lastPlannerMs:0,maxPlannerMs:0,maxFrameCpuMs:0,nearBlocked:0,zoneRevisions:0,invalidatedLayouts:0,peak:0,late:0,lateDetail:0,peakQueue:0,alloc:0,retired:0,errors:0,failedStage:null};
  let route=null,routeReady=false,lastBody=0,zoneKey="",epoch=0,planKey="",idleKey="",idleState=null;
  let plannedCells=[],chosenCells=new Map();
  const layouts=new Map();
  const budget=opts.budgetMs??1.7, limit=clamp(Math.floor(opts.jobsPerTick??1),1,5);
  const txnMax=clamp(Math.floor(opts.lotsPerJob??1),1,4);
  const maxScan=cap;
  const warmDetails=opts.warmDetails===true;
  let recentShell=null,recentDetail=null;
  const mountLedger={shellDriving:0,detailDriving:0,lateDetailMountsUnder435M:0,lateShellDemand:0,recoveredNearShells:0};

  function readView(view){
    const s=Number(view?.s);if(!finite(s)||Math.abs(s)>(2**41))return null;
    const main=span(view.main)??[s-42,s+950];
    const mirror=span(view.mirror)??[s-145,s+28];
    const speed=clamp(Math.abs(Number(view.speedMps)||0),0,110);
    const detailDist=clamp(Number(view.detailM)||225,32,850);
    const prepare=span(view.prepare)??[s-920,s+1560];
    return {s,main,mirror,prepare,speed,detailDist};
  }
  function transition(v){
    if(v===null)return false;
    const newRules=rules(v);
    if(!newRules)return false;
    const oldBands=route?[...route.zones,...route.influence]:[];
    const newBands=[...newRules.zones,...newRules.influence];
    const key=JSON.stringify([newRules.lo,newRules.hi,newBands]);
    if(key!==zoneKey){
      const active=new Set(newBands.map(q=>JSON.stringify(q)));
      const previous=new Set(oldBands.map(q=>JSON.stringify(q)));
      const delta=[];
      for(const q of oldBands)if(!active.has(JSON.stringify(q)))delta.push(q);
      for(const q of newBands)if(!previous.has(JSON.stringify(q)))delta.push(q);
      if(route&&(route.lo!==newRules.lo||route.hi!==newRules.hi))delta.push(...newRules.influence);
      for(const c of layouts.keys()){
        const cell=[c*CELL,(c+1)*CELL];
        if(delta.some(q=>overlap(cell,q))){layouts.delete(c);stats.invalidatedLayouts++;}
      }
      zoneKey=key;epoch++;stats.zoneRevisions++;
    }
    route=newRules;
    routeReady=true;
    return true;
  }
  function plan(v){
    const low=Math.min(v.main[0],v.mirror[0],v.prepare[0])-40, high=Math.max(v.main[1],v.mirror[1],v.prepare[1])+leadForSpeed(v.speed);
    const desired=[];
    let a=Math.floor(low/CELL),b=Math.floor(high/CELL);
    if(b-a+1>maxScan||b-a+1>cap)throw new RangeError("requested camera ranges exceed city capacity; visibility was not trimmed");
    for(let c=a;c<=b;c++){
      const edge=[c*CELL,(c+1)*CELL],near=overlap(edge,v.main)||overlap(edge,v.mirror);
      const detail=overlap(edge,[v.s-100,v.s+v.detailDist+detailLead(v.speed)])||overlap(edge,v.mirror);
      const fullySealed=edge[0]>=route.lo&&edge[1]<=route.hi;
      let planned=layouts.get(c);
      if(fullySealed&&!planned){
        const layout=lotLayout(c,seed,route);
        planned={layout,sig:layout.map(l=>[l.id,l.civicKind,l.portalRole,l.portalKey,l.relocated?.from,l.siteKind,l.alley,l.width,l.compactGround,l.stationNeighbor].join("/")).join(",")};
        if(layouts.size>=cap*2)layouts.delete(layouts.keys().next().value);
        layouts.set(c,planned);
      }
      const layout=fullySealed?planned.layout:[],sig=fullySealed?planned.sig:"";
      const gap=Math.max(0,edge[0]-Math.max(v.main[1],v.mirror[1]),Math.min(v.main[0],v.mirror[0])-edge[1]);
      const eyeGap=Math.max(0,edge[0]-v.s,v.s-edge[1]);
      const close=overlap(edge,[v.s-20,v.s+closeFront])||overlap(edge,v.mirror);
      desired.push({c,edge,near,detail:detail||close,close,layout,sig,fullySealed,gap,eyeGap});
    }
    return desired;
  }
  function liveKey(v){
    const a=(x)=>Math.floor(x/CELL),b=(x)=>Math.ceil(x/CELL)-1;
    const low=Math.min(v.main[0],v.mirror[0],v.prepare[0]),high=Math.max(v.main[1],v.mirror[1],v.prepare[1]);
    return [
      epoch,Math.ceil(route.lo/CELL),Math.floor(route.hi/CELL),
      a(v.main[0]),b(v.main[1]),a(v.mirror[0]),b(v.mirror[1]),
      a(v.prepare[0]),b(v.prepare[1]),
      a(low-40),a(high+leadForSpeed(v.speed)),a(low-64),b(high+72),
      a(v.s-100),b(v.s+v.detailDist+detailLead(v.speed)),
      a(v.s-20),b(v.s+closeFront),a(v.s),b(v.s+100)
    ].join(":");
  }
  function ent(m){
    let e=cells.get(m.c);
    if(e&&e.sig!==m.sig){e.retire=true;e.replace=true;return null;}
    if(e)return e;
    if(cells.size>=cap || !m.fullySealed)return null;
    if(!m.layout.length)return null;
    const root=adapter.create(m.c,m.edge[0],m.layout);
    e={c:m.c,sig:m.sig,root,layout:m.layout,shell:0,detail:0,shellMounted:false,detailMounted:false,retire:false,replace:false};
    cells.set(m.c,e);stats.alloc++;stats.peak=Math.max(stats.peak,cells.size);
    return e;
  }
  function runOne(job,view,cover){
    const data=job.m;
    if(job.phase==="retire"){
      const e=job.e;
      const complete=adapter.discard(e.root);
      if(complete!==false){cells.delete(e.c);stats.retired++;}
      return;
    }
    let e=cells.get(data.c);
    if(!e){
      const begun=now();
      e=ent(data);
      if(e){
        // Piggyback no more than the existing two-lot work slice, and only
        // while creation has headroom. Geometry and 40-matrix slices stay exact.
        const end=Math.min(e.layout.length,txnMax), headroom=Math.max(.20,budget-.38);
        for(;e.shell<end&&now()-begun<headroom;e.shell++)adapter.shell(e.root,e.layout[e.shell]);
      }
      return;
    }
    if(e.retire)return;
    if(job.phase==="mountShell"){
      if(adapter.mountShell(e.root)!==false){
        e.shellMounted=true;
        recentShell={cell:e.c,aheadM:data.edge[0]-view.s,cover};
        if(!cover){
          mountLedger.shellDriving++;
          if(data.eyeGap<100)mountLedger.recoveredNearShells++;
        }
      }
      return;
    }
    if(job.phase==="mountDetail"){
      if(adapter.mountDetail(e.root)!==false){
        e.detailMounted=true;
        const aheadM=data.edge[0]-view.s;
        recentDetail={cell:e.c,aheadM,cover};
        if(!cover){
          mountLedger.detailDriving++;
          if(aheadM>=0&&aheadM<435)mountLedger.lateDetailMountsUnder435M++;
        }
      }
      return;
    }
    const end=Math.min(e.layout.length,e[job.phase]+txnMax);
    for(;e[job.phase]<end;e[job.phase]++)adapter[job.phase](e.root,e.layout[e[job.phase]]);
  }
  function score(m,p){
    if(p==="retire")return 0.2;
    const stage=p==="create"?0:p==="shell"?1:p==="mountShell"?2:p==="detail"?5:6;
    const forward=m.edge[1]>lastBody;
    // An unresolved shell has priority before its view deadline, not just after
    // it enters the frustum. Exact route exclusions and the resident cap still apply.
    if(stage<=2&&(m.near||(forward&&m.gap<=192))){
      return (m.near?-780:-280)+stage*8+Math.min(1700,m.eyeGap)*.09;
    }
    const wind=forward?0:65;
    const detailSoon=stage>=5&&(m.close||forward&&m.eyeGap<505);
    return stage*15+(m.near?0:550)+(stage>=5?m.eyeGap:m.gap*.8)+wind-(detailSoon?135:0);
  }
  function frame(view,options={}){
    const tickStarted=now();
    const v=readView(view);
    if(!v||!routeReady)return {ready:false,reason:"missing valid view or sealed route snapshot"};
    stats.ticks++;
    lastBody=v.s;
    const key=liveKey(v)+(options.cover?":cover":":drive");
    if(idleState&&key===idleKey){
      if(!options.cover){
        if(!idleState.ready)stats.late++;
        if(!idleState.closeReady)stats.lateDetail++;
        stats.nearBlocked+=idleState.nearBlocked;
        mountLedger.lateShellDemand+=idleState.nearBlocked;
      }
      stats.lastMs=0;
      stats.lastPlannerMs=now()-tickStarted;
      stats.maxFrameCpuMs=Math.max(stats.maxFrameCpuMs,stats.lastPlannerMs);
      return idleState;
    }
    if(key!==planKey){
      plannedCells=plan(v);chosenCells=new Map(plannedCells.map(t=>[t.c,t]));planKey=key;
    }
    const desired=plannedCells,selected=chosenCells;
    const jobs=[];
    for(const e of cells.values()){
      const m=selected.get(e.c);
      if(!m) {
        const edge=[e.c*CELL,(e.c+1)*CELL];
        const protect=[Math.min(v.main[0],v.mirror[0],v.prepare[0])-64,Math.max(v.main[1],v.mirror[1],v.prepare[1])+72];
        if(!overlap(edge,protect))e.retire=true;
      }
      // A route revision cannot turn an already visible city lot into a forbidden footprint:
      // generation is sealed by host. Refuse that change instead of silently popping geometry.
      if(m?.fullySealed&&m.sig!==e.sig){
        if(e.shellMounted)throw new Error("host changed occupied exclusions inside a sealed city cell "+e.c);
        e.retire=true;e.replace=true;
      }
      if(e.retire)jobs.push({phase:"retire",e,p:score(null,"retire")});
    }
    let nearBlocked=0;
    for(const m of desired){
      if(!m.fullySealed||!m.layout.length)continue;
      const e=cells.get(m.c);
      if(e?.retire)continue;
      // Keep the request alive even when a stall consumes its visibility margin.
      // Never hide an admitted shell or fill a reserved bridge/tunnel plot.
      if(!options.cover&&m.eyeGap<100&&!e?.shellMounted)nearBlocked++;
      let phase;
      if(!e)phase="create";
      else if(e.shell<e.layout.length)phase="shell";
      else if(!e.shellMounted)phase="mountShell";
      else if(m.detail&&e.detail<e.layout.length)phase="detail";
      else if(m.detail&&!e.detailMounted)phase="mountDetail";
      if(phase)jobs.push({m,phase,p:score(m,phase)});
    }
    jobs.sort((a,b)=>a.p-b.p||(a.m?.c??a.e.c)-(b.m?.c??b.e.c));
    stats.peakQueue=Math.max(stats.peakQueue,jobs.length);
    const at=now();let n=0;
    stats.lastPlannerMs=at-tickStarted;
    stats.maxPlannerMs=Math.max(stats.maxPlannerMs,stats.lastPlannerMs);
    const count=options.cover?Math.min(6,Math.max(limit,3)):v.speed>=15?Math.max(limit,2):limit;
    const ceiling=options.cover?Math.max(4,budget):budget;
    for(const j of jobs){
      const spent=now()-at;
      if(n>=count||spent>=ceiling||!options.cover&&n>0&&spent>.64)break;
      if(j.phase==="create"&&cells.size>=cap) continue;
      if(j.phase==="detail"&&jobs.some(k=>k.phase==="mountShell"&&k.m.near))continue;
      const t=now();
      try{runOne(j,v,!!options.cover);}catch(err){stats.errors++;stats.failedStage=j.phase;throw err;}
      stats.maxJobMs=Math.max(stats.maxJobMs,now()-t);
      n++;
    }
    stats.totalJobs+=n;
    stats.lastMs=now()-at;
    stats.maxTickMs=Math.max(stats.maxTickMs,stats.lastMs);
    const missing=desired.filter(m=>m.near&&(!m.fullySealed||(m.layout.length&&!cells.get(m.c)?.shellMounted)));
    const closeMissing=desired.filter(m=>m.close&&(!m.fullySealed||(m.layout.length&&!cells.get(m.c)?.detailMounted)));
    const reserveMissing=desired.filter(m=>overlap(m.edge,v.prepare)&&(!m.fullySealed||(m.layout.length&&!cells.get(m.c)?.shellMounted)));
    const detailMissing=warmDetails&&options.cover?desired.reduce((n,m)=>
      n+Number(m.detail&&(!m.fullySealed||(m.layout.length&&!cells.get(m.c)?.detailMounted))),0):0;
    if(missing.length&&!options.cover)stats.late++;
    if(closeMissing.length&&!options.cover)stats.lateDetail++;
    stats.nearBlocked+=nearBlocked;
    mountLedger.lateShellDemand+=nearBlocked;
    stats.maxFrameCpuMs=Math.max(stats.maxFrameCpuMs,now()-tickStarted);
    const status={ready:missing.length===0,closeReady:closeMissing.length===0,closeMissing:closeMissing.length,reserveReady:reserveMissing.length===0,lateCells:missing.map(m=>m.c),reserveMissing:reserveMissing.length,
      detailMissing,jobs:n,queued:jobs.length-n,nearBlocked,resident:cells.size};
    if(!jobs.length){idleKey=key;idleState=status;}
    else {idleState=null;idleKey="";}
    return status;
  }
  function rebase(originM){if(!finite(originM))return false;adapter.setOrigin?.(originM);return true;}
  function report(){
    let shell=0,detail=0,queuedRetire=0;
    for(const e of cells.values()){if(e.shellMounted)shell++;if(e.detailMounted)detail++;if(e.retire)queuedRetire++;}
    return {...stats,liveCells:cells.size,mountedShell:shell,mountedDetail:detail,queuedRetire,capacity:cap,layoutCache:layouts.size,
      mountLedger:{...mountLedger},recentShell,recentDetail};
  }
  function stop(){for(const e of cells.values())adapter.discard(e.root,true);cells.clear();}
  return {route:transition,frame,rebase,report,stop};
}


// Civic silhouette/details are authored independently from the loading scheduler.
const {structure,furnishing}=LR_CIVIC_MODELS;
const cameraScratch=new WeakMap();
function actualCameraHorizon(THREE,playerS,camera){
  if(!camera?.isPerspectiveCamera||!finite(playerS))return null;
  if(!cameraScratch.has(camera))cameraScratch.set(camera,{
    wp:new THREE.Vector3(),q:new THREE.Quaternion(),d:new THREE.Vector3(),v0:new THREE.Vector2(),v1:new THREE.Vector2()
  });
  const {wp,q,d,v0,v1}=cameraScratch.get(camera);
  camera.getWorldPosition(wp);camera.getWorldQuaternion(q);
  // Camera-space frustum has a flat far plane, not far*normalized-ray cap.
  // getViewBounds respects film offsets, zoom, and view offsets.
  if(typeof camera.getViewBounds==="function")camera.getViewBounds(camera.far,v0,v1);
  else{
    const y=camera.far*Math.tan(camera.fov*Math.PI/360)/camera.zoom;
    v0.set(-y*camera.aspect,-y);v1.set(y*camera.aspect,y);
  }
  let a=playerS-wp.z,b=a;
  for(const x of [v0.x,v1.x])for(const y of [v0.y,v1.y]){
    const z=d.set(x,y,-camera.far).applyQuaternion(q).z;
    a=Math.min(a,playerS-wp.z-z);b=Math.max(b,playerS-wp.z-z);
  }
  return [a-1,b+1];
}
function gazeReserve(playerS,camera,limits={}){
  if(!finite(playerS)||!camera?.isPerspectiveCamera)return null;
  // v1 real chassis/eye limits plus small headroom; maxVFov includes speed widening.
  const yaw=clamp(limits.yaw??1.42,0,Math.PI/2), pitch=clamp(limits.pitch??.77,0,.99), roll=clamp(limits.roll??.10,0,.24);
  const z=camera.far,t=Math.tan(Math.max(camera.fov,limits.maxVFov??65.5)*Math.PI/360)/Math.max(.01,camera.zoom);
  const a=z*t*camera.aspect,b=z*t;
  // Bound yaw/pitch with roll before pitch; include the real far-plane diagonal, not its center.
  const x=a+b*Math.sin(roll),y=b+a*Math.sin(roll);
  const lowZ=z*Math.cos(pitch)-y*Math.sin(pitch);
  const back=(lowZ>=0?Math.max(0,x*Math.sin(yaw)-lowZ*Math.cos(yaw)):Math.hypot(x,lowZ))+10;
  const front=Math.hypot(z,a,b)+10;
  return [playerS-back,playerS+front];
}

// CITYHAZE1: replace only the fog calculation of the two existing city materials.
function cityFogMaterial(THREE,scene){
  const T=window.TSL;
  if(!T||!THREE.MeshStandardNodeMaterial||!scene.fog?.isFogExp2){
    throw new Error("City fog requires the stock WebGPU FogExp2 path");
  }
  const fog=scene.fog;
  const color=T.reference('color','color',fog).setGroup(T.renderGroup);
  const density=T.reference('density','float',fog).setGroup(T.renderGroup);
  const exposure=T.uniform(0,'float').setGroup(T.renderGroup);
  const start=180,width=104,resume=545,resumeWidth=208,relief=.91;
  const integral=(z,a,w)=>{
    const u=z.sub(a).div(w).clamp(0,1).toVar();
    return u.mul(u,u).mul(T.float(1).sub(u.mul(.5))).mul(w).add(z.sub(a+w).max(0));
  };
  class CityFogMaterial extends THREE.MeshStandardNodeMaterial{
    customProgramCacheKey(){return super.customProgramCacheKey()+"|LR-city-haze-v2";}
    setupFog(builder,out){
      if(!builder.fogNode) return super.setupFog(builder,out);
      const nativeView=builder.context.getViewZ;
      const viewZ=(nativeView?.(this)||T.positionView.z).negate().toVar();
      // Ease the middle-distance absorption; restore the original slope in
      // the far field before the frustum edge. Neither integral can affect
      // the actual central mirror's view, which has a 130 m far plane.
      const a=integral(viewZ,start,width).sub(integral(viewZ,resume,resumeWidth));
      const effective=viewZ.sub(a.mul(exposure,relief)).toVar();
      const factor=density.mul(density,effective,effective).negate().exp().oneMinus();
      return T.vec4(factor.toFloat().mix(out.rgb,color.toVec3()),out.a);
    }
  }
  return {make:p=>new CityFogMaterial(p),set:x=>{exposure.value=clamp(x,0,1);},value:()=>exposure.value};
}

function threeAdapter(THREE,scene,config){
  if(!THREE||!scene?.add)throw new Error("cleanroom city needs Three.js and actual world scene");
  let current=0,anchor=0,lastNight=-1;
  const root=new THREE.Group();root.name="LIGHTRAIN_CLEAN_CITY";scene.add(root);
  const haze=cityFogMaterial(THREE,scene);
  const resources={
    wall:haze.make({roughness:.87,metalness:.025}),
    window:haze.make({roughness:.54,metalness:.12,emissive:0x76716a,emissiveIntensity:.14})
  };
  LR_CITY_GRAIN.install(THREE,window.TSL,resources.wall);
  const signs=LR_CITY_SIGNS.make(THREE,haze);
  const unit=new THREE.BoxGeometry(1,1,1),mat4=new THREE.Matrix4(),col=new THREE.Color();
  const v0=new THREE.Vector3(),v1=new THREE.Vector3();
  // Two-triangle source-linked spill; same rain/night inputs as wet pavement.
  const T=window.TSL,spills=new Map(),nearSpills=new Set();
  let spillMirror=false;
  function setSpillMirror(flag){spillMirror=!!flag;for(const b of nearSpills)b.visible=!spillMirror;}
  const spillGeo=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI*.5);
  const spillWet=T.reference('value','float',ROAD_SHADER_UNIFORMS.uWetness).setGroup(T.renderGroup);
  const spillClock=T.reference('value','float',ROAD_SHADER_UNIFORMS.uTime).setGroup(T.renderGroup);
  const spillNight=T.uniform(1,'float').setGroup(T.renderGroup);
  const spillMat=new THREE.MeshBasicNodeMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:true,fog:false});
  spillMat.name='lr_city_anchored_wet_shop_spill';
  spillMat.opacityNode=T.Fn(()=>{
    const uv=T.uv(),u=uv.x,t=T.abs(uv.y.sub(.5)).mul(2);
    const across=T.smoothstep(0,.64,u).mul(T.smoothstep(0,.10,u.oneMinus()));
    const shoulder=T.smoothstep(.28,1,t).oneMinus();
    const wobble=T.sin(u.mul(27).add(uv.y.mul(11)).add(spillClock.mul(2.65))).mul(.026,spillWet);
    const movingSide=T.abs(uv.y.sub(.5).add(wobble)).mul(2);
    const focal=T.smoothstep(.12,.58,movingSide).oneMinus();
    const towardEye=T.cameraPosition.sub(T.positionWorld).normalize();
    const fres=T.pow(T.clamp(towardEye.y,0,1).oneMinus(),3);
    const depthFade=T.smoothstep(52,85,T.length(T.positionView)).oneMinus();
    const rough=T.float(.77).add(T.cos(u.mul(38).add(uv.y.mul(19)).add(spillClock.mul(3.4))).mul(.15));
    const spec=focal.mul(rough,spillWet,spillWet,T.float(.4).add(fres.mul(.60))).mul(.32);
    return across.mul(shoulder.mul(.22).add(spec),depthFade,spillNight);
  })();
  const spillTransform=new THREE.Matrix4(),spillSize=new THREE.Vector3(),spillColor=new THREE.Color();
  const spillKinds=new Set(['convenience','supermarket','restaurant','inn','clinic','cafe','market','arcade','culture']);
  let spillVisibilityAt=NaN;
  function showSpill(batch,at){
    const near=at+48>=current-91&&at<=current+91;
    if(near)nearSpills.add(batch);else nearSpills.delete(batch);
    batch.visible=near&&!spillMirror;
  }
  function mountSpill(e){
    if(!e.spills.length)return null;
    const b=new THREE.InstancedMesh(spillGeo,spillMat,e.spills.length);
    b.name='city:'+e.i+':shop-pavement'; b.userData.shopPavement=true;
    for(let i=0;i<e.spills.length;i++){
      const a=e.spills[i], hi=Math.min(17.84,Math.abs(a.x)-.25),lo=Math.max(9.15,hi-6.10),side=Math.sign(a.x);
      spillTransform.makeRotationY(side<0?Math.PI:0).scale(spillSize.set(hi-lo,1,a.width));
      spillTransform.setPosition(side*(hi+lo)*.5,.226,e.at-a.s);
      b.setMatrixAt(i,spillTransform);
      b.setColorAt(i,spillColor.setHex(a.hex));
    }
    b.instanceMatrix.needsUpdate=true;b.instanceColor.needsUpdate=true;b.computeBoundingSphere();
    showSpill(b,e.at);spills.set(e.i,b);return b;
  }
  const live=new Map(),types=["wall","window"];
  function append(e,phase,l){
    return (type,x,y,z,w,h,d,c,rz=0,finish=0)=>e.data[phase][type].push([x,y,e.at-l.s+z,w,h,d,c,rz,finish]);
  }
  function mount(e,phase){
    let y=e.bake[phase];
    if(!y){
      const part=new THREE.Group();part.name=phase;
      y=e.bake[phase]={part,t:0,i:0,batch:null};
    }
    while(y.t<types.length){
      const type=types[y.t],xs=e.data[phase][type];
      if(!xs.length){y.t++;continue;}
      if(!y.batch){
        const batch=new THREE.InstancedMesh(unit,resources[type],xs.length);
        batch.name="city:"+e.i+":"+phase+":"+type;
        batch.userData.cleanroomCity=true;
        y.batch=batch;y.i=0;y.bounds=new THREE.Box3();
        y.part.add(batch);e.batches.push(batch);
      }
      const batch=y.batch,end=Math.min(xs.length,y.i+40);
      for(let i=y.i;i<end;i++){
        const p=xs[i];
        const angle=p[7],ca=Math.cos(angle),sa=Math.sin(angle);
        if(angle)mat4.set(ca*p[3],-sa*p[4],0,p[0],sa*p[3],ca*p[4],0,p[1],0,0,p[5],p[2],0,0,0,1);
        else {mat4.makeScale(p[3],p[4],p[5]);mat4.setPosition(p[0],p[1],p[2]);}
        batch.setMatrixAt(i,mat4);
        col.setHex(p[6]);
        if(type==="wall")LR_CITY_GRAIN.encodeColor(col,p[8]);
        batch.setColorAt(i,col);
        const bx=(Math.abs(ca)*p[3]+Math.abs(sa)*p[4])*.5,by=(Math.abs(sa)*p[3]+Math.abs(ca)*p[4])*.5;
        v0.set(p[0]-bx,p[1]-by,p[2]-p[5]*.5);
        v1.set(p[0]+bx,p[1]+by,p[2]+p[5]*.5);
        y.bounds.expandByPoint(v0);y.bounds.expandByPoint(v1);
      }
      y.i=end;
      if(end<xs.length)return false;
      batch.instanceMatrix.needsUpdate=true;
      if(batch.instanceColor)batch.instanceColor.needsUpdate=true;
      batch.boundingBox=y.bounds;
      batch.boundingSphere=y.bounds.getBoundingSphere(new THREE.Sphere());
      y.t++;y.batch=null;
      if(y.t<types.length&&e.data[phase][types[y.t]].length)return false;
    }
    if(phase==="detail"){
      const spill=mountSpill(e);if(spill){y.part.add(spill);e.batches.push(spill);}
      e.spills=null;
      const boardMesh=signs.mesh(e.boards,e.i);
      if(boardMesh){y.part.add(boardMesh);e.batches.push(boardMesh);}
      e.boards=null;
    }
    e.node.add(y.part);
    e.data[phase]=null;e.bake[phase]=null;
    if(phase==="shell"&&e.node.parent!==root)root.add(e.node);
    return true;
  }
  function create(i,at,lots){
    const node=new THREE.Group();node.name="cityCell:"+i;node.position.z=anchor-at;
    // Own four compact descriptions, plus at most two fixtures. No per-render layout scan.
    const source=config.streetAreas?.()??[];
    const fixtures=LR_CITY_STREETKIT.plan(i,config.seed,{known:true,areas:source,lots});
    // The fixture strip is between existing tree pits and the second potential tactile stripe.
    // A lane-updated historic station can later move to this cell; its shelter ends at |x|=10.95,
    // and its standing / pedestrian strip is in front of x=13, not on this fixture strip.
    for(const f of fixtures)f.x=f.side*14.78;
    node.userData.civicLots=lots.map(l=>[l.civicKind,l.district,l.side,l.s,l.front,l.width,l.height,
      l.accessWidth,l.portalRole??null,l.portalKey??null,l.portalZ??null,l.relocated??null,
      l.siteKind??null,l.alley===true,l.siteCenter??null]);
    const e={i,at,node,lots,fixtures,boards:[],shops:[],spills:[],batches:[],bake:{shell:null,detail:null},data:{shell:{wall:[],window:[]},detail:{wall:[],window:[]}}};
    live.set(i,e);return e;
  }
  function discard(e,all){
    nearSpills.delete(spills.get(e.i));spills.delete(e.i);
    if(e.node.parent)e.node.removeFromParent();
    do {
      const batch=e.batches.pop();
      if(batch){batch.removeFromParent();if(batch.userData.citySign)batch.geometry.dispose();else batch.dispose();}
    }while(all&&e.batches.length);
    if(!e.batches.length){live.delete(e.i);return true;}
    return false;
  }
  function setOrigin(next){
    current=next;
    if(Math.abs(current-anchor)>16384){
      anchor=Math.floor(current/256)*256;
      for(const e of live.values())e.node.position.z=anchor-e.at;
    }
    root.position.z=current-anchor;
    if(!finite(spillVisibilityAt)||Math.abs(current-spillVisibilityAt)>=2){
      spillVisibilityAt=current;for(const [i,b] of spills)showSpill(b,i*CELL);
    }
  }
  function nearShop(x,s){
    let d2=Infinity,shop=null;
    const i=Math.floor(s/CELL);
    for(let j=i-1;j<=i+1;j++){
      const e=live.get(j);if(e?.node.parent!==root||e.data.detail)continue;
      for(const p of e.shops){
        const d=p.s-s;if(Math.abs(d)>=19)continue;
        const v=d*d+.35*(p.x-x)**2;
        if(v<d2){d2=v;shop=p;}
      }
    }
    return shop?{userData:{glowHex:shop.hex},position:{x:shop.x,z:s-shop.s}}:null;
  }
  function openingAt(side,s,halfSpan,narrow){
    // Rail/tree already update for motion. Consult only the pertinent cells; nothing is generated here.
    const cell=Math.floor(s/CELL);
    for(let j=cell-1;j<=cell+1;j++){
      const e=live.get(j);if(!e)continue;
      for(const l of e.lots)if(l.side===side&&l.accessWidth&&(!narrow||l.vehicleAccess)&&
        Math.abs(l.s-s)<l.accessWidth*.5+halfSpan)return true;
    }
    return false;
  }
  function setNight(n){
    const k=clamp(Number(n),0,1);
    if(!finite(k)||Math.abs(k-lastNight)<.006)return;
    lastNight=k;
    resources.window.emissiveIntensity=.035+.163*k;
    spillNight.value=k;
  }
  return {root,create,setOrigin,setSpillMirror,nearShop,openingAt,discard,setNight,setFogExposure:haze.set,fogExposure:haze.value,shell(e,l){
      const emit=append(e,"shell",l);
      if(l.siteKind==='station'){LR_CITY_FUEL_SITE.shell(l,emit);return;}
      if(l.siteKind==='buffer'){LR_CITY_SITE_LANE.buffer(l,emit);return;}
      (l.portalRole==='pocket'?LR_CITY_PORTALS.shell:structure)(l,emit);
      if(l.compactGround)LR_CITY_BACKLOTS.base(l,emit);
      if(l.alley)LR_CITY_BACKLOTS.shell(l,emit);
    },
    detail(e,l){
      const emit=append(e,"detail",l);
      if(l.portalRole==='pocket'){LR_CITY_PORTALS.detail(l,emit);return;}
      if(l.siteKind==='buffer')return;
      if(l.siteKind==='station'){
        LR_CITY_FUEL_SITE.detail(l,emit);
        return;
      }
      if(l.alley)LR_CITY_BACKLOTS.detail(l,emit);
      // Map the ambient center to the *emitted* ground pane: close frontage is
      // piecewise, so mapping a full pane's two edges can move its real center.
      const panes=spillKinds.has(l.civicKind)?[]:null;
      const z=furnishing(l,panes?(...p)=>{
        emit(...p);
        if(p[0]==="window"&&p[2]<3.30)panes.push([p[1],l.s-p[3],p[7]]);
      }:emit);
      if(z)e.shops.push(z);
      if(z&&panes?.length){
        let best=null,bestD=Infinity;
        for(const p of panes){
          if(p[2]!==z.hex)continue;
          const score=Math.abs(p[1]-z.s)+Math.abs(p[0]-z.x)*3;
          if(score<bestD){bestD=score;best=p;}
        }
        if(best){
          const width=Math.min(clamp(l.width*.55,4.5,12),Math.max(2.2,l.width-2*Math.abs(l.s-best[1])-.5));
          e.spills.push({x:best[0],s:best[1],hex:best[2],width});
        }
      }
      const p=LR_CIVIC_MODELS.signPlacement(l);
      e.boards.push({key:l.civicKind,side:l.side,x:l.side*(l.front+p.dx),y:p.h,
        z:e.at-l.s+p.relZ,w:p.w,h:p.height});
      const v=LR_CIVIC_MODELS.verticalPlacement(l);
      if(v)e.boards.push({key:l.civicKind,side:l.side,x:l.side*(l.front+v.dx),y:v.h,
        z:e.at-l.s+v.relZ,w:v.w,h:v.height,vertical:true});
      const fixture=e.fixtures.find(f=>f.side===l.side&&Math.floor(f.s/PLOT)===Math.floor(l.s/PLOT));
      if(fixture)LR_CITY_STREETKIT.emit(fixture,(tag,x,y,s,w,h,d,c)=>emit(tag,x,y,l.s-s,w,h,d,c));
    },
    mountShell:e=>mount(e,"shell"),mountDetail:e=>mount(e,"detail"),
    dispose(){root.removeFromParent();signs.dispose();for(const m of Object.values(resources))m.dispose();unit.dispose();spillGeo.dispose();spillMat.dispose();}};
}
function create(config){
  const adapter=threeAdapter(config.THREE,config.scene,config);
  const core=createCityScheduler(adapter,config);
  return Object.freeze({
    setRoute:core.route,setOrigin:core.rebase,step:core.frame,report:()=>({...core.report(),cityFogExposure:adapter.fogExposure()}),
    setSpillMirror:adapter.setSpillMirror,nearShop:adapter.nearShop,openingAt:adapter.openingAt,setNight:adapter.setNight,setFogExposure:adapter.setFogExposure,
    stop(){core.stop();adapter.dispose();},node:adapter.root
  });
}
return Object.freeze({create,actualCameraHorizon,gazeReserve,createCityScheduler,lotLayout,routeRules:rules,structure,furnishing});
})();
