// ===== V51 C16 · 隧道静态表面补光 =====
// 四个真灯槽仍在车后 16 m 至车前 80 m 内复用。按同一世界灯位，
// 每盏灯仅补还未由真灯提供的漫反射，避免在交接处叠加整份光量。
// 一米一个采样点。RGBA 分别对应墙面、实心拱顶、车道、护栏。
// 每帧最多提交一张 512×1 的 RGBA8 纹理，索引对齐整数里程，不随车漂移。
let lrTunnelField = null;
const LR_TUN_STRIDE = 24, LR_TUN_RADIUS = 34, LR_TUN_AHEAD = 80;
const LR_TUN_GAIN = 2.5, LR_TUN_BUFFER = 512, LR_TUN_TAIL = 88;
function lrTunnelFieldInit() {
  if (lrTunnelField) return lrTunnelField;
  const T = window.TSL;
  const data = new Uint8Array(LR_TUN_BUFFER * 4);
  const tex = new THREE.DataTexture(data, LR_TUN_BUFFER, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.name = 'lr_tunnel_diffuse_c16';
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  const kernel = new Float32Array((2 * LR_TUN_RADIUS + 1) * 4);
  // 使用近处点光同一衰减律。拱顶用较宽的平均轮廓保留光池，避免中央出现尖锐白斑。
  const footprint = (r2, n, dz) => {
    const r = Math.sqrt(r2 + dz * dz);
    return 2.25 * Math.pow(Math.max(0, 1 - r / LR_TUN_RADIUS), 1.55) * n / r;
  };
  for (let j = -LR_TUN_RADIUS; j <= LR_TUN_RADIUS; j++) {
    const p = 4 * (j + LR_TUN_RADIUS);
    kernel[p]   = footprint(90.5, 8.97, j);
    kernel[p+1] = footprint(15.0, 2.08, j);
    kernel[p+2] = footprint(42.0, 5.60, j);
    kernel[p+3] = footprint(88.0, 7.95, j);
  }
  lrTunnelField = {
    tex, data, kernel, work:new Float32Array(data.length),
    offset:T.uniform(0), tint:T.uniform(new THREE.Vector3()), color:new THREE.Color(),
    real:new Float32Array(8), active:false, lastZ:NaN, start:NaN, end:NaN, style:null, prev:new Float32Array(8)
  };
  return lrTunnelField;
}
function lrTunnelSample() {
  const f = lrTunnelFieldInit(), T = window.TSL;
  const u = f.offset.sub(T.positionWorld.z).mul(1 / LR_TUN_BUFFER);
  return T.texture(f.tex, T.vec2(u, 0.5)).level(0).mul(LR_TUN_GAIN);
}
function lrTunnelDiffuse(mat, channel, name) {
  if (!PILOT_NODE) return mat;
  const T = window.TSL, f = lrTunnelFieldInit();
  const out = lrToNodeMaterial(mat, 'lr_tunnel_' + name + '_c16');
  out.emissiveNode = T.materialEmissive.add(T.materialColor.rgb.mul(1 - mat.metalness)
    .mul(f.tint).mul(lrTunnelSample()[channel]));
  return out;
}
function lrTunnelRamp(a,b,x) {
  const t = Math.max(0,Math.min(1,(x-a)/(b-a)));
  return t*t*(3-2*t);
}
function lrTunnelFieldUpdate(baseZ) {
  const f = lrTunnelField;
  if (!f) return;
  const z = STATE.carZ, zone = tunnelObj && tunnelObj.zone;
  if (!zone || zone.startZ - z > 360 || zone.endZ - z < -48) {
    if (f.active) {
      f.data.fill(0); f.tex.needsUpdate = true; f.active = false;
    }
    return;
  }
  if (f.active && z === f.lastZ && zone.startZ === f.start && zone.endZ === f.end && f.style === tunnelObj.style) {
    let same = true;
    for (let i = 0; i < f.real.length; i++) if (f.real[i] !== f.prev[i]) { same = false; break; }
    if (same) return;
  }
  f.active = true; f.lastZ = z; f.start = zone.startZ; f.end = zone.endZ; f.prev.set(f.real);
  if (f.style !== tunnelObj.style) {
    f.style = tunnelObj.style;
    const c = f.color.setHex(f.style.lightHex);
    f.tint.value.set(c.r, c.g, c.b);
  }
  const origin = Math.floor(z) - LR_TUN_TAIL;
  f.offset.value = z - origin + 0.5;
  const work = f.work, kernel = f.kernel;
  work.fill(0);
  const first = Math.ceil(Math.max(f.start + 6,z - 48) / LR_TUN_STRIDE) * LR_TUN_STRIDE;
  const last = Math.min(f.end - 6, z + 360);
  for (let w = first; w <= last; w += LR_TUN_STRIDE) {
    const d = w - z, slot = (w - baseZ) / LR_TUN_STRIDE;
    const live = slot >= 0 && slot < f.real.length ? f.real[slot] : 0;
    // 64 m 内保持完整光量，远段逐渐压低，最后一段只剩很淡的底光。
    const strength = (1 - live) * lrTunnelRamp(-48, -14, d)
      * (1 - 0.86 * lrTunnelRamp(64, 258, d)) * (1 - lrTunnelRamp(218, 360, d));
    if (strength <= 0) continue;
    let p = (w - origin - LR_TUN_RADIUS) * 4;
    for (let k = 0; k < kernel.length; k++) work[p++] += kernel[k] * strength;
  }
  for (let i = 0; i < work.length; i++) f.data[i] = Math.min(255, Math.round(work[i] * (255 / LR_TUN_GAIN)));
  f.tex.needsUpdate = true;
}
