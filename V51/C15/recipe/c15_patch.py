from pathlib import Path
import hashlib
import json

base = Path('LIGHTRAIN_V51/C14')
work = Path('LIGHTRAIN_V51_C15/C15')
work.mkdir(parents=True, exist_ok=True)
manifest = json.loads((base / 'manifest.json').read_text())
parts = {p['id']: (base / p['path']).read_text() for p in manifest['parts']}
baseline = (base / manifest['original']).read_bytes()
assert hashlib.md5(baseline).hexdigest() == '8d61118f7b3afc657750bceb499c514b'
assert ''.join(parts.values()).encode() == baseline

def edit(part, before, after, count=1):
    chunk = parts[part]
    assert chunk.count(before) == count, (part, before, chunk.count(before))
    parts[part] = chunk.replace(before, after)

def section(part, first, last, after):
    chunk = parts[part]
    edit(part, chunk[chunk.index(first):chunk.index(last, chunk.index(first))], after)

edit('PAGE_08', 'opt67b_clean_v51_c1 · V51阶段C1核心保真与视觉修复副本（基线V51B试点）',
     'opt67b_clean_v51_c15 · C15 画面修订试跑（基线 C14）')
edit('MOD_00_01', "const APP_VERSION = 'opt67b_clean_v51_c1';", "const APP_VERSION = 'opt67b_clean_v51_c15';")
edit('MOD_04_02', '/* 四档真实雨天物理预设 */', '''// C15：按实机反馈保留远景空气感，薄化镜头附近的双层雨帘。
const RAIN_CURTAIN_GAIN = 0.12;
const RAIN_CURTAIN_MIN_ALPHA = 0.001;
/* 四档真实雨天物理预设 */''')
edit('MOD_04_02', 'fogDensity: 0.0064,', 'fogDensity: 0.00495,')
edit('MOD_04_02', 'fogDensity: 0.0090,', 'fogDensity: 0.00550,')

edit('MOD_06_01',
     'let rainPoints, rainPositions, rainSpeeds, prevActiveRainDrops = 0, wasDeepInTunnel = false;',
     '''let rainPoints, rainPositions, rainSpeeds, rainRespawnDelay;
let prevActiveRainDrops = 0, wasDeepInTunnel = false, exitRainShare = 0;
const RAIN_EXIT_RANGE = 260;
const RAIN_EXIT_HANDOFF = 44;
let exitRainSpan = 1;''')
edit('MOD_06_02', '  uTunExitExt:  { value: 0.0 },',
     '  uTunExitExt:  { value: 0.0 },\n  uExitBlend:   { value: 0.0 },\n  uExitOpacity: { value: 0.0 },')
edit('MOD_06_03', '  if (!U.uSkyCol.value) U.uSkyCol.value = new THREE.Vector3(0.024, 0.043, 0.082); // 原表初值 null 守卫（构建期一次）\n','')
edit('MOD_06_03', "T.uniform(U.uSkyCol.value, 'vec3')", "T.uniform(new THREE.Vector3(), 'vec3')")
edit('MOD_06_03', 'T.Discard(n.uCurtainAlpha.lessThan(0.004));', 'T.Discard(n.uCurtainAlpha.lessThan(RAIN_CURTAIN_MIN_ALPHA));')
edit('MOD_06_03', 'T.Discard(alpha.lessThan(0.004));', 'T.Discard(alpha.lessThan(RAIN_CURTAIN_MIN_ALPHA));')
section('MOD_06_03', '  // 缺陷修复', '  n.uLampCol.value.copy', '''  // 旧表用 Color。节点单独持有 Vector3，按通道复制给读取 x/y/z 的缓冲。
  const color = U.uSkyCol.value;
  n.uSkyCol.value.set(color.r, color.g, color.b);
''')
for title in ['uSkyCol', 'uFogCol', 'uHorizonCol']:
    edit('MOD_06_04', "T.uniform(U."+title+".value, 'vec3')", "T.uniform(new THREE.Vector3(), 'vec3')")
section('MOD_06_04', '  // 三色源', '\n}', '''  // 色彩源保持 Color，节点值保持 Vector3。每帧同步复用构建期的三个向量。
  const sky = U.uSkyCol.value, fog = U.uFogCol.value, horizon = U.uHorizonCol.value;
  n.uSkyCol.value.set(sky.r, sky.g, sky.b);
  n.uFogCol.value.set(fog.r, fog.g, fog.b);
  n.uHorizonCol.value.set(horizon.r, horizon.g, horizon.b);''')
