from pathlib import Path
from hashlib import sha256
import subprocess
for suffix,digest in [('', '5e56b41099ca6ffe327c3911c4a3cd104831005c6c79cef3a1f1c90a0f487213'),('_DEV','54e97fc8c968acdda15056b6eaab8f3b9d4fc8d1fe5483fd9950e854c035b341')]:
 base=Path('source/LIGHTRAIN_VAULT1_R8'+suffix+'.html')
 assert sha256(base.read_bytes()).hexdigest()==digest
 s=''.join(line if 'application/octet-stream' in line and '<script' in line else line.replace('R8','R9') for line in base.read_text().splitlines(True))
 def rep(a,b):
  global s
  assert s.count(a)==1,a
  s=s.replace(a,b)
 def span(a,b,v):
  i=s.index(a);rep(s[i:s.index(b,i)],v)
 # 会车光源与湿路反射共用灯头位置，过车之前消隐
 rep('Math.min(-0.8, c.position.z + 3.4)', 'c.position.z + 2.35')
 rep('Math.min(-0.8, nearestOncoming.position.z + 2.35)', 'nearestOncoming.position.z + 2.35')
 rep('const fadeOut = Math.min(1, Math.max(0, (1.5 - c.position.z) / 5.5));','const fadeOut = Math.min(1, Math.max(0, (-5.5 - c.position.z) / 6.5));')
 rep('错身瞬间(-4→+1.5)','错身前(-12→-5.5)')
 rep('2.15 * LIGHT_K * sm * npcNight', '1.78 * LIGHT_K * sm * npcNight')
 rep('const headEnergy = lrVehicleDualStreak(reflX, reflAhead, n.uNpcHead0, 38.0, 1.10).add(lrVehicleDualStreak(reflX, reflAhead, n.uNpcHead1, 38.0, 1.10));', """// 车头掠过前倒影长度逐渐归零，避免亮斑残留在侧窗下方。
    const approachTrail = h => lrVehicleDualStreak(reflX, reflAhead,h,38,1.10).mul(T.smoothstep(0.5,9.65,h.y));
    const headEnergy = approachTrail(n.uNpcHead0).add(approachTrail(n.uNpcHead1));""")
 rep('0.065 * npcLightFade','0.046 * npcLightFade')
 rep('const effNpcGlare = npcGlare * npcGlareScale;', '''const passFade = nearestOncoming ? Math.min(1, Math.max(0, (-nearestOncoming.position.z - 0.5) / 6)) : 0;
  const effNpcGlare = npcGlare * npcGlareScale * passFade * passFade * (3 - 2 * passFade);''')
 rep('if (gVal > npcGlare) npcGlare = gVal;\n      const dOc = Math.abs(oc.position.z + 5.5);\n      if (dOc < nearestOncomingDist) { nearestOncomingDist = dOc; nearestOncoming = oc; }','''const dOc = Math.abs(oc.position.z + 7.5);
      if (dOc < nearestOncomingDist) { nearestOncomingDist = dOc; nearestOncoming = oc; npcGlare = gVal; }''')
 # 自车近区压低额外高光。远处、标线及原灯具投射距离不变。
 rep('const hlSpec = hlWarmCol.mul(beamEnergy.mul(0.115)', '''const closeBeam = T.smoothstep(9, 32, ahead).oneMinus();
    const beamScatter = T.float(1).sub(closeBeam.mul(0.36).mul(T.float(1).sub(n.uHighBeam.mul(0.45))));
    const hlSpec = hlWarmCol.mul(beamEnergy.mul(beamScatter).mul(0.115)''')
 rep('beamEnergy.mul(1.35)', 'beamEnergy.mul(beamScatter).mul(1.35)')
 rep('const hlDiff = P.diffuseFinal.mul(hlWarmCol).mul(hlBeam.x.mul(1.48).mul(hlAdapt));','''const hlDiff = P.diffuseFinal.mul(hlWarmCol).mul(hlBeam.x.mul(1.48).mul(hlAdapt))
      .mul(T.float(1).sub(T.smoothstep(7,22,ahead).oneMinus().mul(0.095).mul(n.uHighBeam.oneMinus())));''')
 # 窄化前大灯的近处外缘。保留灯心，给转向和远光留出角度。
 rep('const spot = this.getSpotAttenuation(builder, angleCos);', '''let spot = this.getSpotAttenuation(builder, angleCos);
        if (this.light === leftHeadlight || this.light === rightHeadlight) {
          const shoulder = T.smoothstep(0.91,0.986,angleCos).oneMinus();
          spot = spot.mul(T.float(1).sub(shoulder.mul(0.30).mul(T.smoothstep(9,30,lv.length()).oneMinus())));
        }''')
 # 街灯照在雨丝上的位置使用与路面一致的可见灯位表。
 rep("  const lampColor = T.reference('value', 'vec3', U.uLampCol);","""  const lampColor = T.reference('value', 'vec3', U.uLampCol);
  const rainGrid = LR_LAMP_ALIGN && ROAD_TSL_CACHE ? ROAD_TSL_CACHE.n : null;""")
 span('      const leftCone = T.exp(square(midpoint.x.add(5.85)', '      const bridgeLight = T.cos', '''      let cityLight;
      if (rainGrid) {
        const phase = ahead.add(rainGrid.lrCityPhase).div(2 * LR_CITY_LAMP_STEP);
        const base = LR_CITY_LAMP_FIRST_Z / LR_CITY_LAMP_STEP;
        const rowL = T.mod(T.floor(phase.add(0.5)).mul(2).add(base),LR_CITY_LAMP_COUNT).toInt();
        const rowR = T.mod(T.floor(phase).mul(2).add(base+1),LR_CITY_LAMP_COUNT).toInt();
        const a = rainGrid.lrCityLamps.element(rowL), b = rainGrid.lrCityLamps.element(rowR);
        cityLight = left.pow(8).mul(T.exp(square(midpoint.x.sub(a.x).div(radius)).negate())).mul(a.z)
          .add(right.pow(8).mul(T.exp(square(midpoint.x.sub(b.x).div(radius)).negate())).mul(b.z));
      } else {
        cityLight = left.pow(8).mul(T.exp(square(midpoint.x.add(5.85).div(radius)).negate()))
          .add(right.pow(8).mul(T.exp(square(midpoint.x.sub(5.85).div(radius)).negate())));
      }
''')
 # 静态材质闭包中的动态节点显式参与 r187 刷新
 rep(" : 'lightrain_ext_envtint_pbr_tsl_c1');", " : 'lightrain_ext_envtint_pbr_tsl_c1');\n      nm.lrExteriorTintNode = cb.n.uEnvTint;")
 rep('      nm.setupLightingModel = () => isPhys\n        ? new uf.LrUmbrellaLightingModel','''      nm.lrRainLightNode = uf.n.uLampCol;
      nm.setupLightingModel = () => isPhys
        ? new uf.LrUmbrellaLightingModel''')
 # 灯排按真实里程取样：有限支撑连续权重，交接时方向与强度均连续。
 rep('let _nearShopCached = null;', '''let _nearShopCached = null;
const lrSweepR9 = {z:0, gain:0};
function lrSampleRowsR9(distance, rows, count, lead, width) {
  const center = distance + lead;
  let first = 0;
  if (rows) {
    let end = count;
    while (first < end) {
      const mid=(first+end)>>1;
      if (rows[mid] < center-width) first=mid+1; else end=mid;
    }
  } else first = Math.max(0, Math.ceil((center-width-LR_BR_LAMP_FIRST)/LR_BR_LAMP_STEP));
  let sum=0, weighted=0;
  for (let i=first;i<count;i++) {
    const row = rows ? rows[i] : LR_BR_LAMP_FIRST+i*LR_BR_LAMP_STEP;
    if (row > center+width) break;
    const t = Math.max(0,1-Math.abs(row-center)/width);
    const w = t*t*(3-2*t);
    sum+=w; weighted+=(distance-row)*w;
  }
  // 灯排边缘回到中性方向，密集的洞口不累加成闪白。
  const fill=Math.max(0,0.12-sum);
  lrSweepR9.z=(weighted-lead*fill)/(sum+fill);
  lrSweepR9.gain=Math.min(1,sum);
  return lrSweepR9;
}''')
 rep('  for (let z = -halfL + 6; z <= halfL - 6 && k < 310; ) {','''  T.r9Rows = [];
  for (let z = -halfL + 6; z <= halfL - 6 && k < 310; ) {
    T.r9Rows.push(halfL-z);''')
 rep('  T.ledBarInst.count = k;', '  T.r9Rows.reverse();\n  T.ledBarInst.count = k;')
 span('    // 隧道内：严格锚定 tunnelObj.zone.startZ', '    SHARED.tmpTunCol.setHex(tunnelObj.style.lightHex);\n    const ts', '''    const rows=tunnelObj.r9Rows;
    const sample=lrSampleRowsR9(STATE.carZ-tunnelObj.zone.startZ,rows,rows?.length || 0,4,11.8);
    const tunRelZ=sample.z, tunPulse=0.33+0.59*sample.gain;
    const dy=LR_TUN_LED_Y-1.235, lenT=Math.hypot(dy,tunRelZ);
    tunDirY=dy/lenT; tunDirZ=tunRelZ/lenT;
''')
 span('    // 跨海大桥 32.5m 海鸥翼路灯','    outDirX = outDirX * (1 - bfCab);','''    const row=lrSampleRowsR9(STATE.carZ-bridgeObj.zone.startZ,null,bridgeObj.lampRows,8,22);
    brLampPulse=0.22+0.78*row.gain;
    const dy=LR_BR_LAMP_Y-1.235, lenB=Math.hypot(dy,row.z);
    const bDirY=dy/lenB, bDirZ=row.z/lenB;
''')
 rep('  let nearestLampDist = 999, nearestLamp = null, anyLampDirty = worldMoved, lampVisCnt = 0;', '''  let cityWX=0,cityWY=0,cityWZ=0,cityIntensity=0;
  let anyLampDirty = worldMoved, lampVisCnt = 0;''')
 rep('      const d = Math.abs(lamp.z + 5.5);\n      if (d < nearestLampDist) { nearestLampDist = d; nearestLamp = lamp; }','''      const d = Math.abs(lamp.z+5.5);
      if (d<21) {
        const dx=hx-STATE.carX, dy=7.96-1.235;
        const q=1-d/21, w=q*q*(3-2*q)*Math.min(1,115/(78+dx*dx));
        const inv=w/Math.sqrt(dx*dx+dy*dy+lamp.z*lamp.z);
        cityIntensity+=w;
        cityWX+=dx*inv; cityWY+=dy*inv; cityWZ+=lamp.z*inv;
      }''')
 span('  if (sfCab < 0.98 && bfCab < 0.98 && nearestLamp)', '    const ls = cityLampPulse', '''  if (sfCab < 0.98 && bfCab < 0.98) {
    cityLampPulse=Math.min(1,cityIntensity);
    const neutral=Math.max(0,0.21-cityIntensity);
    const denom=cityIntensity+neutral;
    outDirX=cityWX/denom;
    outDirY=(cityWY+neutral*0.62)/denom;
    outDirZ=(cityWZ-neutral*0.78)/denom;
    const outW = (1 - sfCab) * (1 - bfCab) * ENV.nightFactor;
''')
 # 左右橱窗分别照亮附近门肩，色彩跟随沿街实体店而非每盏路灯。
 rep("    uAmbStr: T.uniform(CU.uAmbStr.value), uDomeStr: T.uniform(CU.uDomeStr.value),","""    uAmbStr: T.uniform(CU.uAmbStr.value), uDomeStr: T.uniform(CU.uDomeStr.value),
    shopLeft:T.uniform(new THREE.Vector3()), shopRight:T.uniform(new THREE.Vector3()),""")
 rep('    const cabWoodMask = T.float(1.0).sub(cabMatteMask)', '''    const shopSide = T.mix(n.shopLeft,n.shopRight,T.smoothstep(-0.52,0.52,cabX));
    const shopFace = T.smoothstep(0.15,0.82,cabAX).mul(cabAperture)
      .mul(facingUp.mul(0.55).add(0.45)).mul(T.float(1).sub(T.smoothstep(1.13,1.44,cabY)));
    rl.indirectDiffuse.addAssign(bounce.mul(shopSide).mul(shopFace.mul(0.34)));
    const cabWoodMask = T.float(1.0).sub(cabMatteMask)''')
 rep('  SHARED.curShopTint = new THREE.Color(0xffb86c);','''  SHARED.curShopTint = new THREE.Color(0xffb86c);
  SHARED.shopL9 = new THREE.Vector3();
  SHARED.shopR9 = new THREE.Vector3();''')
 rep('    let nearShop = null, bestShopDistSq = 1e9;', '''    let nearShop = null, bestShopDistSq = 1e9;
    SHARED.shopL9.set(0,0,0); SHARED.shopR9.set(0,0,0);''')
 rep('          const dSq = dzShop * dzShop + dxShop * dxShop * 0.35;', '''          const dSq = dzShop * dzShop + dxShop * dxShop * 0.35;
          const t = 1 - Math.abs(dzShop)/maxShopZ;
          const w = t*t*(3-2*t)*Math.min(1,280/(dxShop*dxShop+72));
          const sideCol=ud.side<0 ? SHARED.shopL9 : SHARED.shopR9;
          const tint=SHARED.tmpShopColR.setHex(ud.glowHex || 0xffb86c);
          sideCol.x+=tint.r*w;sideCol.y+=tint.g*w;sideCol.z+=tint.b*w;''')
 rep('  const shMix = 0.22 * (1.0 - sfCab) * (1.0 - bfCab);', '''  if (CABIN_TSL_CACHE) {
    const n=CABIN_TSL_CACHE.n, k=1-Math.exp(-dt*12);
    const gain=ENV.nightFactor*(1-sfCab)*(1-bfCab);
    for (let i=0;i<2;i++) {
      const from=i?SHARED.shopR9:SHARED.shopL9, to=i?n.shopRight.value:n.shopLeft.value;
      const a=gain/Math.max(1,from.x,from.y,from.z);
      to.x+=(from.x*a-to.x)*k;to.y+=(from.y*a-to.y)*k;to.z+=(from.z*a-to.z)*k;
    }
  }
  const shMix = 0.09 * (1.0 - sfCab) * (1.0 - bfCab);''')
 rep('const shS = 0.14 * outW', 'const shS = 0.055 * outW')
 rep('const tgtInt = 0.08 + dawnBase + outSweep + tunSweep;', 'const tgtInt = 0.045 + dawnBase + outSweep * 0.82 + tunSweep * 0.91;')
 rep('dc.mul(n.uCarLightCol).mul(clWrap.mul(0.20)', 'bounce.mul(n.uCarLightCol).mul(clWrap.mul(0.24)')
 rep('clLeatherSheen.add(clWoodSheen).add(clMetalGlint)', 'clLeatherSheen.mul(0.52).add(clWoodSheen.mul(0.70)).add(clMetalGlint.mul(0.78))')
 out=Path(str(base).replace('R8','R9'))
 out.write_text(s)
 subprocess.run(['node','build/pack.cjs',out,Path('release')/out.name],check=True)
