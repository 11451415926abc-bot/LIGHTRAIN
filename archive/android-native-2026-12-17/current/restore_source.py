"""Reassemble and verify the current LIGHTRAIN source ZIP (Python 3)."""
from pathlib import Path
import hashlib
import sys
import zipfile

root = Path(__file__).resolve().parent
name = 'LIGHTRAIN-native-35047c16-source.zip'
destination = root / name
parts = [root / 'parts' / f'{name}.part-{i:03d}' for i in range(11)]
wanted = 'aa0ee198ca3fb512f266bfb2f20744ce3829d248e1840c01510df848bb4d7542'

if destination.exists():
    sys.exit(f'Refusing to overwrite {destination.name}; move it aside first.')
if missing := [p.name for p in parts if not p.is_file()]:
    sys.exit('Missing source parts: ' + ', '.join(missing))
staging = destination.with_suffix('.zip.tmp')
checksum = hashlib.sha256()
try:
    with staging.open('xb') as out:
        for part in parts:
            data = part.read_bytes()
            checksum.update(data)
            out.write(data)
    if checksum.hexdigest() != wanted:
        sys.exit('SHA-256 mismatch; check the downloaded parts.')
    with zipfile.ZipFile(staging) as archive:
        if 'project/project.godot' not in archive.namelist() or archive.testzip():
            sys.exit('Unexpected or corrupt project ZIP.')
    staging.rename(destination)
finally:
    if staging.exists():
        staging.unlink()
print(f'Verified and restored {destination.name}. Extract it and open project/project.godot.')
