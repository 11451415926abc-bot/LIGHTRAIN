// D1 uses the original C19 sampling window. All new work is opt-in for the 30 s
// interval of this separate file. Nested fields are inclusive; no gl.finish/readback.
const D1=(()=>{
  const keys=['callbackEntryMs','rafStampMs','callbackLagMs','sincePrevEndToEntryMs','entryToUpdateMs','gatedCallbacks','drivingMs','worldMs','weatherLightMs','cabinMs','buildingMs','rainMotionMs','glassSimMs','audioStepMs','clusterMs','hudMs','mapMs','radioMs','roadSyncMs','domMs','saveMs','textureUpdateMs','mipmapMs','clusterUploadMs','mapUploadMs','hudUploadMs','radioUploadMs','uploadCount','mipmapCount','screenDrawMask','screenUploadMask','mirrorStageMs','mirrorView','shadowRequested','geometry','textures','programs','trackedBytes','activeRain','braking','gas','speedGear','dprBadWindows','moveX','turn','wheel','lookYaw','pressedTouches','saveCount','mirrorSkip','preRenderChecksMs','ranRawId','screenMipMs','blink','lightning','bridge','district','mainTri','mirrorTri'];
  const step=new Float64Array(keys.length), pulses=new Float64Array(16384*3);
  const put=(i,n)=>step[i]=n;
  let live=false,clock0=0,pn=0,waiting=0,last=NaN,entry=0,updateAt=0,checksAt=0,sinceRender=0;
  let soundInitMs=null,audioWasReady=false,hooked=false,open=false,handle=null,events=[],observed=false,profileNote='';
  const undo=[],districts=[];
  const clock=()=>performance.now();
  function accept(batch){
    for(const t of batch)if(t.startTime>=clock0 && events.length<256)events.push([+(t.startTime-clock0).toFixed(3),+t.duration.toFixed(3)]);
  }
  function attach(){
    const b=renderer.backend;
    for(const [name,slot] of [['updateTexture',21],['generateMipmaps',22]]){
      const orig=b[name],own=Object.hasOwn(b,name);
      if(typeof orig!=='function')continue;
      const timed=function(tex,opts){
        if(!open)return orig.apply(this,arguments);
        const k=tex===clusterTex?0:tex===phoneTex?1:tex===hudTex?2:tex===radioTex?3:-1;
        const a=clock();
        try{return orig.apply(this,arguments)}finally{
          const dt=clock()-a;step[slot]+=dt;step[slot+6]++;
          if(k>=0){
            if(slot===21){step[23+k]+=dt;step[30]|=1<<k}
            else step[52]+=dt;
          }
        }
      };
      b[name]=timed;
      undo.push(()=>{if(b[name]===timed){if(own)b[name]=orig;else delete b[name]}});
    }
    hooked=undo.length===2;
  }
  function restore(){
    open=false;
    for(const fn of undo.splice(0)){try{fn()}catch{}}
  }
  return {
    keys,step,
    start(t){
      clock0=t;live=true;audioWasReady=!!AUDIO.inited;
      try{attach()}catch{restore();profileNote='texture hook unavailable'}
      try{
        if(window.PerformanceObserver?.supportedEntryTypes?.includes('longtask')){
          handle=new PerformanceObserver(list=>accept(list.getEntries()));
          handle.observe({type:'longtask'});observed=true;
        }
      }catch{handle=null}
    },
    audio(t){soundInitMs=clock()-t},
    pulse(stamp){
      entry=clock();
      if(pn<16384){const j=pn++*3;pulses[j]=stamp-clock0;pulses[j+1]=entry-clock0;pulses[j+2]=0}
    },
    skip(){waiting++;if(pn)pulses[3*pn-1]=-1},
    begin(stamp){
      step.fill(0);open=true;
      put(0,entry-clock0);put(1,stamp-clock0);put(2,entry-stamp);put(3,entry-last);put(5,waiting);
      if(pn)pulses[3*pn-1]=1;
      put(51,pn-1);waiting=0;
    },
    update(t){updateAt=t;put(4,t-entry)},
    doneUpdate(){checksAt=clock()},
    render(t){sinceRender=t;put(50,t-checksAt)},
    main(t){put(31,t-sinceRender)},
    mark(slot,t){if(open)step[slot]+=clock()-t},
    paint(slot,t,bit){if(open){step[slot]+=clock()-t;step[29]|=bit}},
    finish(dst,i,t){
      open=false;last=t;
      const m=renderer.info.memory;
      put(34,m.geometries);put(35,m.textures);put(36,m.programs);put(37,m.total);
      put(38,rainPoints?.visible?rainPoints.geometry.instanceCount:0);
      put(39,+!!INPUT.brake);put(40,+!!INPUT.gas);put(41,STATE.currentGear);put(42,C19Q.bad);
      put(43,STATE.carX);put(44,STATE.turnSignal);put(45,STATE.steerInput);put(46,STATE.lookYaw);
      put(47,contacts);put(49,DIAG._mirrorSkipRun||0);put(53,+!!STATE.blinkerOn);
      put(54,Number.isFinite(STATE.lightningFlash)?STATE.lightningFlash:NaN);put(55,ENV.bridgeFactor);
      let j=districts.indexOf(ENV.districtId);if(j<0){j=districts.length;districts.push(ENV.districtId)}
      put(56,j);put(57,renderer.info.render.triangles-DIAG.offTris);put(58,DIAG.mirrorTris);
      dst.set(step,i);
    },
    stop(){live=false;restore();if(handle){accept(handle.takeRecords());handle.disconnect();handle=null}},
    get open(){return open},
    report(){
      const rawCallbacks=[];for(let i=0;i<pn;i++)rawCallbacks.push([+pulses[i*3].toFixed(4),+pulses[i*3+1].toFixed(4),pulses[i*3+2]]);
      return {soundInitMs,audioWasReady,hooked,profileNote,observed,longTasks:events,districts,rawCallbacks,
        rawFields:['rafStampMs','entryMs','status'],clock:'相对出车。status 为 1 表示进入本帧，-1 为帧控过滤，0 为未进入。longTasks 是浏览器可报告的长任务起点与时长，可能漏掉记录边界。',
        mask:'screenDrawMask / screenUploadMask 位 1 仪表，2 手机地图，4 HUD，8 中控。mirrorView 0 未绘制，1 左，2 中，3 右。',
        overlap:'驾驶包含音频更新，世界包含建筑，天气灯光包含雨丝和玻璃模拟，座舱包含各画布和道路同步，上传与 mipmap 已含在渲染内。计时点有开销，不采集 GPU 时钟。'}
    }
  }
})();
let contacts=0;
function d1Touches(e){contacts=e.touches.length}
for(const kind of ['touchstart','touchend','touchcancel'])document.addEventListener(kind,d1Touches,{passive:true,capture:true});