edit('MOD_06_04', '  // 原表三色初值 null 守卫（构建期一次；init3D@15229–15231 已赋 THREE.Color，此处兜底）','  // 源表在 init3D 中初始化，保留旧 GLSL 路径需要的 Color 类型。')
edit('MOD_11_03', '  // V51C1 批3a#16：天穹 TSL 节点材质恢复（云层/闪电/地平线渐变全语义）；死分支 ShaderMaterial 保留可回退。',
     '  // 天穹云层、闪电和地平线渐变用节点材质。原 GLSL 配方保留于经典路径。')

# 保留扰动方向和幅度，避免对零向量做 normalize。三个表面均与各自的经典公式对齐。
for part, count in [('MOD_06_07',1),('MOD_06_09',2)]:
    edit(part, 'const ripViewN = T.transformDirection(ripWorldN, T.cameraViewMatrix)',
         'const ripViewN = T.cameraViewMatrix.mul(T.vec4(ripWorldN, 0.0)).xyz', count)
edit('MOD_06_07', '    const ripWorldN = T.vec3(P.ripGrad.x.mul(0.52), 0.0, P.ripGrad.y.mul(0.52));',
     '''    // 涟漪是有幅度的扰动。方向变换会提前归一化，干燥处的零向量也可能产生 NaN。
    const ripWorldN = T.vec3(P.ripGrad.x.mul(0.52), 0.0, P.ripGrad.y.mul(0.52));''')

# 玻璃和混凝土分别复用各自的材质。两套都走既有隧道预热流程。
edit('MOD_10_11', '  const stripMat = new THREE.MeshBasicMaterial({ color: 0xf2f7ff });','''  const glassVaultMat = PILOT_NODE ? lrToNodeMaterial(vaultMat, 'lightrain_glass_vault_c15') : vaultMat.clone();
  if (PILOT_NODE) {
    const T = window.TSL;
    class GlassVaultLightingModel extends THREE.PhysicalLightingModel {
      finish(builder) {
        const { reflectedLight, outgoingLight } = builder.context;
        // 只压缩玻璃天幕上的直接镜面反光，保留灯带和对其他材质的照明。
        const peak = reflectedLight.directSpecular;
        peak.assign(peak.div(T.vec3(1.0).add(peak.mul(24.0))));
        outgoingLight.assign(reflectedLight.directDiffuse.add(reflectedLight.indirectDiffuse)
          .add(peak).add(reflectedLight.indirectSpecular));
        super.finish(builder);
      }
    }
    glassVaultMat.setupLightingModel = () => new GlassVaultLightingModel();
  }
  const stripMat = new THREE.MeshBasicMaterial({ color: 0xf2f7ff });''')
edit('MOD_10_11', '    innerWallMat, vaultMat, stripMat, stripGlowMat,',
     '    innerWallMat, vaultMat, concreteVaultMat: vaultMat, glassVaultMat, stripMat, stripGlowMat,')
edit('MOD_10_12', '  if (st.skyDome) {\n    T.skyDomeTex', '''  T.vaultMat = st.skyDome ? T.glassVaultMat : T.concreteVaultMat;
  T.vault.material = T.vaultMat;
  if (st.skyDome) {
    T.skyDomeTex''')
edit('MOD_10_12', '  T.vaultMat.needsUpdate = true;\n','')

