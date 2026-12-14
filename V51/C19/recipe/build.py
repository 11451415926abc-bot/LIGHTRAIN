"""Run in the project root. Standard Python 3.10+, local Three.js r187."""
from pathlib import Path as P
import hashlib,base64,gzip,re,json,difflib,os
os.chdir(P(__file__).resolve().parent)
sha=lambda b:hashlib.sha256(b).hexdigest()
base=P('base.html').read_bytes()
assert sha(base)=='51ff67bb66e403f4ceffa8a212998f944278cebeb37f198f294f318eb9e132ad'
s=base.decode()
def rep(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
def span(a,b,v):
 rep(s[s.index(a):s.index(b,s.index(a))],v)
def src(n):return P('src',n).read_text(encoding='utf8')
s=s.replace('C18','C19').replace('c18MirrorWorld','c19MirrorWorld').replace('opt67b_clean_v51_c18','opt67b_clean_v51_c19').replace('lightrain.c18.trial','lightrain.c19.trial')
s=s.replace('C19 性能试跑（基线 C17）','C19 城区性能试跑（基线 C18）').replace('C19 性能试跑','C19 城区性能试跑')
rep('// 回滚开关：?legacySave=1 完全走 V48 旧 key 读写路径。','// C19 只写独立存档。可读时优先继承 C18。')
span('  locked:true, pending:false','  flushMeters() {',src('saves.js'))
assert src('quality.js').strip() in s
rep('const LEGACY_TIME =',"""const C19_BATCH = _urlParams.get('legacyC19')!=='1';
const C19_POOL = {taxiBefore:0,taxiAfter:0,hits:0,faces:0};
const LEGACY_TIME =""")
rep('function getNpcShared() {',src('traffic.js')+'\nfunction getNpcShared() {')
rep('  SHARED.npc = {','  SHARED.npc = {\n    c19Cache:new Map(), c19Faces:new Map(),')
rep('  return SHARED.npc;\n}', '  c19TaxiGroups(SHARED.npc.taxiBoxGeo, SHARED.npc.taxiBoxMats);\n  return SHARED.npc;\n}')
rep('allowTransparent = false, disposableSet = null) {','allowTransparent = false, disposableSet = null, c19Cache = null) {')
rep('    const mergedGeo = mergeStaticGeos(bucket.items);','    const mergedGeo = c19Cache ? c19SharedMerge(c19Cache,bucket.items) : mergeStaticGeos(bucket.items);')
rep("function createDetailedNPC(colorHex, carType = 'sedan')", "function createDetailedNPC(colorHex, carType = 'sedan', fixedTail = false)")
rep('createDetailedNPC(npcSpecs[i].color, npcSpecs[i].type)','createDetailedNPC(npcSpecs[i].color, npcSpecs[i].type, true)')
rep('  optimizeStaticMeshesInGroup(cg, npcSkip);',"""  const combined=optimizeStaticMeshesInGroup(cg,npcSkip,null,false,null,C19_BATCH?N.c19Cache:null);
  if(C19_BATCH) {
    const front=[N.lensMat,N.drlMat,N.fogMat].map(m=>combined.default?.find(o=>o.material===m));
    c19Lamps(cg,front);
    if(fixedTail)c19Lamps(cg,[tlBar,thirdBrake,...tailMeshes]);
  }""")
button='          <button class="diag-btn primary" id="diag-btn-startlog" type="button">导出开局</button>\n'
rep('          <button class="diag-btn primary" id="diag-btn-copy"', button+'          <button class="diag-btn primary" id="diag-btn-copy"')
entry="""document.getElementById('btn-start').addEventListener('click', () => {"""
rep(entry,src('start.js')+'\n'+entry+'\n  C19_START.start();')
rep('          if (document.hidden || STATE.contextLost) { last = now;', """          if(C19_START.active && (document.hidden||STATE.contextLost||STATE.paused||DIAG.frozen)) C19_START.stop('interrupted');
          if (document.hidden || STATE.contextLost) { last = now;""")
for anchor,what in [('update(dt, LEGACY_TIME ? (now / 1000) : ANIM_TIME);','update'),('renderGlassRainHeightmaps();','render'),('try { renderer.render(scene, camera); }','main')]:
 rep('\n          '+anchor,'\n          if(C19_START.active) C19_START.'+what+'();\n          '+anchor)
rep('          DIAG.passActive = DIAG.open || DIAG.mini || DIAG._wantSnap;', '          DIAG.passActive = C19_START.active || DIAG.open || DIAG.mini || DIAG._wantSnap;')
rep('          if (STATE.started && DIAG.frameStats) DIAG.frameStats(elapsedMs);','          if(C19_START.active) C19_START.end(elapsedMs);\n          if (STATE.started && DIAG.frameStats) DIAG.frameStats(elapsedMs);')
import sys,sections
if '--split' in sys.argv: sections.make(s,base)
if '--parts' in sys.argv: s=sections.read()
blocks=['<!-- '+P('vendor/LICENSE').read_text(encoding='utf8')+' -->']
for mod in ('core','tsl','webgpu'):
 data=base64.b64encode(gzip.compress(P('vendor/three.'+mod+'.js').read_bytes(),mtime=0)).decode()
 blocks.append(f'<script type="application/octet-stream" id="r187-{mod}">{data}</script>')
rep('  <script>','\n'.join(blocks)+'\n  <script>')
game=P('灯雨V51C19_性能试跑版.html')
game.write_bytes(s.encode())
gamehash=sha(game.read_bytes())
print(game,gamehash)
assert 'fetch(' not in s
# No manual startup logger or second timing stream in the benchmark.
span('// Manual game only.',entry,'')
s=re.sub(r'^.*C19_START[.](?:stop|start|end|render|main|update)\(.*\n','',s,flags=re.M).replace('DIAG.passActive = C19_START.active || DIAG.open','DIAG.passActive = DIAG.open')
s=s.replace(button,'')
assert 'C19_START' not in s
# Panel-only code and instrumentation
rep('<meta charset="UTF-8" />','<meta charset="UTF-8" />\n  <meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; object-src \'none\'; base-uri \'none\'">')
span('<title>','</title>','<title>灯雨 · V51 C19 | 双轮巡航 · P04')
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
s=s.replace('Math.random()', 'P04random()')
rep('let _seedState = SEED_VAL || 0;', '''let _seedState = SEED_VAL || 0;
let p04state = 95001213;
function P04random(){
 let t=p04state=(p04state+0x6d2b79f5)|0;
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
rep('placeTunnel(STATE.carZ + 1800 + P04random() * 800);','placeTunnel(tz.startZ+4170);')
rep('placeBridge(STATE.carZ + 2100 + P04random() * 900);','placeBridge(bz.startZ+4170);')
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
rep('      ud.laneCd = 1.4 + P04random() * 2.6;','''      if(P17LAB.live) {
        sc.position.z = cycleZ; sc.position.x = ud.laneX = ud.targetLaneX = 1.85;
        ud.speedMps=ud.curSpeed=19;ud.fromRear=false;
      }
      ud.laneCd = 1.4 + P04random() * 2.6;''')
rep('          DIAG.passActive = DIAG.open || DIAG.mini || DIAG._wantSnap;','          DIAG.passActive = true;')
rep('          P17LAB.pre();\n          renderGlassRainHeightmaps();','          P17LAB.pre();\n          renderGlassRainHeightmaps();P17LAB.glass();')
rep("function setLoadProgress(pct, msg) {","function setLoadProgress(pct, msg) {\n  P17LAB.load(pct,msg);")
rep('          P17LAB.pulse(now);if(P17LAB.done)return;', '          P17LAB.pulse(now);if(P17LAB.done||!P17LAB.live)return;')

rep('else { DIAG._mirrorSkipRun = 0; renderRealMirrors(false); }','else { DIAG._mirrorSkipRun = 0; renderRealMirrors(false); }\n          P17LAB.mirrored();')
rep('loadThree(0);',src('cruise.js').replace('GAME_HASH_HERE',gamehash))
rep('  <script>',src('cruise.ui')+'\n  <script>')
rep('存档C19独立','巡航无存档')
assert not re.search(r'localStorage\.|\bfetch\(|XMLHttpRequest|sendBeacon\(',s)
panel=P('灯雨V51C19_双轮巡航_P04.html')
panel.write_bytes(s.encode())
print(panel,sha(panel.read_bytes()))
