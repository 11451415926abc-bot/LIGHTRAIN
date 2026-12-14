from pathlib import Path as P
import re,hashlib
W=P('../work20')
old=next(W.glob('*P05.html'))
assert hashlib.sha256(old.read_bytes()).hexdigest()=='91882fcf55492a8331767ffb7fb758ef23a2380f7f7b9fada2a2eecb276e5e0b'
s=old.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:150],s.count(a))
 s=s.replace(a,b)
def span(a,b,v):
 i=s.index(a);j=s.index(b,i)
 rep(s[i:j],v)
rep('灯雨 · V51 C20 | 双轮巡航 · P05','灯雨 · V51 C20 | 镜面合批对照 · M1')
rep('C20 · P05','C20 · M1')
rep('id="Pstate">双轮巡航','id="Pstate">镜面对照')
rep('横向视野 · 动态分辨率','固定分辨率 · 自动交替')
s=s.replace('暴雨夜景 · 200 km/h · 自动让行','A 镜面合批　/　B 镜面逐件绘制')
rep('两轮共 8.34 km · 含连接路','两轮 8.34 km · 同位置互换')
rep('/* P05.','/* M1.')
rep("const C20_DRAW=(()=>{","const MIRROR_TEST={variant:0,quarter:-1,core:0,frontUsed:0,rearUsed:0};\nconst C20_DRAW=(()=>{")
rep('function reset(){api.mainSaved=0;', 'function reset(){MIRROR_TEST.frontUsed=MIRROR_TEST.rearUsed=0;api.mainSaved=0;')
rep('    if(!api.enabled||!groups.length||active||DIAG.wireOn||cam.isArrayCamera||','    if(cam!==camera && MIRROR_TEST.variant===1)return renderer.render(scene,cam);\n    if(!api.enabled||!groups.length||active||DIAG.wireOn||cam.isArrayCamera||')
rep('      if(mirror)api.mirrorSaved+=saved;else api.mainSaved=saved;', '      if(mirror){api.mirrorSaved+=saved;MIRROR_TEST.rearUsed++}else{api.mainSaved=saved;MIRROR_TEST.frontUsed++}')
# P05's live quality controls are bypassed for both conditions, without touching the hand-driving version.
span('          if (STATE.started && !P17LAB.fixed) {\n            const cur=renderer.getPixelRatio();','          P17LAB.before(now,elapsedMs);','          // M1: retain startup resolution across both runs. No resizing or quality reduction.\n')
rep("const names=['城区','隧道','连接','大桥']",P('method.js').read_text()+"\n const names=['城区','隧道','连接','大桥']")
rep("if(!terminal)put('state',title(phase));", "if(!terminal)put('state',measured?title(phase)+' '+(MIRROR_TEST.variant?'B':'A'):'对照预热');")
rep("put('cool',Math.ceil(DIAG.dprCooldownSec||0));","put('cool','锁定');")
rep("cool|冷却s", "cool|画质")
rep("put('health','暴雨 · '+STATE.currentGear+'挡 '+Math.round(STATE.rpm)+' rpm · TSL '+errors.filter(e=>e.tsl).length);","put('health',(MIRROR_TEST.variant?'B 逐件':'A 合批')+' · 暴雨 · TSL '+errors.filter(e=>e.tsl).length);")
rep("if(finished){\n   if(group.some", "if(finished){\n   validateExperiment();\n   if(group.some")
rep("build:'LIGHTRAIN V51 C20 P05',source:", "build:'LIGHTRAIN V51 C20 M1',experiment:compareSummary(),source:")
rep("a.download='LIGHTRAIN_C20_P05_", "a.download='LIGHTRAIN_C20_M1_")
rep("put('title',stopReason||(valid?'双轮巡航完成':'已完成，需核对'));", "put('title',stopReason||(valid?'镜面对照已完成':'对照未通过校验'));")
span("  put('message',s.frames?", "  el('dialog').hidden=false;", """  const exp=data.experiment, pair=exp.modesCore;
  if(valid && exp.usablePairs===16){
   const detail=pair.map((q,i)=>(i?'B 逐件':'A 合批')+'　镜面 '+f(q.meanMirrorActiveMs,2)+' ms　'+f(q.fps,2)+' FPS').join('\\n');
   el('message').style.whiteSpace='pre-line';
   put('message',detail+'\\n共 16 对。每段前 25 米单列，镜面耗时只统计刷新帧。');
  }else put('message',data.flags.join('、')||'采样未完成，可以导出已有数据。');
  put('tip',(valid?'固定 DPR '+f(exp.testDpr,2)+' · '+actual+'。':'')+'请导出完整 JSON。'+(errors.some(e=>e.tsl)?'已记录原有 TSL 报错。':'')+(GPU_ON&&actual==='WebGL2'?'WebGPU 已回退。':''));
""")
rep('  api.live=true;beginAt=performance.now();',"""  testDpr=n(renderer.getPixelRatio(),4);testW=renderer.domElement.width;testH=renderer.domElement.height;
  _activeDprCap=renderer.getPixelRatio();
  api.live=true;beginAt=performance.now();""")
rep("   if(!api.live)return;\n   if(STATE.contextLost", "   if(!api.live)return;\n   entry=performance.now();\n   if(STATE.contextLost")
rep("   INPUT.gas=INPUT.left=INPUT.right=INPUT.brake=false;", """   setCase(startZ,phase);
   INPUT.gas=INPUT.left=INPUT.right=INPUT.brake=false;""")
rep("'mainStageMs','sharedWorld'];","'mainStageMs','sharedWorld','variant','quarter','core','mirrorView','mainSaved','mirrorSaved','mirrorBatchUsed','mainBatchUsed','fromPrevEndToEntryMs','entryToUpdateMs'];")
rep('n(mirrorSpan),n(end-mainStart),+!!shared];', 'n(mirrorSpan),n(end-mainStart),+!!shared, MIRROR_TEST.variant,MIRROR_TEST.quarter,MIRROR_TEST.core,C20_DRAW.view,C20_DRAW.mainSaved,C20_DRAW.mirrorSaved,MIRROR_TEST.rearUsed,MIRROR_TEST.frontUsed,n(entry-(end-dt),5),n(t0-entry,5)];')
rep("method:'整帧末提交间隔", "method:'镜面合批对照，固定启动分辨率。variant=0 对应 A，1 对应 B。quarter 为全程分段 0 至 31。core 表示过了小段前 25 米。整帧末提交间隔")
assert not re.search(r'localStorage\.|\bfetch\(|XMLHttpRequest|sendBeacon\(',s)
assert "C20 P05" not in s and "C20_P05_" not in s
out=P('灯雨V51C20_镜面合批对照_M1.html')
out.write_text(s)
print(out,len(s),hashlib.sha256(out.read_bytes()).hexdigest())
