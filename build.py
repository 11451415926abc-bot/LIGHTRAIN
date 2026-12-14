"""灯雨 V51 单文件构建器。原样重组仅依赖 Python 标准库。"""
import argparse
import base64
import gzip
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CATALOG = json.loads((ROOT / 'catalog.json').read_bytes())
VENDOR = ROOT / 'vendor/r187'


def verify(ok, name):
    if not ok:
        raise ValueError(f'内容或结构与归档不一致　{name}')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def module_data():
    specs = json.loads((VENDOR / 'modules.json').read_bytes())
    for module in ('core', 'tsl', 'webgpu'):
        filename = f'three.{module}.js'
        info = specs[filename]
        data = (VENDOR / (filename + '.gz.b64')).read_bytes()
        verify(digest(data) == info['encoded_sha256'], filename)
        raw = gzip.decompress(base64.b64decode(data, validate=True))
        verify(digest(raw) == info['sha256'] and len(raw) == info['size'], filename)
        yield module, data, raw


def unpack_engine(out):
    out.mkdir(parents=True, exist_ok=True)
    (out / 'LICENSE').write_bytes((VENDOR / 'LICENSE').read_bytes())
    for module, _, raw in module_data():
        (out / f'three.{module}.js').write_bytes(raw)


def read_parts(key, edited=False):
    folder = ROOT / 'V51' / key
    info = CATALOG[key]
    manifest = json.loads((folder / 'manifest.json').read_bytes())
    rows = manifest['parts'] if isinstance(manifest, dict) else manifest
    paths, ids, parts = set(), set(), []
    for row in rows:
        path = (folder / row['path']).resolve()
        verify(path.is_relative_to((folder / 'parts').resolve()), row['path'])
        verify(path not in paths and row['id'] not in ids, row['id'])
        blob = path.read_bytes()
        blob.decode('utf-8')
        if not edited:
            verify(digest(blob) == row['sha256'], row['path'])
        paths.add(path)
        ids.add(row['id'])
        parts.append((row['id'], blob))
    actual = {f.resolve() for f in (folder / 'parts').rglob('*') if f.is_file() and not f.name.startswith('.')}
    verify(paths == actual, key + ' 分区目录与清单不一致')
    if not edited:
        verify(len(rows) == info['parts'], key + ' 分区数')
        verify(digest(b''.join(p for _, p in parts)) == info['source_sha256'], key + ' 顺序')
    return parts


def render(key, edited=False):
    info = CATALOG[key]
    parts = read_parts(key, edited)
    layout = info['engine']
    if layout == 'original':
        html = b''.join(b for _, b in parts)
    else:
        license_block = b'<!-- ' + (VENDOR / 'LICENSE').read_bytes() + b' -->\n'
        engine = b''.join(b'<script type="application/octet-stream" id="r187-' + name.encode()
                          + b'">' + data + b'</script>\n' for name, data, _ in module_data())
        slot = 'LAB_UI' if any(idx == 'LAB_UI' for idx, _ in parts) else 'PAGE_08'
        output = []
        verify(layout in ('embedded', 'between'), key)
        verify(any(idx == slot for idx, _ in parts), key + ' 缺少引擎挂接点')
        for idx, blob in parts:
            if idx == slot:
                output.extend([license_block, engine, blob] if layout == 'embedded'
                              else [license_block, blob, engine])
            else:
                output.append(blob)
        html = b''.join(output)
    if not edited:
        verify(len(html) == info['bytes'] and digest(html) == info['html_sha256'], key + ' HTML')
    return html


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('key', nargs='?', default='C20', choices=['all', *CATALOG])
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--check', action='store_true', help='仅校验所有指定分区、引擎及重组后的 HTML')
    mode.add_argument('--edited', action='store_true', help='将已编辑的副本重组到 dist/edited，跳过旧版摘要')
    parser.add_argument('--unpack-engine', action='store_true', help='同时将 r187 三个模块解压到 dist/vendor')
    args = parser.parse_args()
    if args.check and args.unpack_engine:
        parser.error('--check 不写文件')
    if args.unpack_engine:
        unpack_engine(ROOT / 'dist/vendor')
    for key in (CATALOG if args.key == 'all' else [args.key]):
        data = render(key, args.edited)
        if args.check:
            print('OK', key, CATALOG[key]['parts'], digest(data))
            continue
        out = ROOT / ('dist/edited' if args.edited else 'dist') / key / CATALOG[key]['filename']
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
        print('EDIT' if args.edited else 'OK', out.relative_to(ROOT), digest(data))


if __name__ == '__main__':
    main()
