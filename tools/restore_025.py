#!/usr/bin/env python3
"""Restore the audited project only. Always create and write a new directory."""
import argparse, hashlib, io, json, stat, zipfile
from pathlib import Path, PurePosixPath

ROOT=Path(__file__).resolve().parents[1]
def sha(data): return hashlib.sha256(data).hexdigest()
def need(expr,what):
    if not expr: raise SystemExit("FAIL: "+what)
def local_path(name):
    p=PurePosixPath(name)
    need(not p.is_absolute() and len(p.parts)>1 and ".." not in p.parts and "\\" not in name and name==p.as_posix(),name)
    return p
def trusted(data,row):
    need(len(data)==row["bytes"] and sha(data)==row["sha256"],"bytes/hash: "+row["path"])
    return data

ap=argparse.ArgumentParser()
ap.add_argument("destination",type=Path,help="must not exist; includes project/ directory")
args=ap.parse_args()
manifest=json.loads((ROOT/"baseline/manifest.json").read_bytes())
parts=[]
for row in manifest["parts"]:
    name=local_path(row["path"])
    need(name.parts[:2]==("baseline","parts"),str(name))
    parts.append(trusted((ROOT/name).read_bytes(),row))
raw=b"".join(parts)
need(len(raw)==manifest["projectArchiveBytes"] and sha(raw)==manifest["projectArchiveSha256"],"joined ZIP")
rows={row["path"]:row for row in manifest["files"]}
need(len(rows)==len(manifest["files"])==231,"expected 231 unique members")
materialized={}
with zipfile.ZipFile(io.BytesIO(raw)) as z:
    need(z.testzip() is None,"ZIP CRC")
    names=z.namelist()
    need(len(names)==len(set(names))==231 and set(names)==set(rows),"unexpected or duplicate members")
    for m in z.infolist():
        p=local_path(m.filename)
        need(p.parts[0]=="project" and not m.is_dir() and not stat.S_ISLNK(m.external_attr>>16),"not a normal project file: "+m.filename)
        materialized[p]=trusted(z.read(m),rows[m.filename])
dest=args.destination
need(not dest.exists() and not dest.is_symlink(),"destination exists; refuse overwrite")
dest.mkdir(parents=False)
for p,data in materialized.items():
    out=dest/p
    out.parent.mkdir(parents=True,exist_ok=True)
    with out.open("xb") as f: f.write(data)
    need(out.read_bytes()==data,"destination readback: "+str(p))
print("OK: wrote and read back",len(materialized),"files,",sum(map(len,materialized.values())),"bytes")
print("Checked safely repacked project ZIP SHA-256",sha(raw))
print("Original separately archived ZIP SHA-256",manifest["originalLibraryArchiveSha256"])
