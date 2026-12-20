from pathlib import Path
from hashlib import sha256
import subprocess
for suffix,digest in [('', '27d9ad09a76937fcde0d2e823d8fc8acb46e84162deb753dbb78d095d29378ba'),('_DEV','4038d858dc4cbdde8d7fbd548bca0796fb8aaacc4e9b1933875c239518e3f56d')]:
 base=Path('source/LIGHTRAIN_VAULT1_R6'+suffix+'.html')
 assert sha256(base.read_bytes()).hexdigest()==digest
 s=''.join(line if 'application/octet-stream' in line and '<script' in line else line.replace('R6','R7') for line in base.read_text().splitlines(True))
 def rep(a,b):
  global s
  assert s.count(a)==1,a
  s=s.replace(a,b)
 rep("const bgKey = (isSport ? '1' : '0') + '_' + ambMode;", """const night = STATE.nightPanelOn;
  const bgKey = (night ? 'night_' : '') + (isSport ? '1' : '0') + '_' + ambMode;""")
 rep('    bgCtx.restore();\n  }\n  g.drawImage(clusterBgCanvas',"""    if (night) {
      // 夜航只压暗缓存底图，转向、制动与驻车提示仍使用原有亮度。
      bgCtx.fillStyle = 'rgba(0,3,9,0.72)';
      bgCtx.fillRect(0, 0, 1024, 384);
      const rail = bgCtx.createLinearGradient(118,0,906,0);
      rail.addColorStop(0, 'transparent');
      rail.addColorStop(0.5, `rgba(${accentRgba},0.52)`);
      rail.addColorStop(1, 'transparent');
      bgCtx.fillStyle = rail;
      bgCtx.fillRect(118, 263, 788, 2);
    }
    bgCtx.restore();
  }
  g.drawImage(clusterBgCanvas""")
 a=s.index('  const steerShift = STATE.steerInput * 28;',s.index('function updateClusterTexture'))
 b=s.index('  if (STATE.handbrakeOn || (INPUT.brake',a)
 old=s[a:b]
 gear="  const gearStr = STATE.speed < 1.2 ? 'N' : String(STATE.currentGear);\n"
 assert gear in old
 rep(old,gear+"""  if (night) {
    g.fillStyle = '#e1ebf5';
    g.font = 'bold 160px monospace';
    g.fillText(String(Math.round(STATE.speed)), 512, 161);
    g.fillStyle = accentHex;
    g.font = 'bold 25px monospace';
    g.fillText('KM / H', 512, 234);
    rRectPath(g, 715, 122, 78, 78, 20);
    g.fillStyle = `rgba(${accentRgba},0.11)`; g.fill();
    g.strokeStyle = `rgba(${accentRgba},0.5)`; g.lineWidth = 2; g.stroke();
    g.font = 'bold 53px monospace';
    g.fillStyle = accentHex;
    g.fillText(gearStr, 754, 163);
  } else {
"""+''.join('  '+l for l in old.replace(gear,'').splitlines(True))+'  }\n')
 rep('function tickCabinFade(now) {',"""// 使用同一个动画时钟。中途换色时从当前材质颜色继续，稳定后不再写入。
let cabinTint = null;
function aimCabinTint(hex, scale, lensHex) {
  if (!ambientWarmMat || !ambientSpillMat || !footwellGlowMat || !domeLensMat) return;
  const u = CABIN_SHADER_UNIFORMS;
  const first = !cabinTint;
  if (first) {
    cabinTint = {
      strip: ambientWarmMat.color.clone(), spill: ambientSpillMat.color.clone(),
      foot: footwellGlowMat.color.clone(), lens: domeLensMat.color.clone(),
      stripEnd: ambientWarmMat.color.clone(), spillEnd: ambientSpillMat.color.clone(),
      lensEnd: domeLensMat.color.clone()
    };
  }
  const c = cabinTint;
  const dome = STATE.domeLightOn ? 1 : 0;
  if (c.hex === hex && c.scale === scale && c.lensHex === lensHex && c.dome === dome) return;
  c.hex = hex; c.scale = scale; c.lensHex = lensHex; c.dome = dome;
  c.strip.copy(ambientWarmMat.color); c.spill.copy(ambientSpillMat.color);
  c.foot.copy(footwellGlowMat.color); c.lens.copy(domeLensMat.color);
  c.stripEnd.setHex(hex).multiplyScalar(scale);
  c.spillEnd.setHex(hex); c.lensEnd.setHex(lensHex);
  c.r = u.uAmbR.value; c.g = u.uAmbG.value; c.b = u.uAmbB.value;
  c.d = u.uDomeStr.value;
  c.elapsed = 0;
  stepCabinTint(first ? 0.36 : 0);
}
function stepCabinTint(dt) {
  const c = cabinTint;
  if (!c || c.elapsed >= 0.36) return;
  c.elapsed = Math.min(0.36, c.elapsed + dt);
  const x = c.elapsed / 0.36;
  const t = x*x*(3-2*x);
  ambientWarmMat.color.lerpColors(c.strip, c.stripEnd, t);
  ambientSpillMat.color.lerpColors(c.spill, c.spillEnd, t);
  footwellGlowMat.color.lerpColors(c.foot, c.spillEnd, t);
  domeLensMat.color.lerpColors(c.lens, c.lensEnd, t);
  const u = CABIN_SHADER_UNIFORMS;
  u.uAmbR.value = c.r*(1-t) + ((c.hex >> 16) & 255)/255*t;
  u.uAmbG.value = c.g*(1-t) + ((c.hex >> 8) & 255)/255*t;
  u.uAmbB.value = c.b*(1-t) + (c.hex & 255)/255*t;
  u.uDomeStr.value = c.d*(1-t) + c.dome*t;
}
function tickCabinFade(now) {""")
 rep('  CABIN_FADE.last = now;', '  CABIN_FADE.last = now;\n  stepCabinTint(dt);')
 a=s.index('  if (ambientWarmMat) {',s.index('function applyCabinLighting'))
 b=s.index('  CABIN_FADE.spillT',a)
 rep(s[a:b],"""  aimCabinTint(showHex, isOff ? 1 : bScale,
    STATE.domeLightOn ? 0xffe4b8 : (isOff ? 0x2a2f3a : 0x5c4f3c));
""")
 a=s.index('  if (domeLensMat) domeLensMat.color.setHex')
 rep(s[a:s.index('  if (rearWindshieldMat)',a)],'')
 a=s.index('  CABIN_SHADER_UNIFORMS.uAmbR.value = ((showHex')
 rep(s[a:s.index('  CABIN_SHADER_UNIFORMS.uAmbStr.value',a)],'')
 out=Path(str(base).replace('R6','R7'))
 out.write_text(s)
 subprocess.run(['node','build/pack.cjs',out,Path('release')/out.name],check=True)
