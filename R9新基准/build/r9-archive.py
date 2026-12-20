from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile,ZIP_DEFLATED
import base64,json
d=Path('scratch/r9')
views=['pass','left','front','dark','high']
def load(key):
 return 'data:image/png;base64,'+base64.b64encode((d/(key+'.png')).read_bytes()).decode()
for v in ['R8','R9']:
 log=(d/(v+'.log')).read_text()
 assert 'errors []' in log and sha256(Path('release/LIGHTRAIN_VAULT1_'+v+'.html').read_bytes()).hexdigest() in log
page="""<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>灯雨 · 雨夜光影对照</title><style>
*{box-sizing:border-box}body{margin:auto;max-width:1120px;padding:30px 3%;background:#090e14;color:#c5cbd2;font:16px/1.65 system-ui}h1{font-size:28px;color:white;margin:4px 0}small{letter-spacing:.18em;color:#ebb878}button{font:inherit;border-radius:8px;background:#1c2734;color:#eef4ff;padding:7px 14px;border:none;cursor:pointer}button[aria-pressed=true]{background:#ebc993;color:#151515}nav,section{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}figure{margin:0;flex:1}img{display:block;width:100%;border-radius:9px}figcaption{margin:5px 0;font-size:14px;color:#d6e5ff}p{margin:10px 0}b{color:#efca8c}aside{background:#111c29;border-radius:10px;padding:14px 18px} @media(max-width:800px){section{display:block}figure+figure{margin-top:12px}}</style>
<small>LIGHTRAIN　/　VAULT 1　/　R9</small><h1>会车、前照灯与湿路</h1><nav id="views"></nav><section><figure><img id="a" alt="R8 原版"><figcaption>R8　原版</figcaption></figure><figure><img id="b" alt="R9 新版"><figcaption>R9　新版</figcaption></figure></section><aside id="note"></aside>
<p>测试在 Chromium 软件 WebGPU 中使用相同随机种子、机位与设定的对向车位置，暂停自动循环后逐帧渲染。图像为游戏画面，分辨率 536 × 246。两个会车距离按车辆中心的纵向距离计算。</p>
<p>新版本沿用原来的头灯光程、转向联动和全局曝光。近光模式下，湿路附加镜面高光在前方 9 米内降低 36%，32 米后恢复原系数。这个数值只描述这一层光照，不能直接换算成画面亮度。</p>
<script>
const labels=['会车 · 4 米','左侧 · 2.6 米','近光','关闭头灯','远光'];
const notes=['观察对向车车头前方的白色光池。R8 的补光停在前方 0.8 米，R9 的辅助点光源已经熄灭。','对向车已经很近。R8 的补光仍在前方 0.8 米，R9 的补光已经熄灭。车灯本体仍然可见。','注意车头前的路面中央及光束边缘。近处的额外反光减弱，远处标线仍保留。','关闭自车头灯后，湿路上仍然可以看到街灯和店铺的反射。','查看远处道路与车道线。远光对近处高光的抑制比近光更轻。'];
const data="""+json.dumps([[load(v+k) for k in views] for v in ('R8','R9')])+""";
const nav=document.getElementById('views');
function show(i){document.getElementById('a').src=data[0][i];document.getElementById('b').src=data[1][i];document.getElementById('note').textContent=notes[i];Array.from(nav.children).forEach((e,j)=>e.setAttribute('aria-pressed',i===j))}
labels.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>show(i);nav.append(b)});show(0)</script></html>"""
Path('LIGHTRAIN-R9.html').write_text(page)
files=['release/LIGHTRAIN_VAULT1_'+v+'.html' for v in ['R9','R9_DEV','R8']]+['LIGHTRAIN-R9.html','LIGHTRAIN-R9.md']
for kind in ['Play','DevKit']:
 if kind=='DevKit':
  files += ['source/LIGHTRAIN_VAULT1_'+v+'.html' for v in ['R8','R8_DEV','R9','R9_DEV']]+['build/'+f for f in ['r9.py','pack.cjs','vendor/acorn.js','vendor/ACORN-LICENSE.txt','r9-archive.py']]+['checks/r9-view.py','checks/r9-drive.py','checks/r9-light.cjs','checks/r9-samples.py','checks/verify_trace_v2.py']+['scratch/r9/'+f+'.log' for f in ['R8','R9','light','build','dev','verify','samples']]
 name='LIGHTRAIN_VAULT1_R9_'+kind+'.zip'
 with ZipFile(name,'w',compression=ZIP_DEFLATED) as z:
  for f in files:z.write(f)
  z.writestr('SHA256SUMS',''.join(sha256(Path(f).read_bytes()).hexdigest()+'  '+f+'\n' for f in files))
 with ZipFile(name) as z:assert z.testzip() is None
 print(name,Path(name).stat().st_size)
