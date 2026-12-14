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
span('<title>','</title>','<title>灯雨 · V51 C17 | 离线性能测量')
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
rep('loadThree(0);',P('perf17.js').read_text())
d=P('runtime/node_modules/three');blocks=['<!-- '+(d/'LICENSE').read_text()+' -->',P('perf17.ui').read_text()]
for mod in ['core','tsl','webgpu']:
 b=(d/f'build/three.{mod}.js').read_bytes()
 data=base64.b64encode(gzip.compress(b,mtime=0)).decode('ascii')
 blocks.append(f'<script type="application/octet-stream" id="r187-{mod}">{data}</script>')
rep('  <script>','\n'.join(blocks)+'\n  <script>')
assert not re.search(r'localStorage\.|\bfetch\(|XMLHttpRequest|sendBeacon\(',s)
P('灯雨V51C17_天玑9500实测.html').write_text(s)
print('原版分区一致',len(manifest['parts']),len(s.encode()))
