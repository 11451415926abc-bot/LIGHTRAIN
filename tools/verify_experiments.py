#!/usr/bin/env python3
import hashlib, io, json, zipfile
from pathlib import Path, PurePosixPath
root=Path(__file__).resolve().parents[1]
sha=lambda b:hashlib.sha256(b).hexdigest()
for a in json.loads((root/'checkpoints/media-manifest.json').read_text()):
    out=[]
    for p in a['parts']:
        name=PurePosixPath(p['path'])
        if name.parts[:2]!=('checkpoints','media-parts') or '..' in name.parts: raise SystemExit("bad part path")
        b=(root/name).read_bytes()
        if (len(b),sha(b))!=(p['bytes'],p['sha256']): raise SystemExit("bad part: "+str(name))
        out.append(b)
    raw=b''.join(out)
    if (len(raw),sha(raw))!=(a['bytes'],a['sha256']): raise SystemExit("bad experiment: "+a['name'])
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        if z.testzip() is not None: raise SystemExit("ZIP CRC")
    print(a['name'],len(raw),sha(raw))
