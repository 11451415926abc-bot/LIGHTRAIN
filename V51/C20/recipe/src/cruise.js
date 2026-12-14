/* P05. Scope all hooks to this offline test build. */
const P17LAB=(()=>{
 const el=id=>document.getElementById('P'+id),root=el('17'),put=(id,s)=>{let e=el(id);if(e.textContent!==String(s))e.textContent=s};
 const f=(x,d=1)=>Number.isFinite(x)?x.toFixed(d):'—', n=(x,d=3)=>Number.isFinite(x)?+x.toFixed(d):null;
 const stamp=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
 const span=(k,name)=>'<span id="Pr'+k+'">'+name+'<b id="P'+k+'">—</b></span>';
 function make(id,fields){el(id).innerHTML=fields.split(' ').map(s=>{let [k,l]=s.split('|');return id==='percent'?'<div><small>'+l+'</small><b id="P'+k+'">—</b></div>':span(k,l)}).join('')}
 make('percent','last|当前 P50|P50 P95|P95 P99|P99 max|最慢');
 make('bucket','b25|>25 b33|>33 b50|>50 b100|>100 jitter|轻抖');
 make('cost','up|更新 ms sub|提交 ms gpu|GPU ms');
 make('draw','dc|绘制 主|主 镜|镜 珠|珠');
 make('tri','tris|三角形 mir|镜次数 drop|珠次数');
 make('memory','geo|几何 tex|纹理 prog|程序 mb|缓存MiB');
 make('ratio','dpr|DPR cap|上限 dev|屏幕 cool|冷却s');
 make('env','exp|曝光 fog|雾密度 light|亮灯/总 gate|效果降级');
 make('cars','same|同向 opp|对向 lane|变道 yield|让行 near|最近m');
 make('error','aeb|AEB hit|碰撞 clip|穿模 warn|软警 err|硬错');
 make('weather','rain|实雨 wet|玻湿 wiper|雨刷 roof|遮蔽 br|桥');
 el('rdc').className='accent';
 const names=['城区','隧道','连接','大桥'],bounds=[350,1350,2470,3170,4520,5520,6640,7340,8690],visible=[0,1,2,3,4,5,6,7];
 const title=i=>i<0?'预热':(i<4?'一轮':'二轮')+' · '+names[i%4];
 const line=a=>a.map(x=>'<span>'+x+'</span>').join('');
 el('board').innerHTML='<div class="tr head">'+line(['路段','均帧','1%低','P95ms','>40ms','km/h'])+'</div>'+visible.map(i=>'<div class="tr idle" id="Pleg'+i+'">'+line(['<i>0'+(1+(i>>2))+'</i>'+names[i%4],'—','—','—','—','—'])+'</div>').join('');
 el('black').innerHTML=Array.from({length:5},(_,i)=>'<div id="Pe'+i+'"><b>—</b><small>--:--</small></div>').join('');
 const cv=el('trace'),cx=cv.getContext('2d');
 let begun=false,show=false,startTime,beginAt,t0,t1,t2,glassDc,glassTr,mirrorDC,mirrorTr,offDc,offTr,prevT,lastPulse,interval,startZ,serial=0,actual=null;
 let mirrorStart=0,mirrorSpan=0,mainStart=0;const quality=[];let wasReduced=false;
 let phase=-1,baseT=0,lastPaint=-1e5,prevMem=null,lastView=null,lastSnap=-1e5,lastDiag=-1e5,lights=[],deadline,report,stopReason='',valid=false,finished=false,measured=false,stopped=false,guard=false;
 let gl=null,ext=null,query=null,pending=null,disjoint=0,invalid=0,timerName=null;
 const warmupFrames=[],frames=[],raf=[],gpu=[],events=[],snapshots=[],diagnostics=[],remarks=new Set(),changes=[],yields=[],errors=[],overhead=[];
 const cols=['stage','submitIntervalMs','rafGameMs','zM','deltaM','speedKmh','updateMs','renderSubmitMs','draws','main','mirrors','glass','tri','triMain','triMirrors','triGlass','mirrorPasses','glassPasses','geometry','textures','programs','trackedBytes','dpr','bufferW','bufferH','npcSame','npcOpp','changing','nearestSameM','elapsedMs','aebBrake','impacts','clips','realRain','degraded','speedX','renderOther','triOther','resizeMs','mirrorStageMs','mainStageMs','sharedWorld'];
 const accum=()=>({ms:0,m:0,dt:[],count:0,slowRaf:0,jitter:0,worst:0,gt:[0,0,0,0],paid:0,mirror:0,tri:0,du:0,ds:0,dprMin:Infinity,dprMax:0});
 const group=bounds.slice(1).map(accum),laps=[accum(),accum()],all=accum(),warm=accum(),thresholds=[25,33,50,100];
 function add(a,r){
  const dt=r[1];a.dt.push(dt);a.ms+=dt;a.m+=r[4];a.worst=Math.max(a.worst,dt);
  if(r[2]>25)a.slowRaf++;
  if(dt>40)a.count++;else if(dt>33)a.jitter++;
  for(let i=0;i<4;i++)if(dt>thresholds[i])a.gt[i]++;
  a.paid+=r[8];a.tri+=r[12];a.mirror+=r[16];a.du+=r[6];a.ds+=r[7];a.dprMin=Math.min(a.dprMin,r[22]);a.dprMax=Math.max(a.dprMax,r[22]);
 }
 function dist(dt){
  const sorted=dt.slice().sort((a,b)=>a-b),k=sorted.length,v=p=>k?sorted[Math.ceil(k*p)-1]:null;
  let total=0,m=Math.ceil(k*.01);for(let i=k-m;i<k;i++)total+=sorted[i];
  return {p50:n(v(.5)),p95:n(v(.95)),p99:n(v(.99)),lowFps:k>=100?n(1000*m/total):null,slow1ms:k>=100?n(total/m):null};
 }
 function sum(a){
  const k=a.dt.length;
  if(!k)return {frames:0};
  return {frames:k,timeMs:n(a.ms),meters:n(a.m),realKmh:n(3600*a.m/a.ms),fps:n(1000*k/a.ms),...dist(a.dt),worst:n(a.worst),over40:a.count,rafOver25:a.slowRaf,jitter:a.jitter,over25_33_50_100:a.gt,
    avgDraws:n(a.paid/k),avgTriangles:n(a.tri/k),mirrorsPerFrame:n(a.mirror/k),meanUpdateMs:n(a.du/k),meanSubmitMs:n(a.ds/k),dpr:[a.dprMin,a.dprMax]};
 }
 function layout(){
  const v=window.visualViewport,w=Math.round(v?.width||innerWidth),h=Math.round(v?.height||innerHeight);
  root.style.width=w+'px';root.style.height=h+'px';root.style.left=(v?.offsetLeft||0)+'px';root.style.top=(v?.offsetTop||0)+'px';
  const wide=w/h>=1.23;root.classList.toggle('wide',wide);
  let u=wide?Math.min((w-10)/60.2,(h-4)/28.1):Math.min((w-4)/30,(h-4)/53.4);
  root.style.setProperty('--unit',u+'px');
  const c=getComputedStyle(root),pw=parseFloat(c.paddingLeft)+parseFloat(c.paddingRight),ph=parseFloat(c.paddingTop)+parseFloat(c.paddingBottom);
  u=Math.min((w-pw)/(wide?59.6:29.7),(h-ph)/(wide?30.8:55.2));
  root.style.setProperty('--unit',u+'px');
  const view=[w,h,devicePixelRatio,document.fullscreenElement!=null];
  if(lastView&&JSON.stringify(lastView)!==JSON.stringify(view)&&begun&&!stopped){
   changes.push({atFrame:frames.length,view});if(measured)remarks.add('测试中窗口变化');
  }
  lastView=view;
 }
 function plot(rows,end){
  const w=cv.width,h=cv.height;cx.clearRect(0,0,w,h);
  const y=v=>h-3-Math.min(80,v)*(h-7)/80;
  cx.setLineDash([6,6]);cx.strokeStyle='#b59b6577';cx.lineWidth=1.7;cx.beginPath();cx.moveTo(0,y(40));cx.lineTo(w,y(40));cx.stroke();cx.setLineDash([]);
  let idx=rows.length-1;while(idx>0&&rows[idx][29]>end-10000)idx--;
  if(!rows.length)return;
  cx.beginPath();const x=i=>w+(rows[i][29]-end)*w/10000;
  for(let i=idx;i<rows.length;i++)cx.lineTo(x(i),y(rows[i][1]));
  cx.strokeStyle='#79e6cd';cx.lineWidth=2.8;cx.stroke();
  cx.lineTo(w,h);cx.lineTo(x(idx),h);cx.closePath();cx.fillStyle='#70ebd21c';cx.fill();
  cx.fillStyle='#ff9b76';for(let i=idx;i<rows.length;i++)if(rows[i][1]>40){cx.beginPath();cx.arc(x(i),y(rows[i][1]),3.6,0,7);cx.fill()}
 }
 function panel(a,r,terminal){
  const k=a.dt.length,p=dist(terminal?a.dt:a.dt.slice(-600));let j=k,d=0,m=0;
  while(j>0&&d<1000)d+=a.dt[--j];
  for(let i=k-1,b=0;i>=0&&b<3000;i--){b+=a.dt[i];m=Math.max(m,a.dt[i])}
  put('fps',f(1000*(k-j)/d,1000*(k-j)/d>=100?0:1));put('mean',f(1000*k/a.ms));put('low',f(p.lowFps));put('min',f(1000/m,m>100?1:0));
  put('last',f(r[1]));for(let i of [50,95,99])put('P'+i,f(p['p'+i]));put('max',f(a.worst));
  for(let i=0;i<4;i++)put('b'+thresholds[i],a.gt[i]);put('jitter',a.jitter);
  put('spark',measured?(terminal?'末 10 秒图 · 全程分位 ms':'10 秒图 · 600 帧分位 ms'):'预热中 · 单独计时');
  put('up',f(r[6],r[6]>=100?1:2));put('sub',f(r[7],r[7]>=100?1:2));put('gpu',!ext?(actual==='WebGPU'?'未启用':'不可用'):gpu.length&&k-gpu.at(-1)[0]<=90?f(gpu.at(-1)[1],gpu.at(-1)[1]>=100?1:2):'—');
  for(let [id,i] of Object.entries({dc:8,主:9,镜:10,珠:11,tris:12,mir:16,drop:17,geo:18,tex:19,prog:20,same:25,opp:26,lane:27,hit:31,clip:32}))put(id,r[i]??'—');
  put('mb',f(r[21]/1048576));put('dpr',f(r[22],2));put('cap',f(_activeDprCap,2));put('dev',f(devicePixelRatio,2));put('cool',Math.ceil(DIAG.dprCooldownSec||0));
  put('buffer',r[23]+' × '+r[24]+' px');put('near',f(r[28]));put('yield',yields.length);
  put('gate',PERF_GATE.degraded?'是':'否');put('exp',f(renderer.toneMappingExposure,2));put('fog',f(scene.fog?.density,4));
  put('light',lights.filter(l=>l.visible&&l.intensity>.001).length+'/'+lights.length);
  put('aeb',Math.round(r[30]*100)+'%');put('warn',DIAG.softWarns.length);put('err',DIAG.errCount);
  put('rain',f(ENV.effectiveRain,2));put('wet',f(STATE.glassWetFront,2));put('wiper',['关','间歇','低','高'][STATE.wiperMode]||'—');put('roof',f(ENV.shelterFactor,2));put('br',f(ENV.bridgeFactor,2));
  put('health','暴雨 · '+STATE.currentGear+'挡 '+Math.round(STATE.rpm)+' rpm · TSL '+errors.filter(e=>e.tsl).length);
  for(let i of visible){
   let a=group[i],tr=el('leg'+i),l=a.dt.length;
   if(!l)continue;
   if(tr.dataset.k==l&&i===phase&&!terminal)continue;
   if(tr.dataset.k!=l){
    const s=sum(a),out=[f(s.fps),f(s.lowFps),f(s.p95),s.over40,f(s.realKmh)];
    out.forEach((v,j)=>tr.children[j+1].textContent=v);
    tr.children[5].className=(s.realKmh<165||s.realKmh>240)?'hot':'';
    tr.dataset.k=l;
   }
   tr.className='tr '+((i===phase&&!finished)?'act':'fin');
  }
  put('events','共 '+a.count+' · 回调>25ms '+a.slowRaf);
  for(let i=0;i<5;i++){
   let box=el('e'+i),item=(measured?events:warmEvents).at(-1-i);box.className=item?(item.dt>100?'filled hot':'filled'):'';
   box.firstChild.textContent=item?f(item.dt):'—';box.lastChild.textContent=item?(measured?['城','隧','接','桥'][item.stage%4]+' ':'')+stamp(item.at/1000):'--:--';
  }
  put('dist',measured?(all.m/1000).toFixed(2)+' / 8.34 km':'预热 '+Math.min(350,Math.floor(r[3]))+' / 350 m');
  if(!el('dash'))el('speed').innerHTML='<span>仪表 <b id="Pdash"></b></span><span>实均 <b id="Preal"></b> km/h</span><span><b id="Pcount"></b> 帧</span>';
  put('dash',f(r[5],0));put('real',f(3600*a.m/a.ms));put('count',k);
  el('progress').style.width=(measured?Math.min(100,(r[3]-350)/83.4):0)+'%';
  el('plotlabel').hidden=measured;put('plotlabel',measured?'':'预热不计分 · 等待驶入城区');
  if(measured)plot(frames,r[29]);
  put('time',stamp(a.ms/1000)+' · '+(measured?(r[3]-350).toFixed(0)+' m':'预热'));
  if(!terminal)put('state',title(phase));
 }
 function clearTimer(){
   if(!gl)return;
   try{if(query){gl.endQuery(ext.TIME_ELAPSED_EXT);gl.deleteQuery(query)}if(pending)gl.deleteQuery(pending.q)}catch{}
   pending=query=null;
 }
 function gpuStart(){
   if(!ext)return;
   try{
     if(pending){
       const avail=gl.getQueryParameter(pending.q,gl.QUERY_RESULT_AVAILABLE);
       const bad=gl.getParameter(ext.GPU_DISJOINT_EXT);
       if(bad)disjoint++;
       if(avail||bad){
         if(!bad){
           const ms=Number(gl.getQueryParameter(pending.q,gl.QUERY_RESULT))/1e6;
           if(ms>0&&ms<1000)gpu.push([pending.index,ms]);else invalid++;
         }
         gl.deleteQuery(pending.q);pending=null;
       }
     }
     if(!pending&&measured&&serial%12===0&&!gl.getQuery(ext.TIME_ELAPSED_EXT,gl.CURRENT_QUERY)){
       if(gl.getParameter(ext.GPU_DISJOINT_EXT)){disjoint++;return}
       query=gl.createQuery();if(query)gl.beginQuery(ext.TIME_ELAPSED_EXT,query);
     }
   }catch{clearTimer();ext=null}
 }
 function gpuEnd(){
   if(!query)return;
   try{gl.endQuery(ext.TIME_ELAPSED_EXT);pending={q:query,index:frames.length};query=null}catch{clearTimer();ext=null}
 }
 let lastRow,sampleZ,unresolved=0,wallEnd,wake=null,wakeState="unavailable";const warmEvents=[];
 function snapshot(r){
  const tr=DIAG.trafficP(),cam=camera.position;
  snapshots.push({frame:frames.length-1,stage:phase,atMs:r[29],gameClock:STATE.clockMins,weather:ENV.weatherId,district:ENV.districtId,gear:STATE.currentGear,rpm:n(STATE.rpm),
   drive:[STATE.carX,carRig.position.y,STATE.carZ,STATE.steerInput,STATE.wheelAngle,STATE.latVel,STATE.carYaw,STATE.carRoll,STATE.carPitch].map(v=>n(v,5)),
   camera:[cam.x,cam.y,cam.z,camera.fov,STATE.lookYaw,STATE.lookPitch].map(v=>n(v,5)),traffic:tr,road:DIAG.roadP(),
   aebLevel:STATE.aebLevel,exposure:n(renderer.toneMappingExposure),eye:n(STATE.eyeAdaptExp),fogDensity:n(scene.fog?.density,6),fogColor:scene.fog?.color.getHexString(),
   rain:[ENV.weatherRain,ENV.effectiveRain,STATE.glassWetFront,STATE.glassWetSide,STATE.cabinFogAlpha,STATE.wiperMode,ENV.shelterFactor,ENV.bridgeFactor,ENV.dawnT].map(x=>n(x)),
   activeLights:lights.filter(l=>l.visible&&l.intensity>.001).length,totalLights:lights.length,cooldown:n(DIAG.dprCooldownSec),cap:n(_activeDprCap),gateMs:n(_hzMinMs),err:DIAG.errCount,soft:DIAG.softWarns.length,shader:DIAG.shaderErrCount});
 }
 function legacy(){
  try{diagnostics.push({frame:frames.length-1,stage:phase,c17Text:DIAG.buildReportText(false)})}catch(e){remarks.add('旧诊断采集异常')}
 }
 function check(){
  if(!finished)remarks.add('未跑完全程');
  if(finished){
   if(group.some(a=>a.dt.length<100))remarks.add('部分路段样本不足');
   if([...group,...laps,all].some(a=>!(a.ms>0&&3600*a.m/a.ms>=165&&3600*a.m/a.ms<=240)))remarks.add('实均速度超出目标');
   if(C19Q.warmPasses!==3)remarks.add('入口镜面预热未完成');
   if(C20_DRAW.failed || !C20_DRAW.enabled)remarks.add('实例化未启用或已回退');
   if(!all.mirror)remarks.add('未检测到镜面刷新');
   if(!yields.length)remarks.add('未检测到让行');
   if(Math.abs(all.m-8340)>3)remarks.add('里程异常');
   if(all.ms>0&&Math.abs(all.ms-(prevT-baseT))>.1)remarks.add('计时不一致');
  }
  if(DIAG.errCount||DIAG.nanTripped||DIAG.shaderErrCount||errors.some(e=>!e.tsl))remarks.add('引擎异常');
  if(DIAG.clipCount||DIAG.impactBlockCount)remarks.add('存在碰撞或穿模');
 }
 let firstGameSubmitMs=null;
 function windows(){
  // Compute once after the drive. Use the beginning of each simulation step,
  // not the frame that happens to cross a segment boundary.
  const measures=[['city1',350,600],['exit1',2570,2770],['later1',2870,3170],['city2',4520,4770],['exit2',6740,6940],['later2',7040,7340]];
  return measures.map(([id,from,to])=>{
    const a=accum();let main=0,ms=0,late=0;
    for(const r of frames){
      const start=+(r[3]-r[4]).toFixed(5);
      if(start<from||start>=to)continue;
      add(a,r);main+=r[9];ms+=r[40];if(r[2]>25)late++;
    }
    const k=a.dt.length;
    return {id,from,to,...sum(a),avgMain:k?n(main/k):null,meanMainStageMs:k?n(ms/k):null,rafOver25:late};
  });
 }
 function exportData(){
  const summary=sum(all),flags=[...remarks],lt=lights.reduce((a,l)=>{a[l.type]=(a[l.type]||0)+1;return a},{});
  return {build:'LIGHTRAIN V51 C20 P05',source:'GAME_HASH_HERE',clockISO:startTime,finished,routeAndSamplingOK:valid,reason:stopReason||null,flags,
   conditions:{mode:show?'visible':'dashboard',requested:el('backend').value,actual,three:window.THREE?.REVISION||null,css:[api.W,api.H],deviceDpr:devicePixelRatio,viewports:changes,msaaSamples:renderer?.samples??null,
    seed:SEED_VAL,gameplaySeed:95001213,locks:AB_LOCK,cruiseKmh:200,aimKmh:[165,240],warmupMeters:350,tunnelStyle:1,audio:false,greenCorridor:true,save:false,samePool:sameDirPool.length,oncomingPool:oncomingPool.length,
    gateMs:n(_hzMinMs),gateLocked:_hzLocked,lights:lt,weather:'storm',clockMins:1383,domScale:window.visualViewport?.scale??null},
   method:'整帧末提交间隔，毫秒。每帧按推进前位置归段，含连接路。前一帧刚跨 350 m 才开始计时。实均速度采用里程差和全部提交间隔。1%低帧为最慢向上取整 1% 的平均间隔倒数，少于 100 帧留空。分位数最近秩。未测屏幕呈现、温度、功耗、GPU占用。缓存是引擎记账。原 DIAG 报告含预热及原帧控口径，以本表为准。',
   startZ:sampleZ??null,firstSubmitMs:measured?baseT:null,lastSubmitMs:measured?prevT:null,wakeState,foregroundSeconds:n((wallEnd-beginAt)/1000),warmup:sum(warm),warmupFrames,overall:summary,
   batch:C19_BATCH,instancing:C20_DRAW.report(),pool:{...C19_POOL},firstGameSubmitMs,focus:windows(),
   laps:laps.map(sum),segments:group.map((a,i)=>({stage:i,name:title(i),from:bounds[i],to:bounds[i+1],...sum(a)})),
   timer:{name:timerName,disjoint,invalid,unresolved,samples:gpu.length,medianMs:gpu.length>=5?dist(gpu.map(a=>a[1])).p50:null,frameIndexAndMs:gpu},
   calibration:{rafIntervals:raf.length,rafFps:raf.length?n(1000*raf.length/raf.reduce((x,y)=>x+y,0)):null,uiAndSnapshotTimeMs:dist(overhead),uiSnapshots:overhead.length},
   checks:{tslLogged:errors.filter(e=>e.tsl).length,errors,diagnosticErrors:DIAG.errors,softWarnings:DIAG.softWarns,impacts:DIAG.impactBlockCount,clips:DIAG.clipCount,yieldStartCount:yields.length,yields},
   quality:{events:quality,warmMirrorPasses:C19Q.warmPasses,warmMirrorSubmitMs:n(C19Q.warmMs),notes:'frame 为空表示预热，正式计时帧序从 0 开始。resizeMs 仅 setPixelRatio 同步耗时。mirrorStageMs 含后视镜相关逻辑及其场景矩阵更新，mainStageMs 含主画面提交，均不表示 GPU 时间。sharedWorld 代表主画面复用矩阵。'},
   eventData:events,snapshotFields:{drive:'x y z steer wheel lateralVelocity yaw roll pitch (rad,m)',camera:'x y z fovDeg lookYawRad lookPitchRad',rain:'original effective frontWet sideWet cabinFog wiper shelter bridge dawn'},
   snapshots,legacyReports:diagnostics,rawRafMs:raf,columns:cols,frames};
 }
 function stop(reason=''){
  if(stopped)return;
  wallEnd=performance.now();stopped=api.done=true;api.live=false;if(wake)wake.release().catch(()=>{});stopReason=reason;STATE.paused=true;
  clearTimeout(deadline);unresolved=pending?1:0;clearTimer();root.classList.remove('running','showgame');
  if(lastRow){
   if(measured){snapshot(lastRow);legacy()}
   panel(measured?all:warm,lastRow,true);
  }
  check();valid=finished&&!reason&&!remarks.size;
  put('state',reason||(valid?'两轮已完成':'完成 · 待核'));
  if(!lastRow){el('speed').hidden=true}if(!measured){put('plotlabel','正式采样未开始');el('plotlabel').hidden=false;put('time','仅有预热记录')}
  else put('time',stamp(all.ms/1000)+' · '+(stopReason?'部分':'8.34 km'));
  put('act','查看结果');el('act').disabled=false;
  if(finished)el('progress').style.width='100%';
  if(reason&&!measured)results();
 }
 function results(){
  const data=report||(report=exportData()),s=data.overall;
  put('title',stopReason||(valid?'双轮巡航完成':'已完成，需核对'));
  put('message',s.frames?'实均 '+f(s.realKmh)+' km/h，平均 '+f(s.fps)+' FPS，P95 '+f(s.p95)+' ms，提交超过 25 ms 共 '+s.over25_33_50_100[0]+' 次，其中超过 40 ms 的有 '+s.over40+' 次，回调超过 25 ms 共 '+s.rafOver25+' 次。'+data.laps.map((a,i)=>'第'+(i+1)+'轮 '+f(a.fps)+' FPS / '+f(a.realKmh)+' km/h').join('，')+'。':'尚未采到正式帧。可以重测或导出诊断。');
  put('tip',(data.flags.join('、')||'路线与采样检查通过')+'。'+(GPU_ON&&actual==='WebGL2'?'WebGPU 已回退。':'')+(errors.some(e=>e.tsl)?'有原版 TSL 控制台记录。':'')+(actual?'实际后端 '+actual+'。':'')+'导出保留逐帧明细，重测会清空本页。');
  if(s.frames)put('message',el('message').textContent+' 正式计时内调整分辨率 '+quality.filter(q=>q.frame!=null&&q.cause!=="effects").length+' 次。');
  el('dialog').hidden=false;
 }
 function begin(){
  if(stopped)return;
  clearTimeout(deadline);actual=renderer.backend.isWebGPUBackend?'WebGPU':'WebGL2';put('back',actual+(GPU_ON&&actual==='WebGL2'?' ↩':''));
  if(document.hidden)return stop('页面已隐藏');
  try{gl=renderer.backend.gl||null;ext=gl?.getExtension('EXT_disjoint_timer_query_webgl2')||null;timerName=ext?'EXT_disjoint_timer_query_webgl2':null}catch{gl=ext=null}
  if(!ROAD_TSL_CACHE?.useRipples17)throw Error('C17 road missing');
  Object.assign(STATE,{started:true,paused:false,handbrakeOn:false,autoHoldActive:false,carZ:0,carX:1.85,speed:200,cruiseTarget:200,cruiseOn:true,dispatchOn:false,carYaw:0,steerInput:0,latVel:0});
  document.getElementById('start-overlay').classList.add('hidden');
  LIGHTRAIN_AB.lockWeather('storm');LIGHTRAIN_AB.lockDistrict('oldtown');LIGHTRAIN_AB.setClockMins(1383);STATE.lightningTimer=9999;
  if(AB_LOCK.weather!=='storm'||AB_LOCK.district!=='oldtown')throw Error('lock unavailable');
  if(sameDirPool.length!==6)throw Error('unexpected traffic');
  for(let i=0;i<sameDirPool.length;i++){
   let sc=sameDirPool[i],u=sc.userData,d=16+67*i;
   sc.position.z=-d;sc.position.x=u.laneX=u.targetLaneX=d<150?4.95:1.85;
   u.curSpeed=u.speedMps=19;u.curAccel=0;u.lcActive=false;u.lcSignalLead=0;u.laneCd=3;u.hornYieldTimer=0;
  }
  scene.traverse(o=>{if(o.isLight)lights.push(o)});
  if(lights.length>11)remarks.add('光源超限');
  if(show)root.classList.add('showgame');
  api.live=true;beginAt=performance.now();put('plotlabel','预热不计分 · 等待驶入城区');put('state','预热中');put('time','0 / 350 m');el('progress').style.width='0%';
  deadline=setTimeout(()=>stop('运行超时'),300000);
 }
 const api={live:false,done:false,fixed:false,locked:false,W:0,H:0,
  load(p,msg){if(stopped)return;put('time',p+'%');put('plotlabel',p===100?'正在准备巡航':msg||'正在准备');el('progress').style.width=p+'%';if(p===0)stop('引擎加载失败')},
  ready(){try{begin()}catch(e){errors.push({message:e.message});stop('场景准备失败')}},
  yielding(sc){yields.push({stage:phase,frame:frames.length-1,z:n(STATE.carZ),npc:sameDirPool.indexOf(sc),ahead:n(-sc.position.z)})},
  pulse(now){
   if(!api.live)return;
   if(STATE.contextLost||STATE.paused||DIAG.frozen||DIAG.nanTripped||document.hidden)return stop('渲染已中断');
   if(measured&&lastPulse!=null)raf.push(n(now-lastPulse,4));lastPulse=now;
  },
  before(now,dt){
   startZ=STATE.carZ;interval=dt;
   if(startZ>=350&&!measured){
    measured=true;baseT=prevT;sampleZ=startZ;lastPaint=lastSnap=-1e5;
   }
   if(measured){let prev=phase;while(phase<7&&startZ>=bounds[phase+1])phase++;
    if(prev!==phase)lastPaint=lastSnap=lastDiag=-1e5;
   }
   INPUT.gas=INPUT.left=INPUT.right=INPUT.brake=false;STATE.cruiseOn=true;STATE.cruiseTarget=200;
   t0=performance.now();
  },
  pre(){t1=performance.now();serial++;gpuStart();t2=performance.now()},
  glass(){glassDc=renderer.info.render.drawCalls;glassTr=renderer.info.render.triangles;mirrorStart=performance.now()},
  mirrored(){mirrorSpan=performance.now()-mirrorStart;mirrorDC=renderer.info.render.drawCalls-glassDc;mirrorTr=renderer.info.render.triangles-glassTr},
  off(){offDc=renderer.info.render.drawCalls;offTr=renderer.info.render.triangles;mainStart=performance.now()},
  after(shared=false){
   const end=performance.now(),p=renderer.info.render,m=renderer.info.memory,D=DIAG;
   gpuEnd();
   const dt=end-(prevT??end),z=STATE.carZ;
   prevT=end;
   D.glassCalls=glassDc;D.glassTris=glassTr;D.mirrorCalls=mirrorDC;D.mirrorTris=mirrorTr;
   D.mainCalls=p.drawCalls-offDc;D.mainTris=p.triangles-offTr;D.totalCalls=p.drawCalls;D.totalTris=p.triangles;D.offCalls=offDc;D.offTris=offTr;
   if(serial===1){firstGameSubmitMs=n(end-beginAt);return}
   let a=measured?all:warm,near=Infinity,same=0,opp=0,lane=0;
   for(const sc of sameDirPool){
    if(!sc.visible)continue;
    const vz=sc.position.z;
    if(vz>-220&&vz<100)same++;
    if(sc.userData.lcActive)lane++;
    near=Math.min(near,Math.hypot(sc.position.x-STATE.carX,vz));
    if(vz>-35&&vz<5&&Math.abs(sc.position.x-STATE.carX)<2)remarks.add('让行距离不足');
   }
   for(const oc of oncomingPool)if(oc.visible&&oc.position.z>-220&&oc.position.z<100)opp++;
   if(D.mainCalls+D.mirrorCalls+D.glassCalls!==p.drawCalls||D.mainTris+D.mirrorTris+D.glassTris!==p.triangles)remarks.add('额外绘制阶段');
   if(!p.drawCalls||!p.triangles||D.mainCalls<=0||D.mirrorCalls<0||!renderer.domElement.width)remarks.add('绘制计数异常');
   if(STATE.aebBrakePedal>.01)remarks.add('发生自动制动');
   if(Math.abs(STATE.carX-1.85)>.15||z<=startZ)remarks.add('偏离路线');
   if(!Number.isFinite(dt)||dt<=0)return stop('计时异常');
   if(measured){
    const idx=phase%4,zone=idx===1?tunnelObj.zone:idx===3?bridgeObj.zone:null;
    if(zone&&(zone.startZ!==bounds[phase]||zone.endZ!==bounds[phase+1]))remarks.add('场景位置不符');
    if(ENV.weatherId!=='storm')remarks.add('天气变化');
   }
   const r=[phase,n(dt,6),n(interval,4),n(z,6),n(z-startZ,9),n(STATE.speed),n(t1-t0),n(end-t2),p.drawCalls,D.mainCalls,D.mirrorCalls,D.glassCalls,p.triangles,D.mainTris,D.mirrorTris,D.glassTris,D.mirrorPassesFrame,D.glassPassesFrame,m.geometries,m.textures,m.programs,m.total,n(renderer.getPixelRatio(),4),renderer.domElement.width,renderer.domElement.height,same,opp,lane,n(near,2),n(measured?end-baseT:warm.ms+dt),n(STATE.aebBrakePedal),D.impactBlockCount,D.clipCount,n(ENV.effectiveRain),+!!PERF_GATE.degraded,n(STATE.latVel),offDc-D.mirrorCalls-D.glassCalls,offTr-D.mirrorTris-D.glassTris,n(C19Q.resizeMs),n(mirrorSpan),n(end-mainStart),+!!shared];
   if (C19Q.reason || PERF_GATE.degraded!==wasReduced) {
    quality.push({frame:measured?frames.length:null,stage:phase,atMs:r[29],z:r[3],resizeMs:r[38],dpr:r[22],cause:C19Q.reason||'effects',effectsReduced:PERF_GATE.degraded,fps:n(C19Q.fps),over25Rate:n(C19Q.slowShare,4)});
    wasReduced=PERF_GATE.degraded;
   }
   lastRow=r;add(a,r);
   if(measured){
    frames.push(r);add(laps[phase>>2],r);add(group[phase],r);
    if(dt>40)events.push({frame:frames.length-1,at:r[29],dt:r[1],stage:phase,z:r[3],kmh:r[5],deltaGeo:r[18]-prevMem[18],deltaTex:r[19]-prevMem[19],deltaProg:r[20]-prevMem[20]});
   }
   if(!measured)warmupFrames.push(r);
   if(!measured&&dt>40)warmEvents.push({at:r[29],dt});
   prevMem=r;
   if(end-lastPaint>=333){
    lastPaint=end;
    if(measured&&end-lastSnap>=1000){snapshot(r);lastSnap=end}
    if(measured&&end-lastDiag>=15000){legacy();lastDiag=end}
    if(!show)panel(a,r,false);else{put('state',title(phase));put('time',stamp(a.ms/1000)+' · '+f(3600*a.m/a.ms,0)+' km/h');el('progress').style.width=(z/86.9)+'%'}
    overhead.push(n(performance.now()-end));
   }
   if(z>=8690){finished=true;stop()}
  }
 };
 function boot(){
  if(begun)return;
  if(show&&innerWidth<innerHeight){put('plotlabel','画面对照请横屏，或切回纯面板');return}
  if(document.hidden)return;
  begun=api.locked=true;startTime=new Date().toISOString();beginAt=performance.now();changes.push({atFrame:0,view:lastView});
  api.W=Math.max(innerWidth,innerHeight);api.H=Math.min(innerWidth,innerHeight);
  GPU_ON=el('backend').value==='WebGPU';el('backend').hidden=true;el('back').hidden=false;put('back',el('backend').value);
  el('view').hidden=true;root.classList.add('running','begun');
  if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{if(stopped){w.release();return}wake=w;wakeState='acquired';w.onrelease=()=>{if(!stopped)wakeState='released'}}).catch(()=>{wakeState='denied'});
  put('state','准备场景');put('act','结束');
  deadline=setTimeout(()=>stop('载入超时'),90000);
  loadThree(0);
 }
 el('act').onclick=()=>{if(!begun)return boot();if(stopped)return results();if(guard)return stop('手动结束');guard=true;put('act','确认结束');setTimeout(()=>{if(!stopped){guard=false;put('act','结束')}},2500)};
 el('view').onclick=()=>{show=!show;put('viewname',show?'画面对照':'纯面板');put('plotlabel',show?'横屏显示游戏与计时，结束后显示成绩':'暴雨夜景 · 200 km/h · 自动让行')};
 el('retry').onclick=()=>location.reload();
 el('close').onclick=()=>el('dialog').hidden=true;
 el('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{put('time','全屏不可用')}};
 el('copy').onclick=async()=>{
  const txt=JSON.stringify({...report,frames:undefined,warmupFrames:undefined,rawRafMs:undefined,snapshots:undefined,legacyReports:undefined,eventData:events.slice(-5),checks:{...report.checks,yields:undefined},timer:{...report.timer,frameIndexAndMs:undefined},summaryOnly:true});
  try{await navigator.clipboard.writeText(txt);put('tip','已复制摘要，逐帧数据请导出 JSON。')}
  catch{let e=el('text');e.hidden=false;e.value=txt;e.focus();e.select();let ok=false;try{ok=document.execCommand('copy')}catch{}put('tip',ok?'已复制摘要':'请长按文本复制摘要')}
 };
 el('save').onclick=()=>{
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(report)],{type:'application/json'}));a.download='LIGHTRAIN_C20_P05_'+(actual||'init')+'_'+Date.now()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);put('tip','已请求下载。若手机未保存，请点复制摘要。');
 };
 const oldErr=console.error;
 console.error=(...args)=>{if(begun&&!stopped&&errors.length<100){const msg=String(args[0]);errors.push({frame:frames.length,tsl:msg.includes('No stack defined for assign'),message:msg.slice(0,200)})}oldErr.apply(console,args)};
 window.addEventListener('error',e=>{if(begun&&!stopped&&e.error){errors.push({message:e.message});stop('脚本中断')}});
 window.addEventListener('unhandledrejection',e=>{if(begun&&!stopped){errors.push({message:String(e.reason)});stop('渲染中断')}});
 document.getElementById('gl-canvas').addEventListener('webglcontextlost',()=>{if(begun)stop('渲染中断')});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&begun)stop('页面已隐藏')});
 window.addEventListener('pagehide',()=>{if(begun)stop('页面已离开')});
 window.addEventListener('resize',layout);window.visualViewport?.addEventListener('resize',layout);layout();
 return api;
})();
