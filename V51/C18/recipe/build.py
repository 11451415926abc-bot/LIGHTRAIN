"""Run in the project root. Standard Python 3.10+, local Three.js r187."""
from pathlib import Path as P
import hashlib,base64,gzip,re,json,difflib,os
os.chdir(P(__file__).resolve().parent)
sha=lambda b:hashlib.sha256(b).hexdigest()
base=P('base.html').read_bytes()
assert sha(base)=='8b8035325ecb7f0887440499a45a262442b888b8c46beb272a744aab344a73e2'
s=base.decode()
def rep(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
def span(a,b,v):
 rep(s[s.index(a):s.index(b,s.index(a))],v)
def src(n):return P('src',n).read_text(encoding='utf8')
span('<title>','</title>','<title>灯雨 LIGHTRAIN · V51 C18 性能试跑 | WATER STUDIO')
s=s.replace('opt67b_clean_v51_c17','opt67b_clean_v51_c18').replace('C17 路面涟漪试跑（基线 C16）','C18 性能试跑（基线 C17）').replace('three r187 ESM三件套 fetch+blob 五源加载','three r187 本地加载')
rep('LIGHTRAIN · 深夜摆渡人','LIGHTRAIN · C18 性能试跑')
span('// ===== V49 TUNNEL_PERF_GATE','// ===== V49 CONTEXT_RESTORE',src('quality.js')+'\n')
span('  PERF_GATE.tick(); // V49','\n}', '')
span('        let _dprCur = renderer.getPixelRatio()', '_wasStarted = false, _wasPaused = false;', '        let ')
rep('PERF_FPS = 60; _dprLowT = 0; _dprHiT = 0;', 'PERF_FPS = 60; C18Q.resetSample();')
span('          // 温控自适应动态分辨率','          update(dt, LEGACY_TIME',src('dpr.js'))
span('          if (STATE.started && DIAG.frameStats)', '\n','')
span('const LEGACY_DPR =','\n','')
span('const LEGACY_SAVE =','\n','')
rep("const SAVE_KEY_V49 = 'lightrain.v49';","const SAVE_KEY_V49 = 'lightrain.c18.trial';")
span('  nsMigrated: false,','  flushMeters() {',src('saves.js'))
rep('STATE.savedBaseZ = STATE.wheelOdoMeters;\n      this.save();\n    }','STATE.savedBaseZ = STATE.wheelOdoMeters;\n      this.save();\n    } else if (this.pending && !this.locked) this.save();')
rep("  UI.toast('轻踩油门出发 · 轻触左侧手机可换机与接单', 2600);","  if (STORAGE.warning) UI.toast(STORAGE.warning,5300);\n  else UI.toast('C18 独立存档 · 轻踩油门出发',2600);")
# Skip the unused upload in the node material path. Retain glass simulation.
old='  packGlassPoolToGpu(GLASS_SIM.front, GLASS_GPU.front);\n  packGlassPoolToGpu(GLASS_SIM.side,  GLASS_GPU.side);'
assert s.count(old)==2
s=s.replace(old,'  if (!PILOT_NODE) {\n    '+old.strip().replace('\n  ','\n    ')+'\n  }')
rep('    renderer.render(scene, this.cam);','''    const priorDraw=renderer.info.render.drawCalls, priorTri=renderer.info.render.triangles;
    renderer.render(scene, this.cam);''')
rep('DIAG.offCalls += renderer.info.render.drawCalls;','DIAG.offCalls += renderer.info.render.drawCalls-priorDraw;')
rep('DIAG.offTris  += renderer.info.render.triangles;', 'DIAG.offTris  += renderer.info.render.triangles-priorTri;')
# Counters refer to a single frame (reset by loop). Mirrors restore visibility before main.
rep('function _mirRenderPass(rt, cam) {','''let c18MirrorWorld=false;
function _mirRenderPass(rt, cam) {
  const dc0=DIAG.passActive?renderer.info.render.drawCalls:0;
  const tri0=DIAG.passActive?renderer.info.render.triangles:0;''')
rep('  renderer.render(scene, cam);\n  if (DIAG.passActive) {','  renderer.render(scene, cam);\n  c18MirrorWorld=scene.matrixWorldAutoUpdate===true;\n  if (DIAG.passActive) {')
rep('const mc = renderer.info.render.drawCalls, mt = renderer.info.render.triangles;', 'const mc = renderer.info.render.drawCalls-dc0, mt = renderer.info.render.triangles-tri0;')
for side in ('front','side'):
 a=f'renderer.render(GLASS_GPU.{side}.scene, glassRainOrthoCam);'
 rep(a,'const dc0=renderer.info.render.drawCalls, tri0=renderer.info.render.triangles;\n      '+a)
s=s.replace('const gc = renderer.info.render.drawCalls, gt = renderer.info.render.triangles;', 'const gc = renderer.info.render.drawCalls-dc0, gt = renderer.info.render.triangles-tri0;')
rep('function renderRealMirrors(forceAll = false) {','function renderRealMirrors(forceAll = false, warmEntrance=false) {')
for obj in ('tunnelObj','bridgeObj'):
 rep('if ('+obj+' && '+obj+'.zone.startZ - STATE.carZ > -2) _mirHide','if (!warmEntrance && '+obj+' && '+obj+'.zone.startZ - STATE.carZ > -2) _mirHide')
rep('  const prevTarget = renderer.getRenderTarget();\n  if (doC) {','  const prevTarget = renderer.getRenderTarget();\n  try {\n  if (doC) {')
rep('    _mirRenderPass(MIRROR_RT.rtC, MIRROR_RT.camC);','    try { _mirRenderPass(MIRROR_RT.rtC, MIRROR_RT.camC); if(warmEntrance) C18Q.warmPasses++; } finally {')
rep('    _mirSetArrVis(MIRROR_RT.centerSkip, true);','    _mirSetArrVis(MIRROR_RT.centerSkip, true);\n    }')
rep('    if (doL) _mirRenderPass(MIRROR_RT.rtL, MIRROR_RT.camL);','    try {\n    if (doL) { _mirRenderPass(MIRROR_RT.rtL, MIRROR_RT.camL); if(warmEntrance) C18Q.warmPasses++; }')
rep('    if (doR) _mirRenderPass(MIRROR_RT.rtR, MIRROR_RT.camR);','    if (doR) { _mirRenderPass(MIRROR_RT.rtR, MIRROR_RT.camR); if(warmEntrance) C18Q.warmPasses++; }\n    } finally {')
rep('    _mirSetArrVis(MIRROR_RT.sideSkip, true);\n  }\n  renderer.setRenderTarget(prevTarget);','    _mirSetArrVis(MIRROR_RT.sideSkip, true);\n    }\n  }\n  } finally {\n  renderer.setRenderTarget(prevTarget);')
rep('  _mirRestoreAll();\n}', '  _mirRestoreAll();\n  }\n}')
rep('          // 1 帧隐式 GPU 上传 Pass\n          renderer.render(scene, camera);','          // 1 帧隐式 GPU 上传 Pass\n          renderer.render(scene, camera);\n'+src('warm.js'))
rep('          renderGlassRainHeightmaps();\n          if (DIAG.lastFrameMs > 25','          c18MirrorWorld=false;\n          renderGlassRainHeightmaps();\n          if (DIAG.lastFrameMs > 25')
rep('          renderer.render(scene, camera);\n          const curProgsLen', '''          // Scene transforms already propagated by the mirror render. No transform changes
          // between this and main. Debug overlays and planar mode retain three.js defaults.
          const shareWorld=c18MirrorWorld && !DIAG.wireOn && !P6_REQ && scene.matrixWorldAutoUpdate;
          if (shareWorld) scene.matrixWorldAutoUpdate=false;
          try { renderer.render(scene, camera); }
          finally { if (shareWorld) scene.matrixWorldAutoUpdate=true; }
          if (STATE.started && DIAG.frameStats) DIAG.frameStats(elapsedMs);
          const curProgsLen''')
span('            DIAG.mainCalls  = renderer.info.render.drawCalls;', '            DIAG.passActive = false;', '''            DIAG.totalCalls=renderer.info.render.drawCalls;
            DIAG.totalTris=renderer.info.render.triangles;
            DIAG.mainCalls=DIAG.totalCalls-DIAG.offCalls;
            DIAG.mainTris=DIAG.totalTris-DIAG.offTris;
''')
rep('const curProgsLen = (renderer.info && renderer.info.programs) ? renderer.info.programs.length : 0;', 'const curProgsLen = renderer.info.memory.programs;')
rep('if (curProgsLen !== DIAG._lastProgCount) {','if (renderer.info.programs && curProgsLen !== DIAG._lastProgCount) {')
s=s.replace('renderer && renderer.info && renderer.info.programs ? renderer.info.programs.length : 0','renderer?.info?.memory?.programs || 0').replace('(renderer && renderer.info.programs) ? renderer.info.programs.length : 0','renderer?.info?.memory?.programs || 0').replace('renderer.info.programs ? renderer.info.programs.length : 0','renderer.info.memory.programs || 0')
rep('c = inf.render.calls;', 'c = inf.render.drawCalls;')
rep('pl = inf.programs ? inf.programs.length : 0','pl = inf.memory.programs || 0')
rep('diag sampled before render, lags ms by one frame','rAF interval at frame start; counts at end of the same frame')
s=s.replace('温控顶','动态上限').replace('V49基建: 隧道门禁','C18: 出口效果')
span('| 存档${LEGACY_SAVE',' | V50视觉:', '| 存档C18独立 | 画质C18连续采样')
assert not re.search('LEGACY_DPR|LEGACY_SAVE|_dprCur|nsMigrated',s)
span('// ===== V51-B：three r187 ESM 三件套','function setLoadProgress(','''// C18. Local r187 only.
const THREE_CDNS=[{core:'core',tsl:'tsl',webgpu:'webgpu'}];
''')
span('  const fetchText = async (url) => {','  const toBlobUrl = (text) => {','''  const fetchText=async part=>{
    const item=document.getElementById('r187-'+part);
    const bin=atob(item.textContent);item.remove();
    const arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
    return await new Response(new Blob([arr]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  };
''')
s=s.replace('正在连接 3D 渲染引擎','正在解压本地渲染引擎').replace('3D 引擎加载失败（请检查网络）','本地引擎加载失败').replace('请检查网络连接后刷新重试','请用新版 Chrome 打开完整 HTML')
import sys,sections
if '--split' in sys.argv: sections.make(s,base)
if '--parts' in sys.argv: s=sections.read()
blocks=['<!-- '+P('vendor/LICENSE').read_text(encoding='utf8')+' -->']
for mod in ('core','tsl','webgpu'):
 data=base64.b64encode(gzip.compress(P('vendor/three.'+mod+'.js').read_bytes(),mtime=0)).decode()
 blocks.append(f'<script type="application/octet-stream" id="r187-{mod}">{data}</script>')
rep('  <script>','\n'.join(blocks)+'\n  <script>')
game=P('灯雨V51C18_性能试跑版.html')
game.write_bytes(s.encode())
gamehash=sha(game.read_bytes())
print(game,gamehash)
assert 'fetch(' not in s
# Panel-only code and instrumentation
rep('<meta charset="UTF-8" />','<meta charset="UTF-8" />\n  <meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; object-src \'none\'; base-uri \'none\'">')
span('<title>','</title>','<title>灯雨 · V51 C18 | 双轮巡航 · P03')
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
rep('          const shareWorld=c18MirrorWorld', '          P17LAB.off();\n          const shareWorld=c18MirrorWorld')
rep('          if (STATE.started && DIAG.frameStats) DIAG.frameStats(elapsedMs);','          P17LAB.after(shareWorld);\n          if (STATE.started && DIAG.frameStats) DIAG.frameStats(elapsedMs);')
rep('function tickCabinFade(now) {','function tickCabinFade(now) {\n  if(P17LAB.done)return;')
# P02 – separate repeatable gameplay stream. Do not override global Math or Three internals.
s=s.replace('Math.random()', 'P03random()')
rep('let _seedState = SEED_VAL || 0;', '''let _seedState = SEED_VAL || 0;
let p03state = 95001213;
function P03random(){
 let t=p03state=(p03state+0x6d2b79f5)|0;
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
rep('placeTunnel(STATE.carZ + 1800 + P03random() * 800);','placeTunnel(tz.startZ+4170);')
rep('placeBridge(STATE.carZ + 2100 + P03random() * 900);','placeBridge(bz.startZ+4170);')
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
rep('      ud.laneCd = 1.4 + P03random() * 2.6;','''      if(P17LAB.live) {
        sc.position.z = cycleZ; sc.position.x = ud.laneX = ud.targetLaneX = 1.85;
        ud.speedMps=ud.curSpeed=19;ud.fromRear=false;
      }
      ud.laneCd = 1.4 + P03random() * 2.6;''')
rep('          DIAG.passActive = DIAG.open || DIAG.mini || DIAG._wantSnap;','          DIAG.passActive = true;')
rep('          P17LAB.pre();\n          renderGlassRainHeightmaps();','          P17LAB.pre();\n          renderGlassRainHeightmaps();P17LAB.glass();')
rep("function setLoadProgress(pct, msg) {","function setLoadProgress(pct, msg) {\n  P17LAB.load(pct,msg);")
rep('          P17LAB.pulse(now);if(P17LAB.done)return;', '          P17LAB.pulse(now);if(P17LAB.done||!P17LAB.live)return;')

rep('else { DIAG._mirrorSkipRun = 0; renderRealMirrors(false); }','else { DIAG._mirrorSkipRun = 0; renderRealMirrors(false); }\n          P17LAB.mirrored();')
rep('loadThree(0);',src('cruise.js').replace('GAME_HASH_HERE',gamehash))
rep('  <script>',src('cruise.ui')+'\n  <script>')
rep('存档C18独立','巡航无存档')
assert not re.search(r'localStorage\.|\bfetch\(|XMLHttpRequest|sendBeacon\(',s)
panel=P('灯雨V51C18_双轮巡航_P03.html')
panel.write_bytes(s.encode())
print(panel,sha(panel.read_bytes()))
