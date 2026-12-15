"""还原本次归档的源码树。完整克隆无需此步骤。输出到一个新目录，不覆盖已有文件。"""
import argparse
import base64
import hashlib
import io
import lzma
import tarfile
from pathlib import Path, PurePosixPath

SOURCE_TREE = 'edc5d342d9ff19c15a07be2c0ec40bd2c9de7ce8'
XZ_SHA256 = 'd90a94b628e53d221ebfc22553650dbdd7f7fbd7d4f220ed3eedb4d9bc6df871'
BLOCKS = [
    ('V51-01.b64', 'dd1a43d11895e0505efe526ffd0488c68d974612b28adb4bc562334594bd8385'),
    ('V51-02.b64', '0c4afb7aeff7735308b4dfd8985f3d6147af8a35dfc28d1386dfddd62d55b982'),
    ('V51-03.b64', '0c33d1f1331e076eba4ffa64dfce8f0d3b7c453c904f774dd1c9a783c426d29f'),
    ('V51-04.b64', 'b0feb33a8d813efe1ab25ba8b60f5bad1e43bbe171b7b7a31690ef5b9cca65c9'),
    ('V51-05.b64', 'e37c446ef218cd9a90a7d00fe85305b8f2f22fb25a7e493aa12334fa4d9880d5'),
]


def require(condition, detail):
    if not condition:
        raise ValueError(detail)


def unpack(out):
    source = Path(__file__).resolve().parent
    chunks = []
    for filename, digest in BLOCKS:
        text = b''.join((source / filename).read_bytes().split())
        require(hashlib.sha256(text).hexdigest() == digest, filename)
        chunks.append(base64.b64decode(text, validate=True))
    data = b''.join(chunks)
    require(hashlib.sha256(data).hexdigest() == XZ_SHA256, 'Archive SHA-256 mismatch')
    raw = lzma.decompress(data)
    with tarfile.open(mode='r:', fileobj=io.BytesIO(raw)) as archive:
        entries = archive.getmembers()
        require(len(entries) == 2119 and len(set(m.name for m in entries)) == len(entries), 'File count mismatch')
        for m in entries:
            p = PurePosixPath(m.name)
            require(m.isfile() and not p.is_absolute() and '..' not in p.parts and
                    chr(92) not in m.name and ':' not in m.name and '.git' not in p.parts, m.name)
        out.mkdir(parents=True, exist_ok=False)
        for m in entries:
            f = out / m.name
            f.parent.mkdir(parents=True, exist_ok=True)
            with f.open('xb') as target:
                target.write(archive.extractfile(m).read())
    print('OK', len(entries), 'files', out, SOURCE_TREE)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', nargs='?', type=Path, default=Path('LIGHTRAIN-V51-source'))
    unpack(parser.parse_args().folder)
