// CITYNEW_HOST_BEGIN
let lrCityRuntime=null;
let lrCityRouteSnapshot=null,lrCityPhase='boot',lrCityPosition=NaN,lrCityError=null,lrCityLatest=null;
const lrCityPastZones=[];
function lrCityRoute(s){
  // The only reservation source is the existing live road. Never place a building
  // past where a future bridge/tunnel could begin before its actual schedule is known.
  const t=tunnelObj?.zone,b=bridgeObj?.zone;
  if(!t||!b)throw new Error('Missing road reservations');
  const signature=[t.startZ,t.endZ,b.startZ,b.endZ];
  if(lrCityRouteSnapshot?.every((v,i)=>v===signature[i]))return;
  if(lrCityRouteSnapshot){
    for(const [i,kind] of [[0,'tunnel'],[2,'bridge']]){
      if(lrCityRouteSnapshot[i]!==signature[i]||lrCityRouteSnapshot[i+1]!==signature[i+1]){
        const z=lrCityRouteSnapshot;
        lrCityPastZones.push({kind,start:z[i],end:z[i+1]});
      }
    }
  }
  lrCityRouteSnapshot=signature;
  const lo=Math.floor((s-2400)/48)*48;
  for(let i=lrCityPastZones.length-1;i>=0;i--){
    if(lrCityPastZones[i].end+LR_CITY_PORTALS.outer(lrCityPastZones[i].kind)+400<lo)lrCityPastZones.splice(i,1);
  }
  // A newly announced route can affect a site's whole parcel, not just its anchor.
  // Keep the 120m context beyond the sealed layout; current camera/load distances stay untouched.
  const hi=Math.floor((Math.min(t.endZ+230+1800-LR_CITY_PORTALS.outer('tunnel'),
    b.endZ+230+2100-LR_CITY_PORTALS.outer('bridge'))-124)/48)*48;
  const portals=[...lrCityPastZones,{kind:'tunnel',start:t.startZ,end:t.endZ},{kind:'bridge',start:b.startZ,end:b.endZ}];
  const exclusions=portals.map(q=>{const pad=q.kind==='tunnel'?22:40;return {from:q.start-pad,to:q.end+pad};});
  lrCityRuntime.setRoute({sealedRange:[lo,hi],exclusions,portals});
}
function lrCityHazeSmooth(x){
  const q=Math.min(1,Math.max(0,x));
  return q*q*(3-2*q);
}
function lrCityHazeOutside(s,z,pre,post){
  if(!z)return 1;
  if(s<z.startZ)return lrCityHazeSmooth((z.startZ-s-pre)/180);
  // Both route objects are recycled after exit+230 m. Finish the release
  // before then so replacing the old live zone cannot cause a fog jump.
  return lrCityHazeSmooth((s-z.endZ-post)/(222-post));
}
function lrCityFogExposure(s){
  return lrCityHazeSmooth((ENV.fogDensity-.0044)/.00055)*
    lrCityHazeOutside(s,tunnelObj?.zone,285,96)*lrCityHazeOutside(s,bridgeObj?.zone,325,145);
}
function lrCityStep(cover=false){
  const s=STATE.carZ;
  lrCityRoute(s);
  if(s!==lrCityPosition){lrCityRuntime.setOrigin(s);lrCityPosition=s;}
  // Prepare a fixed envelope even when pointed straight ahead. A quick sideways
  // head turn changes only the renderer's real frustum, not the loaded footprint.
  const main=LR_NEW_CITY.actualCameraHorizon(THREE,s,camera);
  const prepare=LR_NEW_CITY.gazeReserve(s,camera);
  const mirror=LR_NEW_CITY.actualCameraHorizon(THREE,s,MIRROR_RT.camC)??[s-144,s+12];
  lrCityRuntime.setNight(ENV.nightFactor);
  lrCityRuntime.setFogExposure(lrCityFogExposure(s));
  const r=lrCityRuntime.step({s,speedMps:Math.abs(STATE.speed)/3.6,
    main,mirror,prepare,detailM:730},{cover});
  lrCityLatest=r;
  return r;
}
function lrCivicStreetSnapshot(){
  const out=[];
  const group=(pool,r,kind,side)=>{for(const o of pool){
    const p=o?.worldZ;if(Number.isFinite(p)&&p>-198)out.push({from:p-r,to:p+r,kind,side});
  }};
  group(crosswalkPool,12,'crosswalk');
  group(bayPool,44,'bay',1);
  group(stationPool,10,'station',1);
  return out;
}
async function lrCityOpen(){
  const seed=SEED_ACTIVE?SEED_VAL:(crypto.getRandomValues(new Uint32Array(1))[0]>>>0);
  lrCityRuntime=LR_NEW_CITY.create({THREE,scene,seed,capacity:96,jobsPerTick:1,warmDetails:true,
    lotsPerJob:2,budgetMs:1.35,streetAreas:lrCivicStreetSnapshot});
  const started=performance.now();
  for(let i=0;i<380;i++){
    const r=lrCityStep(true);
    if(r.ready&&r.closeReady&&r.reserveReady&&r.detailMissing===0){
      lrCityPhase='ready';
      window.LIGHTRAIN_CLEAN_CITY=Object.freeze({report:()=>({...lrCityRuntime.report(),phase:lrCityPhase,
        coverMs:Math.round(lrCityCoverMs),zM:STATE.carZ,seed,last:lrCityLatest,error:lrCityError})});
      lrCityCoverMs=performance.now()-started;
      return;
    }
    await new Promise(requestAnimationFrame);
  }
  lrCityPhase='failed';
  throw new Error('前方街区准备超时，不进入空场景');
}
let lrCityCoverMs=0;
function lrCityTick(){
  if(!lrCityRuntime||lrCityPhase!=='ready'||STATE.contextLost||document.hidden)return;
  try{lrCityStep();}catch(e){
    lrCityError=String(e?.message??e).slice(0,180);lrCityPhase='failed';
    releaseAllInputs();STATE.paused=true;
    UI.toast(LR_RELEASE_ID + ' 街区准备失败，已停止驾驶。请重新打开本文件；若仍失败，可打开保留的上一版 FRAME1。',7300);
    console.error('[' + LR_RELEASE_ID + '] 街区准备失败',lrCityError);
  }
}
