"""Create a versioned tree of editable sources before bundling the r187 payload."""
from pathlib import Path as P
import json,difflib,hashlib
def make(source,base):
 src=base.decode().splitlines(keepends=True)
 target=source.splitlines(keepends=True)
 sections=json.loads(P('baseline.json').read_text(encoding='utf8'))
 pairs=difflib.SequenceMatcher(None, src, target, autojunk=False).get_opcodes()
 def index(pos):
  if pos==len(src):return len(target)
  for kind,a,b,c,d in pairs:
   if a<=pos<b:
    if pos==a:return c
    if kind=='equal':return c+pos-a
    raise RuntimeError(f'Edit crosses section {pos}: {kind,a,b,c,d}')
  raise ValueError(pos)
 out=P('C18');out.mkdir(exist_ok=True)
 entries=[]; csv=['分区,功能,起始行,结束行,相对C17,文件']
 renames={'MOD_00_02':'画质调度与出口效果恢复及反射试验','MOD_00_04':'Three本地解压与加载','MOD_02_01':'手机型号与试跑存档隔离保护','MOD_09_06':'三镜剔除与镜面预热及分帧渲染','MOD_13_06':'存档载入与场景入口预热','MOD_13_07':'回调采样与分辨率切换','MOD_13_08':'主画面复用与分遍计数及卡顿记录'}
 for item in sections:
  idx=item['id'];path=P(item['path']);title=item['title']
  if idx in renames:title=renames[idx];path=path.with_name(idx+'_'+title+'.txt')
  f=out/path;f.parent.mkdir(parents=True,exist_ok=True)
  a=index(item['start']-1);b=index(item['end'])
  data=''.join(target[a:b]).encode()
  assert data
  f.write_bytes(data)
  h=hashlib.sha256(data).hexdigest()
  changed=h!=item['sha256']
  entries.append(dict(id=idx,title=title,path=path.as_posix(),start=a+1,end=b,sha256=h,changed=changed))
  csv.append(f'{idx},{title},{a+1},{b},{"变更" if changed else "沿用"},{path.as_posix()}')
 assert read(entries)==source
 (out/'manifest.json').write_bytes(json.dumps(entries,ensure_ascii=False,indent=1).encode())
 (out/'分区索引.csv').write_bytes(('\n'.join(csv)+'\n').encode('utf-8-sig'))
 print('split',len(entries),[e['id'] for e in entries if e['changed']])
def read(entries=None):
 if entries is None:entries=json.loads(P('C18/manifest.json').read_text(encoding='utf8'))
 return b''.join((P('C18')/e['path']).read_bytes() for e in entries).decode()
