const P17LAB=(()=>{
 const el=id=>document.getElementById('P'+id),names={A:'C17 原图',B:'旧路面',C:'C17 降档',D:'C17 驾驶'};
 let begun=false,plan=[],legs=[],i=0,leg,road,cur,old,css,hi,lo,actual,report,beginAt,deadline,watch;
 let gl=null,ext=null,query=null,pending=null,disjoint=0,invalid=0;
 let lastPulse,stage,sampleStart,inSample=false,finish=false,slow=0,serial=0,t0,t1,t2,off;
 const cfg={fixedWarm:1600,fixedSample:3400,driveWarm:3000,driveSample:27000};
 const n=(v,d=2)=>Number.isFinite(v)?+v.toFixed(d):null,f=(v,d=1)=>Number.isFinite(v)?v.toFixed(d):'—';
 const mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
 const pct=(a,p)=>a.length?a.slice().sort((x,y)=>x-y)[Math.max(0,Math.ceil(p*a.length)-1)]:null;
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
           if(ms>0&&ms<1000)pending.leg.gpu.push(ms);else invalid++;
         }
         gl.deleteQuery(pending.q);pending=null;
       }
     }
     if(!pending&&inSample&&serial%12===0&&!gl.getQuery(ext.TIME_ELAPSED_EXT,gl.CURRENT_QUERY)){
       if(gl.getParameter(ext.GPU_DISJOINT_EXT)){disjoint++;return}
       query=gl.createQuery();if(query)gl.beginQuery(ext.TIME_ELAPSED_EXT,query);
     }
   }catch{clearTimer();ext=null}
 }
 function gpuEnd(){
   if(!query)return;
   try{gl.endQuery(ext.TIME_ELAPSED_EXT);pending={q:query,leg};query=null}catch{clearTimer();ext=null}
 }
 function empty(id){
   return {id,dt:[],raf:[],gpu:[],update:[],submit:[],calls:[],off:[],tri:[],ratio:[],size:[],weather:[],mib:0,programs:0,done:false};
 }
 function next(){
   const id=plan[i];leg=empty(id);legs.push(leg);
   stage=sampleStart=lastPulse=null;inSample=finish=false;slow=0;
   if(api.fixed){
     road.material=id==='B'?old:cur;
     const target=id==='C'?lo:hi;
     if(renderer.getPixelRatio()!==target)renderer.setPixelRatio(target);
   }
 }
 function summary(a){
   const k=a.dt.length,ok=k>=20;
   return {group:names[a.id],completed:a.done,frames:k,seconds:n(a.dt.reduce((s,x)=>s+x,0)/1000,3),fps:ok?n(1000/mean(a.dt)):null,
     p50ms:ok?n(pct(a.dt,.5)):null,p95ms:ok?n(pct(a.dt,.95)):null,p99ms:k>=100?n(pct(a.dt,.99)):null,worstMs:n(pct(a.dt,1)),
     rafMedianMs:n(pct(a.raf,.5)),over25pct:k?n(100*a.dt.filter(x=>x>25).length/k,1):null,over34:a.dt.filter(x=>x>34).length,
     draws:n(mean(a.calls),1),offscreen:n(mean(a.off),1),triangles:n(mean(a.tri),0),updateMs:api.fixed?null:n(pct(a.update,.5)),
     submitMs:n(pct(a.submit,.5)),gpuSamples:a.gpu.length,gpuMs:a.gpu.length>=5?n(pct(a.gpu,.5)):null,gpuP95ms:a.gpu.length>=20?n(pct(a.gpu,.95)):null,
     dpr:[n(pct(a.ratio,0)),n(pct(a.ratio,1))],buffers:[...new Set(a.size)],weather:[...new Set(a.weather)],trackedMiB:n(a.mib,1),programs:a.programs};
 }
 function stop(reason){
   if(api.done)return;
   api.done=true;api.live=false;STATE.paused=true;clearTimeout(deadline);clearInterval(watch);clearTimer();
   if(road&&cur)road.material=cur;
   el('stop').hidden=el('guard').hidden=el('wait').hidden=el('menu').hidden=true;
   el('17').hidden=el('result').hidden=false;
   const results=[];
   for(const id of new Set(legs.map(x=>x.id))){
     let a=empty(id),arr=legs.filter(x=>x.id===id);
     for(const x of arr){
       for(const key of Object.keys(a))if(Array.isArray(a[key]))a[key]=a[key].concat(x[key]);
       a.mib=Math.max(a.mib,x.mib);a.programs=Math.max(a.programs,x.programs);
     }
     a.done=arr.length===plan.filter(x=>x===id).length&&arr.every(x=>x.done);results.push(summary(a));
   }
   const ok=!reason&&legs.length===plan.length&&legs.every(x=>x.done&&x.dt.length>=20);
   el('chip').textContent=actual?(GPU_ON&&actual==='WebGL2'?'已回退到 WebGL2':actual):'未完成加载';
   el('title').textContent=reason||(!ok?'样本不足':api.fixed?'定格对照完成':'驾驶采样完成');
   el('info').textContent=results.length?(api.fixed?'老城暴雨　原图 '+(results[0].buffers[0]||'—')+'　降档 '+(results[2]?.buffers[0]||'—'):'驾驶采样 '+f(results[0].seconds)+' 秒　'+results[0].buffers.join(' → ')):'请使用新版 Chrome 或重新选择 WebGL2。';
   for(const a of results){
     const row=el('rows').insertRow();
     for(const s of [a.group,f(a.fps),f(a.p95ms),a.over25pct==null?'—':f(a.over25pct)+'%',f(a.draws,0),f(a.gpuMs,2)])row.insertCell().textContent=s;
   }
   const note=ok?(api.fixed?(hi===lo?'已处于低分辨率，降档组没有额外差异。':'每组两轮，定格期间暂停模拟和后视镜刷新。'):'更新中位 '+f(results[0].updateMs,2)+' 毫秒，提交中位 '+f(results[0].submitMs,2)+' 毫秒。'):'仅作记录，不宜比较。';
   el('note').textContent=note+(results.some(x=>x.gpuMs!=null)?'':ext?' GPU 有效计时不足。':' 当前后端未启用 GPU 计时。');
   report=JSON.stringify({build:'V51 C17 P1',complete:ok,reason:reason||(!ok?'样本不足':null),mode:plan.join(''),requested:GPU_ON?'WebGPU':'WebGL2',actual,css,
     pixelRatio:devicePixelRatio,samples:renderer?.samples??null,gateMs:n(_hzMinMs,3),gateLocked:_hzLocked,timer:ext?'EXT_disjoint_timer_query_webgl2':null,disjoint,invalid,
     diagErrorCount:DIAG.errCount,elapsedSec:beginAt?n((performance.now()-beginAt)/1000):null,cfg,results,segments:legs.map(summary),
     note:'FPS 按游戏提交帧间隔计算。submitMs 含等待。GPU 无有效计时为 null。MiB 为引擎记账。合并统计按实际样本数加权。'},null,2);
   el('txt').value=report;
 }
 function start(){
   if(!begun||api.done)return;
   clearInterval(watch);clearTimeout(deadline);
   actual=renderer.backend.isWebGPUBackend?'WebGPU':'WebGL2';css=[innerWidth,innerHeight];
   if(document.hidden||innerHeight>innerWidth)return stop('请横屏后重试');
   try{gl=renderer.backend.gl||null;ext=gl?.getExtension('EXT_disjoint_timer_query_webgl2')||null}catch{gl=ext=null}
   STATE.started=true;document.getElementById('start-overlay').classList.add('hidden');
   applyWeatherPreset('storm',false,false,true);STATE.lightningTimer=9999;
   if(api.fixed){
     LIGHTRAIN_AB.lockDistrict('oldtown');LIGHTRAIN_AB.lockWeather('storm');LIGHTRAIN_AB.setClockMins(1383);
     STATE.carZ=11;STATE.speed=0;worldInstDirty=true;STATE.lightningTimer=9999;
     update(0,3);
     for(let j=0;j<RAIN_COUNT;j++)resetRainDrop(j,true);
     for(let j=0;j<42;j++)stepAtmosphereAndLighting(1/60,3+j/60,{dz:0,mps:0});
     update(0,3.7);syncRoadShaderUniforms(3.7,0);syncRoadTSLUniforms();
     road=scene.getObjectByName('LIGHTRAIN_ROAD_MESH');cur=road.material;
     const saved=ROAD_TSL_CACHE;
     if(!saved?.useRipples17)throw Error('错误的路面版本');
     try{
       ROAD_TSL_CACHE=null;buildRoadTSLNodes(roadRoughTex,false);
       old=SHADER_HOOKS.installRoadWetShader(new THREE.MeshStandardMaterial({map:roadTex,roughnessMap:roadRoughTex,normalMap:roadNormalTex,normalScale:new THREE.Vector2(.42,.42)}));
       syncRoadTSLUniforms();
     }finally{ROAD_TSL_CACHE=saved}
     renderRealMirrors(true);
   }
   hi=renderer.getPixelRatio();lo=Math.min(hi,Math.max(1.25,Math.round(hi*.78*100)/100));
   plan=api.fixed?['A','B','C','C','B','A']:['D'];next();
   el('17').hidden=true;el('guard').hidden=!api.fixed;el('stop').hidden=false;
   api.live=true;beginAt=performance.now();deadline=setTimeout(()=>stop('超时结束'),46000);
 }
 const api={live:false,fixed:false,done:false,
   ready(){try{start()}catch(e){console.warn(e);stop('场景准备失败')}},
   pulse(now){
     if(!api.live)return;
     if(innerWidth!==css[0]||innerHeight!==css[1])return stop('窗口大小改变，已结束');
     if(STATE.paused||STATE.contextLost||DIAG.frozen)return stop('游戏已暂停，测试结束');
     if(inSample&&lastPulse!==null)leg.raf.push(now-lastPulse);
     lastPulse=now;
   },
   before(now,dt){
     if(!api.live)return;
     if(stage===null)stage=now;
     const warm=api.fixed?cfg.fixedWarm:cfg.driveWarm,len=api.fixed?cfg.fixedSample:cfg.driveSample;
     if(now-stage>=warm&&sampleStart===null)sampleStart=now;
     inSample=sampleStart!==null;
     if(inSample&&now>sampleStart){
       leg.dt.push(dt);slow=dt>180?slow+1:0;
       if(slow>=10)return stop('连续慢帧，已结束');
       finish=now-sampleStart>=len;
     }
     const left=Math.ceil(Math.max(0,inSample?len-(now-sampleStart):len+warm-(now-stage))/1000);
     const msg=(api.fixed?(i+1)+'/6　':'')+names[leg.id]+' · '+(inSample?'采样 ':'预热 ')+left+' 秒　|　结束';
     if(el('stop').textContent!==msg)el('stop').textContent=msg;
     t0=performance.now();
   },
   pre(){t1=performance.now();serial++;gpuStart();t2=performance.now()},
   off(){off=renderer.info.render.drawCalls},
   after(){
     const spent=performance.now()-t2;gpuEnd();
     if(inSample){
       const r=renderer.info.render,m=renderer.info.memory;
       leg.update.push(t1-t0);leg.submit.push(spent);leg.calls.push(r.drawCalls);leg.tri.push(r.triangles);leg.off.push(off);
       if(leg.ratio.at(-1)!==renderer.getPixelRatio()){leg.ratio.push(renderer.getPixelRatio());leg.size.push(renderer.domElement.width+'×'+renderer.domElement.height)}
       if(leg.weather.at(-1)!==ENV.weatherId)leg.weather.push(ENV.weatherId);
       leg.mib=Math.max(leg.mib,m.total/1048576);leg.programs=Math.max(leg.programs,m.programs||0);
     }
     if(finish){leg.done=true;if(++i===plan.length)stop('');else next()}
   }
 };
 function boot(fixed){
   if(begun)return;
   if(innerWidth<innerHeight){el('chip').textContent='请先旋转手机至横屏';return}
   begun=true;api.fixed=fixed;GPU_ON=el('backend').value==='gpu';el('menu').hidden=true;el('wait').hidden=false;
   watch=setInterval(()=>{el('msg').textContent=document.getElementById('load-hint').textContent;if(document.getElementById('btn-start').textContent.includes('失败'))stop('加载失败')},350);
   deadline=setTimeout(()=>stop('加载超时'),90000);loadThree(0);
 }
 el('auto').onclick=()=>boot(true);el('drive').onclick=()=>boot(false);el('stop').onclick=()=>stop('手动结束');
 el('retry').onclick=el('back').onclick=()=>location.reload();
 el('copy').onclick=async()=>{
   try{await navigator.clipboard.writeText(report);el('hint').textContent='已复制'}
   catch{el('more').open=true;el('txt').focus();el('txt').select();let ok=false;try{ok=document.execCommand('copy')}catch{}el('hint').textContent=ok?'已复制':'请长按下方文本复制'}
 };
 el('save').onclick=()=>{
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report],{type:'application/json'}));a.download='LIGHTRAIN_C17_'+plan.join('')+'_'+(actual||'test')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);el('hint').textContent='若未下载可选择复制';
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&begun)stop('切到后台，已结束')});
 document.getElementById('gl-canvas').addEventListener('webglcontextlost',()=>{if(begun)stop('渲染中断，已结束')});
 window.addEventListener('error',e=>{if(begun&&e.error)stop('运行异常，已结束')});
 window.addEventListener('unhandledrejection',()=>{if(begun)stop('渲染异常，已结束')});
 return api;
})();
