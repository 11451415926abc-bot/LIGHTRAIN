from pathlib import Path as P
import hashlib,base64,gzip,re,zipfile,json
f=next(P('.').glob('V51C17*html'));z=zipfile.ZipFile(next(P('restored').glob('*.zip')))
pref='LIGHTRAIN_V51_C17/C17/'
manifest=json.loads(z.read(pref+'manifest.json'));assert b''.join(z.read(pref+i['path']) for i in manifest['parts'])==f.read_bytes()
assert hashlib.sha256(f.read_bytes()).hexdigest()=='8b8035325ecb7f0887440499a45a262442b888b8c46beb272a744aab344a73e2'
s=f.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
def span(a,b,v):
 rep(s[s.index(a):s.index(b,s.index(a))],v)
rep('<meta charset="UTF-8" />','<meta charset="UTF-8" />\n  <meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; object-src \'none\'; base-uri \'none\'">')
span('<title>','</title>','<title>灯雨 · V51 C17 | 双轮巡航 · P02')
rep("const GPU_ON = _urlParams.get('gpu') === '1';","let GPU_ON = false;")
rep('const _urlParams = new URLSearchParams(window.location.search);',"const _urlParams = new URLSearchParams('seed=20261212');")
span('const THREE_CDNS = [','function setLoadProgress(','''const THREE_CDNS=[{core:'core',tsl:'tsl',webgpu:'webgpu'}];
''')
span('  const fetchText = async (url) => {','  const toBlobUrl = (text) => {','''  const fetchText=async part=>{
    const item=document.getElementById('r187-'+part);
    const bin=atob(item.textContent);item.remove();
    const arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
    return await new Response(new Blob([arr]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  };
''')
rep('3D 引擎加载失败（请检查网络）','3D 引擎加载失败（请用新版 Chrome）')
rep('请检查网络连接后刷新重试','请使用支持本地脚本的新版 Chrome')
rep('正在载入夜班存档与光影系统','正在准备临时测试环境')
span('  load() {\n    try {\n      let raw = LEGACY_SAVE','  flushMeters() {','  load() {},\n  save() {},\n')
rep('        btn.disabled = false;','        btn.disabled = false;\n        P17LAB.ready();')
rep('        function loop(now) {','        function loop(now) {\n          P17LAB.pulse(now);if(P17LAB.done)return;')
rep('          // 温控自适应动态分辨率\n          if (STATE.started) {','          // 仅在定格对照时锁定像素比\n          if (STATE.started && !P17LAB.fixed) {')
rep('          update(dt, LEGACY_TIME ? (now / 1000) : ANIM_TIME);','''          P17LAB.before(now,elapsedMs);if(P17LAB.done)return;
          if(!P17LAB.fixed)update(dt, LEGACY_TIME ? (now / 1000) : ANIM_TIME);''')
rep('          renderGlassRainHeightmaps();\n          if (DIAG.lastFrameMs > 25','''          P17LAB.pre();
          renderGlassRainHeightmaps();
          if(P17LAB.fixed){} else if (DIAG.lastFrameMs > 25''')
rep('          renderer.render(scene, camera);\n          const curProgsLen','''          P17LAB.off();
          renderer.render(scene, camera);
          P17LAB.after();
          const curProgsLen''')
rep('function tickCabinFade(now) {','function tickCabinFade(now) {\n  if(P17LAB.done)return;')
# P02 – separate repeatable gameplay stream. Do not override global Math or Three internals.
s=s.replace('Math.random()', 'P02random()')
rep('let _seedState = SEED_VAL || 0;', '''let _seedState = SEED_VAL || 0;
let p02state = 95001213;
function P02random(){
 let t=p02state=(p02state+0x6d2b79f5)|0;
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
rep('placeTunnel(STATE.carZ + 1800 + P02random() * 800);','placeTunnel(tz.startZ+4170);')
rep('placeBridge(STATE.carZ + 2100 + P02random() * 900);','placeBridge(bz.startZ+4170);')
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
rep('      ud.laneCd = 1.4 + P02random() * 2.6;','''      if(P17LAB.live) {
        sc.position.z = cycleZ; sc.position.x = ud.laneX = ud.targetLaneX = 1.85;
        ud.speedMps=ud.curSpeed=19;ud.fromRear=false;
      }
      ud.laneCd = 1.4 + P02random() * 2.6;''')
rep('          DIAG.passActive = DIAG.open || DIAG.mini || DIAG._wantSnap;','          DIAG.passActive = true;')
rep('          P17LAB.pre();\n          renderGlassRainHeightmaps();','          P17LAB.pre();\n          renderGlassRainHeightmaps();P17LAB.glass();')
span('            DIAG.mainCalls  = renderer.info.render.drawCalls;', '            DIAG.passActive = false;', '''            // P02 already records non-overlapping deltas.
''')
rep('const curProgsLen = (renderer.info && renderer.info.programs) ? renderer.info.programs.length : 0;', 'const curProgsLen = renderer.info.memory.programs;')
s=s.replace("const progs = renderer && renderer.info && renderer.info.programs ? renderer.info.programs.length : 0;", "const progs = renderer?.info.memory.programs || 0;")
# Keep C17 shader guard's original program interface, which does not expose a WebGL program array.
rep('if (curProgsLen !== DIAG._lastProgCount) {','if (renderer.info.programs && curProgsLen !== DIAG._lastProgCount) {')
rep('正在连接 3D 渲染引擎','正在解压本地渲染引擎')
rep("function setLoadProgress(pct, msg) {","function setLoadProgress(pct, msg) {\n  P17LAB.load(pct,msg);")
rep('          P17LAB.pulse(now);if(P17LAB.done)return;', '          P17LAB.pulse(now);if(P17LAB.done||!P17LAB.live)return;')

rep('else { DIAG._mirrorSkipRun = 0; renderRealMirrors(false); }','else { DIAG._mirrorSkipRun = 0; renderRealMirrors(false); }\n          P17LAB.mirrored();')
rep('loadThree(0);',P('cruise.js').read_text())
d=P('runtime/node_modules/three');blocks=['<!-- '+(d/'LICENSE').read_text()+' -->',P('cruise.ui').read_text()]
for mod in ['core','tsl','webgpu']:
 b=(d/f'build/three.{mod}.js').read_bytes()
 data=base64.b64encode(gzip.compress(b,mtime=0)).decode('ascii')
 blocks.append(f'<script type="application/octet-stream" id="r187-{mod}">{data}</script>')
rep('  <script>','\n'.join(blocks)+'\n  <script>')
assert not re.search(r'localStorage\.|\bfetch\(|XMLHttpRequest|sendBeacon\(',s)
P('灯雨V51C17_双轮巡航性能面板_P02.html').write_text(s)
print('原版分区一致',len(manifest['parts']),len(s.encode()))
