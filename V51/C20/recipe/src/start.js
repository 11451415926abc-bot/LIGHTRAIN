// Manual game only. Allocate once, after boot and before the first button tap.
// No GPU readback, timer loops, DOM updates or storage writes while sampling.
const C20_START=(()=>{
  const cols=['sinceTapMs','submitIntervalMs','rafGameMs','zM','speedKmh','draws','main','mirrors','glass','tri','mirrorPasses','dpr','width','height','resizeMs','degraded','mainStageMs','updateMs','renderSubmitMs','weather','shelter','diag','gateMs',
    'callbackEntryMs','rafStampMs','sincePrevEndToEntryMs','entryToUpdateMs','gatedCallbacks','mirrorStageMs','mirrorView','mainSaved','mirrorSaved','mainTri','mirrorTri','gas','braking','touchSteer','lookYaw'];
  const LIMIT=8192, stride=cols.length, raw=new Float64Array(LIMIT*stride);
  const button=document.getElementById('diag-btn-startlog');
  const modes=Object.keys(WEATHER_PRESETS);
  let entry=0,stamp=0,skipped=0,initAudioMs=null;
  let tap=null,prev=0,count=0,reason='',endTime=null,updateStart=0,renderStart=0,mainStart=0;
  function stop(why){
    if(!api.active)return;
    api.active=false;reason=why;endTime=performance.now()-tap;
    button.textContent=why==='complete'?'导出开局':'导出片段';
  }
  const api={
    active:false,
    pulse(now){entry=performance.now();stamp=now},
    skip(){skipped++},
    audio(t){initAudioMs=performance.now()-t},
    start(){if(tap!==null)return;tap=performance.now();api.active=true;button.textContent='开局采集中'},
    update(){updateStart=performance.now()},
    render(){renderStart=performance.now()},
    main(){mainStart=performance.now()},
    end(dt){
      const end=performance.now(),t=end-tap,p=renderer.info.render;
      let i=count*stride;
      raw[i++]=t;raw[i++]=count?end-prev:NaN;raw[i++]=dt;raw[i++]=STATE.carZ;raw[i++]=STATE.speed;
      raw[i++]=p.drawCalls;raw[i++]=p.drawCalls-DIAG.offCalls;raw[i++]=DIAG.mirrorCalls;raw[i++]=DIAG.glassCalls;
      raw[i++]=p.triangles;raw[i++]=DIAG.mirrorPassesFrame;raw[i++]=renderer.getPixelRatio();
      raw[i++]=renderer.domElement.width;raw[i++]=renderer.domElement.height;raw[i++]=C19Q.resizeMs;
      raw[i++]=+!!PERF_GATE.degraded;raw[i++]=end-mainStart;raw[i++]=renderStart-updateStart;raw[i++]=end-renderStart;
      raw[i++]=modes.indexOf(ENV.weatherId);raw[i++]=ENV.shelterFactor;raw[i++]=+(DIAG.open||DIAG.mini);raw[i++]=_hzMinMs;
      raw[i++]=entry-tap;raw[i++]=stamp-tap;raw[i++]=count?entry-prev:NaN;raw[i++]=updateStart-entry;
      raw[i++]=skipped;skipped=0;raw[i++]=mainStart-renderStart;
      raw[i++]=C20_DRAW.view;raw[i++]=C20_DRAW.mainSaved;raw[i++]=C20_DRAW.mirrorSaved;
      raw[i++]=p.triangles-DIAG.offTris;raw[i++]=DIAG.mirrorTris;
      raw[i++]=+!!INPUT.gas;raw[i++]=+!!INPUT.brake;raw[i++]=STATE.steerInput;raw[i++]=STATE.lookYaw;
      prev=end;count++;
      if(t>=30000)stop('complete');else if(count>=LIMIT)stop('capacity');
    },
    stop
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop('hidden')});
  button.addEventListener('click',()=>{
    if(!count){UI.toast('出车后自动记录前 30 秒');return}
    const frames=[];
    for(let j=0;j<count;j++) frames.push(Array.from(raw.subarray(j*stride,(j+1)*stride),x=>Number.isFinite(x)?+x.toFixed(5):null));
    const vals=frames.slice(1).map(x=>x[1]).sort((a,b)=>a-b);
    const data={build:'LIGHTRAIN V51 C20 手动驾驶',type:'startup',backend:renderer.backend.isWebGPUBackend?'WebGPU':'WebGL2',
      method:'从点出车起 30 秒，按主画面提交结束计时。首行间隔为空。没有读取屏幕呈现时刻或 GPU 用时。weather 对应 modes 下标，diag 表示诊断面板或迷你条打开。提前导出为当前快照。',
      completed:reason==='complete',reason:reason||'partial',tapToFirstSubmitMs:frames[0][0],lastSubmitMs:frames.at(-1)[0],endTime,
      fps:vals.length?1000*vals.length/(frames.at(-1)[0]-frames[0][0]):null,p95:vals.length?vals[Math.ceil(vals.length*.95)-1]:null,
      over40:vals.filter(x=>x>40).length,over25:vals.filter(x=>x>25).length,rafOver25:frames.slice(1).filter(x=>x[2]>25).length,
      instancing:C20_DRAW.report(),audioInitMs:initAudioMs,audioPrepMs:AUDIO.c20PreMs,audioHit:AUDIO.c20WarmHit,audioRate:AUDIO.ctx?.sampleRate??null,detail:'主/镜 Saved 是相同视锥下合并前后不透明绘制次数之差。非帧率增幅。镜面阶段包括世界矩阵更新。0/1/2/3 对应无/左/中/右镜。首帧过滤计数含启动时钟重置。',
      batch:C19_BATCH,pool:{...C19_POOL},modes,columns:cols,frames};
    const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='LIGHTRAIN_C20_Startup_'+Date.now()+'.json';
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  });
  return api;
})();