# 室外雨丝复用 C14 的落速与着色参数。经典 GLSL 保留。
part = 'MOD_11_10'
section(part, '  // 物理光学羽化', '  const rainParams', '''  // 实例化雨丝：每滴共享四顶点和两个三角形，只更新粒子位置属性。
  const rainGeo = new THREE.InstancedBufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
    -0.5, 0.0, 0.0,
     0.5, 0.0, 0.0,
    -0.5, 1.0, 0.0,
     0.5, 1.0, 0.0
  ]), 3));
  rainGeo.setIndex([0, 1, 2, 2, 1, 3]);
  rainPositions = new Float32Array(RAIN_COUNT * 3);
  rainSpeeds = new Float32Array(RAIN_COUNT);
  rainRespawnDelay = new Float32Array(RAIN_COUNT);
''')
section(part, '  const dropPosAttr', ' : new THREE.ShaderMaterial({', '''  const dropPosAttr = new THREE.InstancedBufferAttribute(rainPositions, 3);
  dropPosAttr.setUsage(THREE.DynamicDrawUsage);
  rainGeo.setAttribute('aDropPos', dropPosAttr);
  rainGeo.setAttribute('aDropParam', new THREE.InstancedBufferAttribute(rainParams, 4));
  prevActiveRainDrops = Math.floor(RAIN_COUNT * ENV.dropCountFrac);
  rainGeo.instanceCount = prevActiveRainDrops;
  const rainMat = PILOT_NODE ? createRainStreakMaterial()''')
edit(part, '  rainPoints = PILOT_NODE ? new THREE.Points(rainGeo, rainMat) : new THREE.Mesh(rainGeo, rainMat); // V51B试点降级：条纹→点（登记）',
     '  rainPoints = new THREE.Mesh(rainGeo, rainMat);')
section('MOD_11_12', 'function resetRainDrop', 'function resizeAll', Path('rain_spawn.js').read_text())
edit('MOD_11_12',
     '      z = Math.min(endZ - carZ > 0 ? carZ - endZ - 2.1 : -2.1, -1.5) - VRAND() * (isNear ? 42 : 72);',
     '      z = Math.min(carZ - endZ, 0) - 2.1 - VRAND() * (isNear ? 42 : 72) * exitRainSpan;')

part = 'MOD_12_13'
edit(part, '  let tunExitLookAhead = 0;', '  let exitRainNearLimit = -22.5;\n  let exitRainFarLimit = -54.0;')
edit(part, '  let tunInCurtFade = 1.0;', '''  let tunInCurtFade = 1.0;
  exitRainShare = 0;
  exitRainSpan = 1;
  const rainParams = RAIN_SHADER_UNIFORMS;
  rainParams.uExitBlend.value = 0;
  rainParams.uExitOpacity.value = 0;''')
edit(part, '    const rOut = -(tunnelObj.zone.endZ - STATE.carZ);', '''    const rOut = STATE.carZ - tunnelObj.zone.endZ;
    const toExit = -rOut;
    if (rIn >= 0 && toExit <= RAIN_EXIT_RANGE && toExit >= -RAIN_EXIT_HANDOFF) {
      const takeover = rainSmoothstep(-RAIN_EXIT_HANDOFF, 2, toExit);
      const approach = 1 - rainSmoothstep(2, 215, toExit);
      const prefill = 1 - rainSmoothstep(224, RAIN_EXIT_RANGE, toExit);
      exitRainShare = prefill * (0.17 + approach * 0.58) * takeover;
      rainParams.uExitBlend.value = (1 - rainSmoothstep(208, RAIN_EXIT_RANGE, toExit)) * takeover;
      rainParams.uExitOpacity.value = 0.35 + approach * 0.48;
      // 已驶出时把出生范围和存活范围收回到常规近远雨区。
      exitRainSpan = 1 - rainSmoothstep(0, RAIN_EXIT_HANDOFF, rOut) * 0.57;
      exitRainNearLimit = Math.min(-22.5, Math.min(rOut, 0) - 46 * exitRainSpan);
      exitRainFarLimit = Math.min(-54, Math.min(rOut, 0) - 76 * exitRainSpan);
    }''')
edit(part, 'rOut <= -228 && rIn >= 72', 'toExit > RAIN_EXIT_RANGE && rIn >= 72')
edit(part, '        tunExitLookAhead = rOut - 76;\n','')
edit(part, '    const zMinNear = tunExitLookAhead < -22.5 ? tunExitLookAhead : -22.5;', '    const zMinNear = exitRainNearLimit;')
edit(part, '    const zMinFar  = tunExitLookAhead < -54.0 ? tunExitLookAhead : -54.0;', '    const zMinFar = exitRainFarLimit;')
edit(part, '    if (PILOT_NODE) rainPoints.geometry.setDrawRange(0, 0); else rainPoints.geometry.instanceCount = 0; // V51B试点降级',
     '    rainPoints.geometry.instanceCount = 0;')
