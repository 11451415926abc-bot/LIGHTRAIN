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
 out=P('C19');out.mkdir(exist_ok=True)
 entries=[]; csv=['分区,功能,起始行,结束行,相对C18,文件']
 renames={'MOD_10_05':'社会车辆共享几何与顶灯分组','MOD_10_07':'社会车辆装配与固定灯面合并','MOD_13_04':'出车开局记录与手机选择','MOD_02_01':'手机型号与C19独立存档保护','MOD_13_08':'主画面复用与开局计时及卡顿记录'}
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
 if entries is None:entries=json.loads(P('C19/manifest.json').read_text(encoding='utf8'))
 return b''.join((P('C19')/e['path']).read_bytes() for e in entries).decode()
