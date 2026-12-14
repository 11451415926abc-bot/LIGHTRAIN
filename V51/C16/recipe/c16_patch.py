from pathlib import Path
import hashlib,json
base = Path('LIGHTRAIN_V51_C15/C15')
work = Path('LIGHTRAIN_V51_C16/C16')
work.mkdir(parents=True, exist_ok=True)
manifest = json.loads((base / 'manifest.json').read_text())
parts = {p['id']: (base / p['path']).read_text() for p in manifest['parts']}
baseline = (base / manifest['original']).read_bytes()
assert hashlib.md5(baseline).hexdigest() == '503ddcfce85a58c2e325bb5a4b516abe'
assert ''.join(parts.values()).encode() == baseline

def sub(a,b):
    keys = [k for k,v in parts.items() if a in v]
    assert len(keys)==1 and parts[keys[0]].count(a)==1,(a,keys)
    k = keys[0]
    parts[k]=parts[k].replace(a,b)
sub('opt67b_clean_v51_c15 · C15 画面修订试跑（基线 C14）','opt67b_clean_v51_c16 · C16 隧道照明试跑（基线 C15）')
sub("const APP_VERSION = 'opt67b_clean_v51_c15';","const APP_VERSION = 'opt67b_clean_v51_c16';")
sub('灯雨 LIGHTRAIN | WATER STUDIO</title>', '灯雨 LIGHTRAIN · V51 C16 隧道照明试跑 | WATER STUDIO</title>')
sub('    const tunRefl = T.vec3(0.0, 0.0, 0.0).toVar();','''    const tunFill = T.vec3(0.0).toVar();
    const tunRefl = T.vec3(0.0, 0.0, 0.0).toVar();''')
sub('      const tunRail = T.exp(lrSq(T.abs(rx).sub(3.8).mul(0.68)).negate());','''      const tunRail = T.exp(lrSq(T.abs(rx).sub(3.8).mul(0.68)).negate());
      const roadWeight = T.float(1.12).sub(T.smoothstep(0, 8, T.abs(rx)).mul(0.48));
      const inside = T.smoothstep(0, 5.5, ahead.sub(n.uTunStartRel)).mul(T.smoothstep(0, 5.5, n.uTunEndRel.sub(ahead)));
      tunFill.assign(P.diffuseFinal.mul(lrTunnelFieldInit().tint).mul(lrTunnelSample().b).mul(roadWeight).mul(inside));''')
sub('.add(farLampDiff).add(headRefl).add(rippleGlow.mul(farFade));','.add(farLampDiff).add(tunFill).add(headRefl).add(rippleGlow.mul(farFade));')
for var,chan,key in [('innerWallMat','r','wall'),('barrierMat','a','barrier'),('vaultMat','g','arch')]:
    prefix='const '+var+' = '
    token=prefix+'new THREE.MeshStandardMaterial('
    value=next(s for s in parts.values() if token in s)
    a=value.index(token);b=value.index('});',a)+2
    sub(value[a:b],prefix+'lrTunnelDiffuse('+value[a+len(prefix):b]+", '"+chan+"', '"+key+"')")
sub('  const tunBaseWorldZ = Math.floor((STATE.carZ - 16) / 24) * 24;', '''  const tunBaseWorldZ = Math.floor((STATE.carZ - 16) / LR_TUN_STRIDE) * LR_TUN_STRIDE;
  if (lrTunnelField) lrTunnelField.real.fill(0);''')
sub('const fwz = tunBaseWorldZ + tunFixtureIdx * 24;', 'const fwz = tunBaseWorldZ + tunFixtureIdx * LR_TUN_STRIDE;')
sub('if (fRelZ < 16 && fRelZ > -80) {','if (fRelZ < 16 && fRelZ > -LR_TUN_AHEAD) {')
sub('(fRelZ + 80) / 18','(fRelZ + LR_TUN_AHEAD) / (lrTunnelField ? 34 : 18)')
sub('            realLampLights[i].distance = 34;', '''            if (lrTunnelField) lrTunnelField.real[tunFixtureIdx-1] = smoothFade;
            realLampLights[i].distance = LR_TUN_RADIUS;''')
sub('  // 沿街 16 原型真实体型多档位建筑队列调度与视距/隧桥裁剪（零 GC）','''  lrTunnelFieldUpdate(tunBaseWorldZ);
  // 沿街 16 原型真实体型多档位建筑队列调度与视距/隧桥裁剪（零 GC）''')
call='  lrTunnelFieldUpdate(tunBaseWorldZ);\n'
assert parts['MOD_12_07'].startswith(call)
parts['MOD_12_06']+=call
parts['MOD_12_07']=parts['MOD_12_07'][len(call):]
ordered = list(manifest['parts'])
uniforms = next(i for i,p in enumerate(ordered) if p['id'] == 'MOD_06_02a')
new_id = 'MOD_06_02b'
title = '隧道远段补光与实时灯交接'
ordered.insert(uniforms+1, dict(id=new_id, title=title,
    path=str(Path(ordered[uniforms]['path']).with_name(new_id+'_'+title+'.txt'))))
parts[new_id] = '\n'+Path('c16_tunnel.js').read_text()+'\n'
changed = []
for record in ordered:
    id = record['id']
    value = parts[id].encode('utf-8')
    target = work / record['path']
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(value)
    if id == new_id or value != (base / record['path']).read_bytes():
        changed.append(id)
    assert value.endswith(b'\n')
lines = offset = 0
chunks = []
for record in ordered:
    value = parts[record['id']].encode()
    start = lines + 1
    lines += value.count(b'\n')
    record.update(start=start, end=lines, offset=offset, size=len(value), sha256=hashlib.sha256(value).hexdigest())
    offset += len(value)
    chunks.append(value)
filename = 'V51C16_灯雨LIGHTRAIN_隧道照明试跑版.html'
html = Path(filename)
html.write_bytes(b''.join(chunks))
original = work / 'original' / filename
original.parent.mkdir(exist_ok=True)
original.write_bytes(html.read_bytes())
meta = {
    **manifest, 'version':'C16', 'title':'V51C16 · 隧道照明试跑版',
    'app_version':'opt67b_clean_v51_c16', 'original':f'original/{filename}', 'base_version':'C15',
    'base_md5': hashlib.md5(baseline).hexdigest(), 'bytes': html.stat().st_size,
    'sha256': hashlib.sha256(html.read_bytes()).hexdigest(), 'md5': hashlib.md5(html.read_bytes()).hexdigest(),
    'lines': lines, 'editor_lines':lines+1, 'parts': ordered, 'changed_parts': changed,
}
(work / 'manifest.json').write_text(json.dumps(meta, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print(html, meta['lines'], meta['md5'], changed)

