#!/usr/bin/env python3
"""Recover one archived native source snapshot, without running the game."""
from argparse import ArgumentParser
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

def main():
    folder=Path(__file__).resolve().parent
    p=ArgumentParser(description=__doc__)
    p.add_argument("snapshot",nargs="?",help="snapshot id; omit to list")
    p.add_argument("destination",nargs="?",type=Path,help="new local directory")
    a=p.parse_args()
    cases=json.loads((folder/"snapshots.json").read_text(encoding="utf-8"))["snapshots"]
    if not a.snapshot:
        for x in cases:
            print(x["id"],x["title"])
        return
    case=next((x for x in cases if x["id"]==a.snapshot),None)
    if case is None or a.destination is None or a.destination.exists():
        p.error("known snapshot id and non-existing output directory required")
    with ZipFile(folder.parent/"current/LIGHTRAIN-native-35047c16-source.zip") as latest:
        project={sha256(data).hexdigest():data for n in latest.namelist() if n.startswith("project/") and (data:=latest.read(n)) is not None}
    with ZipFile(folder/"unique-objects.zip") as unique:
        for rel,digest in case["files"].items():
            safe=PurePosixPath(rel)
            if safe.is_absolute() or any(part.startswith(".") for part in safe.parts) or len(digest)!=64:
                raise ValueError("unsafe archive path or digest")
            data=project.get(digest)
            if data is None:
                data=unique.read("sha256/"+digest)
            if sha256(data).hexdigest()!=digest:
                raise ValueError("corrupted source object: "+rel)
            out=a.destination.joinpath(*safe.parts)
            out.parent.mkdir(parents=True,exist_ok=True)
            out.write_bytes(data)
    print("restored",case["id"],len(case["files"]),"files; SHA-256 verified")

if __name__ == "__main__":
    main()
