"""Run in the project root. Standard Python 3.10+, local Three.js r187."""
from pathlib import Path as P
import hashlib,base64,gzip,re,json,difflib,os
os.chdir(P(__file__).resolve().parent)
sha=lambda b:hashlib.sha256(b).hexdigest()
base=P('base.html').read_bytes()
assert sha(base)=='a3cb6ab3973d0f893e1a021da08cd9500bb0dfa6a83f694d4f8a799baeef377f'
s=base.decode()
def rep(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
def span(a,b,v):
 rep(s[s.index(a):s.index(b,s.index(a))],v)
def src(n):return P('src',n).read_text(encoding='utf8')
s=s.replace("C19 城区性能试跑","C20 帧时间优化").replace("（基线 C18）","（基线 C19）").replace("opt67b_clean_v51_c19","opt67b_clean_v51_c20")
s=s.replace("C19 只写独立存档。可读时优先继承 C18。","C20 只写独立存档。可读时优先继承 C19。").replace('lightrain.c19.trial','lightrain.c20.trial')
s=s.replace('C19 独立存档','C20 独立存档').replace('C19: 出口效果','C20: 出口效果').replace('存档C19独立','存档C20独立')
span('  locked:true, pending:false','  flushMeters() {',src('saves.js'))
assert src('quality.js').strip() in s
# Audio synthesis is pure; only the allocation site moves.
rep('  _makeStereoPinkBuf(sec, seedSalt) {', '  _makeStereoPinkBuf(sec, seedSalt, factory=this.ctx) {')
rep('  _makeRainPatterBuf(sec) {', '  _makeRainPatterBuf(sec, factory=this.ctx) {')
assert s.count('const sr = this.ctx.sampleRate;')==2 and s.count('const buf = this.ctx.createBuffer(2, len, sr);')==2
s=s.replace('const sr = this.ctx.sampleRate;', 'const sr = factory.sampleRate;').replace('const buf = this.ctx.createBuffer(2, len, sr);','const buf = factory.createBuffer(2, len, sr);')
rep('  // 生成双声道去相关无缝循环粉红噪底', src('audio.js')+'  // 生成双声道去相关无缝循环粉红噪底')
span('      const rainBedBuf    = this._makeStereoPinkBuf(3.7, 104729);','      // 1. 车外宽广雨幕环境底噪层','''      const [rainBedBuf,rainPatterBuf,wind,tire] = this.useC20Beds(this.ctx);
      this.windBuf=wind;this.tireBuf=tire;
''')
rep("        setLoadProgress(100, '23:00 夜班已就绪 · 点击即刻出车');",'''        AUDIO.prepareC20Beds();
        setLoadProgress(100, '23:00 夜班已就绪 · 点击即刻出车');''')
rep('let c19MirrorWorld=false;',src('instancing.js')+'\nlet c19MirrorWorld=false;')
rep('      await init3D();','      await init3D();\n      C20_DRAW.setup();')
rep('  renderer.render(scene, cam);','  C20_DRAW.render(cam);')
s=s.replace('renderer.render(scene, camera);','C20_DRAW.render(camera);')
rep('          c19MirrorWorld=false;','          c19MirrorWorld=false;\n          C20_DRAW.reset();')
for part in ['legL.knee','legR.knee','armLGroup','bodyRoot']:
 i=s.index('  optimizeStaticMeshesInGroup('+part+',',s.index('function createHumanWithUmbrella('))
 a=s[i:s.index('\n',i)]
 rep(a,a[:-2]+',null,false,null,C20_DRAW.personCache);')
button='          <button class="diag-btn primary" id="diag-btn-startlog" type="button">导出开局</button>\n'
entry="document.getElementById('btn-start').addEventListener('click', () => {"
span('// Manual game only.',entry,src('start.js')+'\n')
s=s.replace('C19_START','C20_START')
rep('  C20_START.start();\n  AUDIO.init();','  C20_START.start();\n  const tAudio=performance.now(); AUDIO.init(); C20_START.audio(tAudio);')
rep('        function loop(now) {','        function loop(now) {\n          if(C20_START.active)C20_START.pulse(now);')
rep('          if (elapsedMs < minMs) return;', '          if (elapsedMs < minMs) {if(C20_START.active)C20_START.skip();return}')
import sys,sections
if '--split' in sys.argv: sections.make(s,base)
if '--parts' in sys.argv: s=sections.read()
blocks=['<!-- '+P('vendor/LICENSE').read_text(encoding='utf8')+' -->']
for mod in ('core','tsl','webgpu'):
 data=base64.b64encode(gzip.compress(P('vendor/three.'+mod+'.js').read_bytes(),mtime=0)).decode()
 blocks.append(f'<script type="application/octet-stream" id="r187-{mod}">{data}</script>')
rep('  <script>','\n'.join(blocks)+'\n  <script>')
game=P('灯雨V51C20_性能试跑版.html')
game.write_bytes(s.encode())
gamehash=sha(game.read_bytes())
print(game,gamehash)
assert 'fetch(' not in s
# No manual startup logger or second timing stream in the benchmark.
span('// Manual game only.',entry,'')
rep('  const tAudio=performance.now(); AUDIO.init(); C20_START.audio(tAudio);','  AUDIO.init();')
rep('          if (elapsedMs < minMs) {if(C20_START.active)C20_START.skip();return}','          if (elapsedMs < minMs) return;')
s=re.sub(r'^.*C20_START[.](?:stop|start|end|render|main|update|pulse)\(.*\n','',s,flags=re.M).replace('DIAG.passActive = C20_START.active || DIAG.open','DIAG.passActive = DIAG.open')
s=s.replace(button,'')
assert 'C20_START' not in s
# Do not run any audio prep in the cruise.
rep('        AUDIO.prepareC20Beds();\n','')
# Panel-only code and instrumentation
rep('<meta charset="UTF-8" />','<meta charset="UTF-8" />\n  <meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; object-src \'none\'; base-uri \'none\'">')
span('<title>','</title>','<title>灯雨 · V51 C20 | 双轮巡航 · P05')
rep("const GPU_ON = _urlParams.get('gpu') === '1';","let GPU_ON = false;")
rep('const _urlParams = new URLSearchParams(window.location.search);',"const _urlParams = new URLSearchParams('seed=20261212');")
rep('正在载入夜班存档与光影系统','正在准备临时测试环境')
span('  locked:true, pending:false','  flushMeters() {','  load() {},\n  save() {},\n')
rep('        btn.disabled = false;','        btn.disabled = false;\n        P17LAB.ready();')
rep('        function loop(now) {','        function loop(now) {\n          P17LAB.pulse(now);if(P17LAB.done)return;')
rep('          if (STATE.started) {\n            const cur=renderer.getPixelRatio();','          if (STATE.started && !P17LAB.fixed) {\n            const cur=renderer.getPixelRatio();')
rep('          update(dt, LEGACY_TIME ? (now / 1000) : ANIM_TIME);','''          P17LAB.before(now,elapsedMs);if(P17LAB.done)return;
          if(!P17LAB.fixed)update(dt, LEGACY_TIME ? (now / 1000) : ANIM_TIME);''')
rep('          renderGlassRainHeightmaps();\n          if (DIAG.lastFrameMs > 25','''          P17LAB.pre();
          renderGlassRainHeightmaps();
          if(P17LAB.fixed){} else if (DIAG.lastFrameMs > 25''')
rep('          const shareWorld=c19MirrorWorld', '          P17LAB.off();\n          const shareWorld=c19MirrorWorld')
rep('          if (STATE.started && DIAG.frameStats) DIAG.frameStats(elapsedMs);','          P17LAB.after(shareWorld);\n          if (STATE.started && DIAG.frameStats) DIAG.frameStats(elapsedMs);')
rep('function tickCabinFade(now) {','function tickCabinFade(now) {\n  if(P17LAB.done)return;')
# P02 – separate repeatable gameplay stream. Do not override global Math or Three internals.
s=s.replace('Math.random()', 'P05random()')
rep('let _seedState = SEED_VAL || 0;', '''let _seedState = SEED_VAL || 0;
let p05state = 95001213;
function P05random(){
 let t=p05state=(p05state+0x6d2b79f5)|0;
 t=Math.imul(t^(t>>>15),t|1);
 t^=t+Math.imul(t^(t>>>7),t|61);
 return ((t^(t>>>14))>>>0)/4294967296;
}''')
# Only in this build. Round-trip keys and clocks of the source game are untouched.
s=s.replace('window.innerWidth / window.innerHeight','P17LAB.W / P17LAB.H').replace('renderer.setSize(window.innerWidth, window.innerHeight);','renderer.setSize(P17LAB.W,P17LAB.H);')
rep('function resizeAll() {','function resizeAll() {\n  if(P17LAB.locked)return;')
rep('  const DIAG_REGISTRY = [','  Object.assign(DIAG,{trafficP:scanTrafficSnapshot,roadP:describeRoadSegment,lightsP:scanDynamicLights});\n  const DIAG_REGISTRY = [')
rep('  const len = pick(BRIDGE_TIERS);','  const len = 1350;')
span('  const len = pick(TUNNEL_TIERS);','  lastTunnelStyleIdx = sIdx;', '  const len=1120, sIdx=1;\n')
rep('placeTunnel(1150);','placeTunnel(1350);')
rep('placeBridge(tunnelObj.zone.endZ + 950);','placeBridge(3170);')
rep('placeTunnel(STATE.carZ + 1800 + P05random() * 800);','placeTunnel(tz.startZ+4170);')
rep('placeBridge(STATE.carZ + 2100 + P05random() * 900);','placeBridge(bz.startZ+4170);')
span('  let sz = desiredStartZ;','  obj.zone.startZ = sz;', '  const sz = desiredStartZ;\n')
rep('  const ezFinal = obj.zone.endZ;', '''  const ezFinal = obj.zone.endZ;
  for(const st of stationPool)if(st.worldZ>=sz-100 && st.worldZ<=ezFinal+100)
    st.worldZ=adjustNonOverlappingZ(ezFinal+115,true,true,true,st);''')
# Use the built-in cruise branch, keep impact checks, let steering control cancel bridge drift.
rep('    const dx = (STATE.latVel + bridgeWindPush) * dt;', '    const dx = (STATE.latVel + bridgeWindPush - (P17LAB.live ? bridgeWindPush : 0)) * dt;')
rep('    const cyc = (timeSec + cw.offsetSec) % 28.0;', '    const cyc = P17LAB.live ? 3.0 : (timeSec + cw.offsetSec) % 28.0;')
# Space the six same-direction cars 67m apart. Original quintic lane changes, radar and crash guards stay live.
rep('function startNpcLaneChange(sc, destX, isYield = false) {','''function startNpcLaneChange(sc, destX, isYield = false) {
  if (P17LAB.live && !(destX===4.95 && isYield)) return false;''')
rep('    if (ud.hornReactCd > 0) ud.hornReactCd -= dt;', '''    if(P17LAB.live && -sc.position.z<=206 && sc.position.x<3.4 && !ud.lcActive) {
      if(startNpcLaneChange(sc,4.95,true)) P17LAB.yielding(sc);
    }
    if (ud.hornReactCd > 0) ud.hornReactCd -= dt;''')
rep('    stepNpcLongitudinal(ud, targetSpd, dt, urgentLevel, ud.activeBoostCur > 1.2, minReqDecel);','    stepNpcLongitudinal(ud, P17LAB.live ? 19 : targetSpd, dt, urgentLevel, ud.activeBoostCur > 1.2, minReqDecel);')
rep('      const escapedFarAhead = (sc.position.z < sameFarLim);','      const cycleZ = sc.position.z - 67*sameDirPool.length;\n      const escapedFarAhead = (sc.position.z < sameFarLim);')
rep('      ud.laneCd = 1.4 + P05random() * 2.6;','''      if(P17LAB.live) {
        sc.position.z = cycleZ; sc.position.x = ud.laneX = ud.targetLaneX = 1.85;
        ud.speedMps=ud.curSpeed=19;ud.fromRear=false;
      }
      ud.laneCd = 1.4 + P05random() * 2.6;''')
rep('          DIAG.passActive = DIAG.open || DIAG.mini || DIAG._wantSnap;','          DIAG.passActive = true;')
rep('          P17LAB.pre();\n          renderGlassRainHeightmaps();','          P17LAB.pre();\n          renderGlassRainHeightmaps();P17LAB.glass();')
rep("function setLoadProgress(pct, msg) {","function setLoadProgress(pct, msg) {\n  P17LAB.load(pct,msg);")
rep('          P17LAB.pulse(now);if(P17LAB.done)return;', '          P17LAB.pulse(now);if(P17LAB.done||!P17LAB.live)return;')

rep('else { DIAG._mirrorSkipRun = 0; renderRealMirrors(false); }','else { DIAG._mirrorSkipRun = 0; renderRealMirrors(false); }\n          P17LAB.mirrored();')
rep('loadThree(0);',src('cruise.js').replace('GAME_HASH_HERE',gamehash))
rep('  <script>',src('cruise.ui')+'\n  <script>')
s=s.replace('存档C20独立','巡航无存档')
assert not re.search(r'localStorage\.|\bfetch\(|XMLHttpRequest|sendBeacon\(',s)
panel=P('灯雨V51C20_双轮巡航_P05.html')
panel.write_bytes(s.encode())
print(panel,sha(panel.read_bytes()))
