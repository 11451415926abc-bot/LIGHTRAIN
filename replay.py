"""在临时目录中重放保留的版本生成脚本，并与分区版交叉核对。"""
import argparse
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path
from build import ROOT, CATALOG, read_parts, render, unpack_engine, verify

V = ROOT / 'V51'


def run(folder, file):
    cmd = ['node'] if file.endswith('.cjs') else [sys.executable, '-B', '-X', 'utf8']
    ret = subprocess.run(cmd + [file], cwd=folder, stdout=subprocess.PIPE,
                         stderr=subprocess.STDOUT, encoding='utf-8', errors='replace')
    if ret.returncode:
        raise RuntimeError(file + '\n' + ret.stdout)


def check(folder, key):
    f = folder / CATALOG[key]['filename']
    verify(f.read_bytes() == render(key), key + ' 历史脚本输出')
    print('OK', key, f.name)


def source(key):
    return b''.join(b for _, b in read_parts(key))


def stage(tmp, name, key):
    dest = tmp / name
    shutil.copytree(V / key / 'recipe', dest, dirs_exist_ok=True)
    return dest


def main(tmp, node):
    if node and not shutil.which('node'):
        sys.exit('请安装 Node.js 后重试，或省略 --node')
    c14 = tmp / 'LIGHTRAIN_V51/C14'
    shutil.copytree(V / 'C14', c14)
    (c14 / 'original').mkdir()
    (c14 / 'original' / CATALOG['C14']['filename']).write_bytes(render('C14'))
    for key in ('C15', 'C16'):
        stage(tmp, '.', key)
        run(tmp, key.lower() + '_patch.py')
        check(tmp, key)

    c17 = tmp / CATALOG['C17']['filename']
    c17.write_bytes(render('C17'))
    (tmp / 'restored').mkdir()
    with zipfile.ZipFile(tmp / 'restored/C17.zip', 'w') as z:
        for p in (V / 'C17/parts').rglob('*.txt'):
            z.write(p, 'LIGHTRAIN_V51_C17/' + p.relative_to(V).as_posix())
        z.write(V / 'C17/manifest.json', 'LIGHTRAIN_V51_C17/C17/manifest.json')
    unpack_engine(tmp / 'vendor')
    three = tmp / 'runtime/node_modules/three'
    shutil.copytree(tmp / 'vendor', three / 'build')
    shutil.copyfile(tmp / 'vendor/LICENSE', three / 'LICENSE')
    for mode, file in [('P1', 'buildperf.py'), ('P02', 'buildcruise.py')]:
        stage(tmp, '.', 'C17/' + mode)
        run(tmp, file)
        check(tmp, 'C17/' + mode)
    (tmp / 'review17').mkdir()
    shutil.copytree(V / 'C17/prototype', tmp, dirs_exist_ok=True)
    run(tmp, 'guard17.py')
    verify((tmp / 'review17/storage-prototype.patch').read_bytes() ==
           (V / 'C17/prototype/storage-prototype.patch').read_bytes(), 'C17 试验补丁')
    if node:
        run(tmp, 'guard17.cjs')
    for n, mode in [(18, 'P03'), (19, 'P04'), (20, 'P05')]:
        key = f'C{n}'
        w = stage(tmp, 'work' + str(n), key)
        (w / 'base.html').write_bytes(source(f'C{n-1}'))
        shutil.copytree(tmp / 'vendor', w / 'vendor')
        run(w, 'build.py')
        check(w, key)
        check(w, key + '/' + mode)
        if node:
            run(w, 'test_policy.cjs')
            run(w, 'test_save.cjs')
            print('OK', key, '分辨率与存档测试')
    for folder, key, script in [('audit19', 'C19/D1', 'build.py'), ('p05_review', 'C20/M1', 'make_m1.py')]:
        sub = stage(tmp, folder, key)
        run(sub, script)
        check(sub, key)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--node', action='store_true', help='同时运行 Node.js 逻辑测试')
    opts = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix='lightrain-') as folder:
        main(Path(folder), opts.node)