edit(part, '      const isNear = (i % 20) < 11;\n      const rx', '''      if (rainRespawnDelay[i] > 0) {
        rainRespawnDelay[i] -= dt;
        if (rainRespawnDelay[i] <= 0) resetRainDrop(i, true);
        continue;
      }
      const isNear = (i % 20) < 11;
      const rx''')
edit(part, '''    // V51B试点降级：Points取position属性；r187 updateRange已删→clearUpdateRanges+addUpdateRange
    const dropPosAttr = PILOT_NODE ? rainPoints.geometry.attributes.position : rainPoints.geometry.attributes.aDropPos;''',
     '    const dropPosAttr = rainPoints.geometry.attributes.aDropPos;')
edit(part, '    if (PILOT_NODE) rainPoints.geometry.setDrawRange(0, activeRainDrops); else rainPoints.geometry.instanceCount = activeRainDrops;',
     '    rainPoints.geometry.instanceCount = activeRainDrops;')

edit('MOD_12_15', '    const effCurtain = ENV.curtainAlpha * (deepInTunnel ? 0.0 : (tunExitCurtFade * tunInCurtFade));',
     '    const effCurtain = ENV.curtainAlpha * RAIN_CURTAIN_GAIN * (deepInTunnel ? 0.0 : tunExitCurtFade * tunInCurtFade);')
edit('MOD_12_15', 'effCurtain > 0.004', 'effCurtain > RAIN_CURTAIN_MIN_ALPHA')
edit('MOD_12_15', '      syncCurtainTSLUniforms(); // V51C1#19：TSL 节点 uniform 与原表双写同步（零GC；替代 V51B 降级 opacity 平板行）\n','')
edit('MOD_12_15', '      CURTAIN_SHADER_UNIFORMS.uTunEndRel.value    = tunnelObj ? (tunnelObj.zone.endZ - STATE.carZ) : -99999.0;',
     '''      CURTAIN_SHADER_UNIFORMS.uTunEndRel.value    = tunnelObj ? (tunnelObj.zone.endZ - STATE.carZ) : -99999.0;
      syncCurtainTSLUniforms(); // 边界与天气写完再同步，避免显示上一帧的数据。''')
edit('MOD_13_06', '''          rainCurtainMesh.visible = wp0.curtainAlpha > 0.004;
          CURTAIN_SHADER_UNIFORMS.uCurtainAlpha.value = wp0.curtainAlpha;''',
     '''          const curtainAlpha = wp0.curtainAlpha * RAIN_CURTAIN_GAIN;
          rainCurtainMesh.visible = curtainAlpha > RAIN_CURTAIN_MIN_ALPHA;
          CURTAIN_SHADER_UNIFORMS.uCurtainAlpha.value = curtainAlpha;''')

# 新增的独立着色器放在统一参数区后，保持 C14 各分区编号，便于逐个比对。
ordered = list(manifest['parts'])
uniforms = next(i for i,p in enumerate(ordered) if p['id'] == 'MOD_06_02')
new_id = 'MOD_06_02a'
title = '雨丝TSL与隧道出口渐现'
ordered.insert(uniforms+1, dict(id=new_id, title=title,
    path=str(Path(ordered[uniforms]['path']).with_name(new_id+'_'+title+'.txt'))))
parts[new_id] = '\n'+Path('rain_streak.js').read_text()+'\n'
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
filename = 'V51C15_灯雨LIGHTRAIN_画面修订试跑版.html'
html = Path(filename)
html.write_bytes(b''.join(chunks))
original = work / 'original' / filename
original.parent.mkdir(exist_ok=True)
original.write_bytes(html.read_bytes())
meta = {
    **manifest, 'version':'C15', 'title':'V51C15 · 画面修订试跑版',
    'app_version':'opt67b_clean_v51_c15', 'original':f'original/{filename}', 'base_version':'C14',
    'base_md5': hashlib.md5(baseline).hexdigest(), 'bytes': html.stat().st_size,
    'sha256': hashlib.sha256(html.read_bytes()).hexdigest(), 'md5': hashlib.md5(html.read_bytes()).hexdigest(),
    'lines': lines, 'editor_lines':lines+1, 'parts': ordered, 'changed_parts': changed,
}
(work / 'manifest.json').write_text(json.dumps(meta, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print(html, meta['lines'], meta['md5'], changed)

