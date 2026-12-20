from pathlib import Path
from hashlib import sha256
import subprocess
for suffix,digest in [('', '98e4f8266b116441f4d8ddf5644f32af3b2c7d940344090c5ad495652c0beec2'),('_DEV','78145f3848a0b2968a98009308f31abe8244f4a3d2d791e75386078c8c3dd603')]:
 base=Path('source/LIGHTRAIN_VAULT1_R7'+suffix+'.html')
 assert sha256(base.read_bytes()).hexdigest()==digest
 s=''.join(line if 'application/octet-stream' in line and '<script' in line else line.replace('R7','R8') for line in base.read_text().splitlines(True))
 def rep(a,b):
  global s
  assert s.count(a)==1,a
  s=s.replace(a,b)
 rep('    const dc = T.diffuseColor.rgb;\n    rl.indirectDiffuse.addAssign(dc.mul(cabBaseSheen)', '''    const dc = T.diffuseColor.rgb;
    // R8 深色内饰的宽面散射。仅限座舱材质，保留金属与地毯的暗部。
    const nap = T.float(0.22).add(cabMatteMask.mul(0.78)).mul(T.float(1).sub(cabCarpetMask.mul(0.84)));
    const bounce = T.min(dc, T.vec3(0.075)).mul(0.72).add(nap.mul(0.044));
    const upV = T.transformDirection(T.vec3(0,1,0), T.cameraViewMatrix);
    const facingUp = T.dot(cabN, upV).clamp(0,1);
    rl.indirectDiffuse.addAssign(dc.mul(cabBaseSheen)''')
 rep('dc.mul(n.uSweepCol).mul(swWrap.mul(0.15).mul(cabReflVis))','bounce.mul(n.uSweepCol).mul(swWrap.mul(0.48).add(facingUp.mul(0.12)).mul(cabReflVis))')
 rep('swLeatherSheen.add(swWoodSheen)', 'swLeatherSheen.mul(0.40).add(swWoodSheen.mul(0.65))')
 rep('dc.mul(scrDiff).mul(scrVis.mul(1.28))','bounce.mul(scrDiff).mul(scrVis.mul(1.35))')
 a=s.index('      const aDash = T.exp(',s.index('const cabinInject'))
 b=s.index('      const srDx',a)
 rep(s[a:b],'''      // 灯槽下沿的亮带与衰减至扶手、手套箱的宽面反光
      const wash = (height) => {
        const dy = height.sub(cabY);
        return T.smoothstep(-0.052, 0.012, dy).mul(T.float(1).div(lrSq(dy.mul(10)).add(1)));
      };
      const aDash = wash(T.select(cabX.greaterThan(0), T.float(0.799), T.float(0.81)))
        .mul(T.smoothstep(0.14,0.25,cabAX)).mul(T.float(1).sub(T.smoothstep(0.035,0.19,T.abs(cabZ.add(0.54)))));
      const aDoor = wash(T.float(0.81)).mul(T.smoothstep(0.60,0.78,cabAX))
        .mul(T.float(1).sub(T.smoothstep(0.56,0.71,T.abs(cabZ.add(0.20)))));
      const aTun = T.float(1).div(lrSq(T.abs(cabX.sub(0.04)).sub(0.129).mul(13)).add(lrSq(cabY.sub(0.514).mul(10))).add(1))
        .mul(T.float(1).sub(T.smoothstep(0.29,0.46,T.abs(cabZ.add(0.10)))));
''')
 rep('aDash.add(aDoor.mul(0.92)).add(aTun.mul(0.85)).add(aRoofRing.mul(0.62))','T.max(aDash,aDoor).add(aTun.mul(0.77)).add(aRoofRing.mul(0.42))')
 rep('dc.mul(ambCol).mul(ambHit.mul(n.uAmbStr).mul(2.4))','bounce.mul(ambCol.mul(ambCol)).mul(ambHit.mul(n.uAmbStr).mul(8.5)).mul(facingUp.mul(0.42).add(0.85))')
 a=s.index('      const dDome = T.vec3',s.index('const cabinInject'))
 b=s.index('    });\n  };',a)
 rep(s[a:b],'''      // 前排双灯向下照射，后排沿用顶灯开关。最近灯源的横向距离在中线平滑过渡。
      const front = T.vec3(cabX.mul(-0.80), T.float(1.493).sub(cabY), T.float(-0.267).sub(cabZ));
      const rear = T.vec3(cabX.mul(-0.80), T.float(1.516).sub(cabY), T.float(0.90).sub(cabZ));
      const d = T.mix(front, rear, T.smoothstep(0.12,0.55,cabZ));
      const dir = T.vec3(d.x.mul(n.uCarCos).add(d.z.mul(n.uCarSin)),d.y,d.z.mul(n.uCarCos).sub(d.x.mul(n.uCarSin)));
      const viewL = T.cameraViewMatrix.mul(T.vec4(dir,0)).xyz;
      const ndl = T.dot(cabN,viewL).div(T.sqrt(T.dot(d,d).add(0.012))).clamp(0,1);
      const pool = T.float(1).div(T.min(T.dot(front,front),T.dot(rear,rear)).mul(2.8).add(1));
      const domeAtt = pool.mul(T.smoothstep(0.01,0.24,d.y)).mul(ndl.mul(0.78).add(0.22));
      rl.indirectDiffuse.addAssign(bounce.mul(T.vec3(1,0.78,0.52)).mul(domeAtt.mul(n.uDomeStr).mul(2.35)));
''')
 rep('  steeringWheelGroup.add(wheelRim);','''  // 原有环面顶点上塑出三、九点握位和拇指承托，外沿保持原半径。
  const gripPos = wheelRim.geometry.attributes.position;
  for (let i=0; i<gripPos.count; i++) {
    const x=gripPos.getX(i), y=gripPos.getY(i), z=gripPos.getZ(i);
    const radius=Math.hypot(x,y);
    const thumb=Math.exp(-Math.pow((y-0.055)/0.031,2));
    const hand=Math.exp(-Math.pow(y/0.088,2));
    const inset=(thumb*0.008+hand*0.003)*(0.1646-radius)/0.0312;
    gripPos.setXYZ(i,x*(1-inset/radius),y*(1-inset/radius),z*(1+0.16*hand));
  }
  wheelRim.geometry.computeVertexNormals();
  steeringWheelGroup.add(wheelRim);''')
 rep('    armrest.position.set(side * 0.772, 0.648, -0.12);','''    armrest.position.set(side * 0.772, 0.648, -0.12);
    // 门板肩部软包压边，斜面接住灯槽反光，沿用原门板材质与静态合批。
    const bolster = new THREE.Mesh(makeSquircleGeo(0.038,0.056,0.016,0.80,0.005),saddleLeather);
    bolster.position.set(side*0.762,0.700,-0.116);
    bolster.rotation.z = -side*0.43;
    const reveal = new THREE.Mesh(makeSquircleGeo(0.014,0.005,0.002,0.79,0.001),softTrim);
    reveal.position.set(side*0.734,0.680,-0.116);
    carRig.add(bolster,reveal);''')
 rep('roughness: P0_ON ? 0.93 : 0.96','roughness: P0_ON ? 0.99 : 0.96')
 rep('clearcoat: P0_ON ? 0.50 : 0.42, clearcoatRoughness: 0.22','clearcoat: P0_ON ? 0.21 : 0.42, clearcoatRoughness: 0.38')
 rep('clearcoat: P0_ON ? 0.48 : 0.36, clearcoatRoughness: P0_ON ? 0.10 : 0.14','clearcoat: P0_ON ? 0.26 : 0.36, clearcoatRoughness: P0_ON ? 0.24 : 0.14')
 rep('color: 0xa4acb8, roughness: 0.90','color: 0xb9bcc3, roughness: 0.98')
 rep('0.025).add(cabAperture.mul(0.095)', '0.040).add(cabAperture.mul(0.115)')
 rep('      nm.setupLightingModel = () => isPhys\n        ? new cb.LrCabinLightingModel', '''      // r187 NodeMaterialObserver 检查材质自身的节点属性，无法发现闭包里的灯光。
      // 显式保留现有节点引用，让静止的门板也更新对象级 uniform。
      nm.lrCabinLightNode = cb.n.uAmbStr;
      nm.setupLightingModel = () => isPhys
        ? new cb.LrCabinLightingModel''')
 rep('        STATE.brakeAmbPulse = 0.0;\n        applyCabinLighting();','''        STATE.brakeAmbPulse = 0.0;
        if (cabinTint) cabinTint.hex = -1;
        applyCabinLighting();''')
 rep('  syncRoadShaderUniforms(timeSec, dt);','''  syncRoadShaderUniforms(timeSec, dt);''')
 out=Path(str(base).replace('R7','R8'))
 out.write_text(s)
 subprocess.run(['node','build/pack.cjs',out,Path('release')/out.name],check=True)
