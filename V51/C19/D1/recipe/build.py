from pathlib import Path as P
import hashlib,json
src=next(P('../work19').glob('*性能试跑版.html'))
s=src.read_text()
sha=hashlib.sha256(src.read_bytes()).hexdigest()
assert sha=='eb502311968c178d7fc316d2a73942f6d6fbb3c8319bfcda2a1f255b0649d1e9'
def rep(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
def area(a,b,x,y):
 i=s.index(a);j=s.index(b,i);t=s[i:j]
 assert t.count(x)==1,(x,t.count(x))
 rep(t,t.replace(x,y))
s=s.replace("C19 城区性能试跑","C19 D1 · 30 秒诊断").replace('导出开局','导出诊断').replace('开局采集中','诊断采集中').replace("C19 独立存档 · 轻踩油门出发","D1 正在记录 30 秒 · 结束后点 DIAG 导出").replace('存档C19独立','存档D1独立')
rep("const SAVE_KEY_V49 = 'lightrain.c19.trial';","const SAVE_KEY_V49 = 'lightrain.c19.d1.trial';")
rep("this.prior ?? localStorage.getItem('lightrain.c18.trial')","this.prior ?? localStorage.getItem('lightrain.c19.trial') ?? localStorage.getItem('lightrain.c18.trial')")
rep("const C19_START=(()=>{",P('probe.js').read_text()+"\nconst C19_START=(()=>{")
rep("'diag','gateMs'];","'diag','gateMs',...D1.keys];")
rep("api.active=false;reason=why;","D1.stop();api.active=false;reason=why;")
rep('tap=performance.now();api.active=true;', 'tap=performance.now();D1.start(tap);api.active=true;')
rep('updateStart=performance.now()}', 'updateStart=performance.now();D1.update(updateStart)}')
rep('renderStart=performance.now()}', 'renderStart=performance.now();D1.render(renderStart)}')
rep('mainStart=performance.now()}', 'mainStart=performance.now();D1.main(mainStart)}')
rep('prev=end;count++;','D1.finish(raw,i,end);prev=end;count++;')
rep("const data={build:'LIGHTRAIN V51 C19 手动驾驶',","const data={build:'LIGHTRAIN V51 C19 D1',source:'"+sha+"',profile:D1.report(),")
rep("'LIGHTRAIN_C19_Startup_'","'LIGHTRAIN_C19_D1_'")
rep('  C19_START.start();\n  AUDIO.init();', '  C19_START.start();\n  const d1AudioAt=performance.now(); AUDIO.init(); D1.audio(d1AudioAt);')
rep('        function loop(now) {','        function loop(now) {\n          if(C19_START.active) D1.pulse(now);')
rep('          if (elapsedMs < minMs) return;','          if (elapsedMs < minMs){if(C19_START.active) D1.skip();return}\n          if(C19_START.active) D1.begin(now);')
rep('          // 硬错误自动守卫：纯标量校验','          if(C19_START.active) D1.doneUpdate();\n          // 硬错误自动守卫：纯标量校验')
rep('function _mirRenderPass(rt, cam) {','function _mirRenderPass(rt, cam) {\n  if(D1.open)D1.step[32]=cam===MIRROR_RT.camL?1:cam===MIRROR_RT.camC?2:3;')
rep('              cabinSweepLight.shadow.needsUpdate = true;', '              if(D1.open)D1.step[33]=1;\n              cabinSweepLight.shadow.needsUpdate = true;')
def time(x,n,bit=0):
 measure='D1.mark('+str(n)+',tD1)'if not bit else 'D1.paint('+str(n)+',tD1,'+str(bit)+')'
 return '{const tD1=D1.open?performance.now():0; '+x+' if(D1.open)'+measure+';}'
for j,name in enumerate(['stepDrivingPhysics(dt, timeSec, _frameCtx);','stepWorldAndTraffic(dt, timeSec, _frameCtx);','stepAtmosphereAndLighting(dt, timeSec, _frameCtx);','stepCabinAndScreens(dt, timeSec);']):rep(name,time(name,j+6))
area('function stepWorldAndTraffic','function stepAtmosphereAndLighting','syncBuildingInstances();',time('syncBuildingInstances();',10))
rep('  // 3D 空间 360° 羽化光学雨丝','  const d1RainStart=D1.open?performance.now():0;\n  // 3D 空间 360° 羽化光学雨丝')
rep('  // 后排 3D 乘客自然微幅呼吸','  if(D1.open)D1.mark(11,d1RainStart);\n  // 后排 3D 乘客自然微幅呼吸')
for j,x in enumerate(['update3DGlassRain(dt);','AUDIO.update(speedRatio, dt);']):rep(x,time(x,j+12))
for j,x in enumerate(['updateClusterTexture();','updateHudTexture();','updatePhoneTexture();','updateRadioTexture(timeSec);','syncRoadShaderUniforms(timeSec, dt);','UI.updateHUD();']):
 area('function stepCabinAndScreens','function update(dt, timeSec)',x,time(x,j+14,[1,4,2,8,0,0][j]))
rep('  save() {\n    if (this.locked) return false;',"""  save() {
    const counting=typeof D1!=='undefined'&&D1.open,ts= counting?performance.now():0;
    try{return this.d1Save()}finally{if(counting){D1.mark(20,ts); D1.step[48]++}}
  },
  d1Save() {
    if (this.locked) return false;""")
assert s.count('localStorage.setItem')==1
P('灯雨V51C19_D1_手动性能诊断.html').write_text(s)
