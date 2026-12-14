// V51C15：一批实例化雨丝，首尾按落速、风和车速展开。洞口的雨仍使用同一批粒子。
function createRainStreakMaterial() {
  const T = window.TSL;
  const U = RAIN_SHADER_UNIFORMS;
  const R = ROAD_SHADER_UNIFORMS;
  const scalar = entry => T.reference('value', 'float', entry);
  const carZ = scalar(U.uCarZ), carX = scalar(U.uCarX), carSpeed = scalar(U.uCarSpeedMps);
  const carCos = scalar(U.uCarCos), carSin = scalar(U.uCarSin);
  const wind = scalar(U.uWindX), dropSpeed = scalar(U.uDropSpeed);
  const headlight = scalar(U.uHeadlightOn), highBeam = scalar(U.uHighBeam), afs = scalar(U.uAfsX);
  const dawn = scalar(U.uDawn), lightning = scalar(U.uLightning), skyDark = scalar(U.uSkyDark);
  const tunnelStart = scalar(U.uTunStartRel), tunnelEnd = scalar(U.uTunEndRel);
  const exitBlend = scalar(U.uExitBlend), exitOpacity = scalar(U.uExitOpacity);
  const bridgeStart = scalar(R.uBridgeStartRel), bridgeEnd = scalar(R.uBridgeEndRel);
  const lampColor = T.reference('value', 'vec3', U.uLampCol);
  const drop = T.attribute('aDropPos', 'vec3');
  const style = T.attribute('aDropParam', 'vec4');
  const quad = T.positionGeometry.xy;
  const shapeUV = T.varying(quad, 'lrRainShapeUV');
  const light = T.varyingProperty('vec4', 'lrRainLight');
  const visibility = T.varyingProperty('float', 'lrRainVisibility');
  const square = x => x.mul(x);

  const visibleAt = T.Fn(([p]) => {
    const ahead = p.z.negate();
    const tunnel = T.smoothstep(tunnelStart.sub(1.4), tunnelStart, ahead)
      .mul(T.smoothstep(tunnelEnd, tunnelEnd.add(1.8), ahead).oneMinus());
    const tunnelCrossSection = T.smoothstep(10.6, 11.8, T.abs(p.x)).oneMinus()
      .mul(T.smoothstep(7.55, 8.2, p.y).oneMinus());
    const x = p.x.sub(carX);
    const localX = x.mul(carCos).sub(p.z.mul(carSin));
    const localZ = x.mul(carSin).add(p.z.mul(carCos));
    const cabin = T.smoothstep(1.12, 1.46, T.abs(localX)).oneMinus()
      .mul(T.smoothstep(-2.82, -2.35, localZ))
      .mul(T.smoothstep(2.15, 2.6, localZ).oneMinus())
      .mul(T.smoothstep(1.56, 1.92, p.y).oneMinus());
    return tunnel.mul(tunnelCrossSection).oneMinus().mul(cabin.oneMinus());
  });

  const material = new THREE.MeshBasicNodeMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: true
  });
  material.name = 'lightrain_rain_streak_c15';
  material.vertexNode = T.Fn(() => {
    const head = T.modelViewMatrix.mul(T.vec4(drop, 1.0)).xyz.toVar();
    const cameraDistance = T.length(head).toVar();
    const fast = T.smoothstep(32, 62, carSpeed);
    const farStretch = T.mix(1.0, 1.62, T.smoothstep(38, 175, cameraDistance));
    // 贴近车窗时缩短拖尾，压住视野边缘突然拉长的白线。
    const closeShutter = T.mix(0.46, 1.0, T.smoothstep(3.0, 17.0, cameraDistance));
    const shutter = T.float(0.0135).add(style.y.mul(0.0058))
      .mul(scalar(U.uStreakScale)).mul(farStretch).mul(closeShutter)
      .div(T.float(1).add(carSpeed.mul(0.0074)));
    const fallSpeed = T.float(15).add(style.y.mul(9)).mul(dropSpeed);
    const tailWorld = drop.sub(T.vec3(wind, fallSpeed.negate(), carSpeed).mul(shutter)).toVar();
    const tail = T.modelViewMatrix.mul(T.vec4(tailWorld, 1.0)).xyz.toVar();
    const midpoint = T.mix(drop, tailWorld, 0.42).toVar();
    const across = T.cross(tail.sub(head), head.add(tail)).toVar();
    const acrossLength = T.length(across).toVar();
    const side = T.select(acrossLength.greaterThan(0.0001),
      across.div(T.max(acrossLength, 0.0001)), T.vec3(1, 0, 0));
    const widthDistance = T.min(cameraDistance, 45).add(T.max(0, cameraDistance.sub(45)).mul(0.72));
    const halfWidth = widthDistance.mul(0.00144).add(0.0035)
      .mul(style.x).mul(scalar(U.uDropWidth)).mul(T.mix(1, 0.72, fast));

    const ahead = midpoint.z.negate();
    const outsidePortal = T.smoothstep(0.25, 4.0, ahead.sub(tunnelEnd));
    const nearFade = T.smoothstep(1.35, 2.55, cameraDistance)
      .mul(T.smoothstep(0.55, 1.1, T.max(head.z, tail.z).negate()));
    const normalFade = T.smoothstep(21, 63, cameraDistance).oneMinus();
    const portalFade = T.smoothstep(208, 345, cameraDistance).oneMinus().mul(exitOpacity);
    const distanceFade = T.mix(normalFade, portalFade, outsidePortal.mul(exitBlend));
    const areaMask = T.min(visibleAt(drop), visibleAt(tailWorld));
    const groundFade = T.smoothstep(0.01, 0.40, drop.y);
    const alpha = nearFade.mul(distanceFade).mul(areaMask).mul(groundFade)
      .mul(scalar(U.uRainVis)).mul(T.mix(1.0, 0.74, fast)).toVar();
    visibility.assign(alpha);

    // 给不可见粒子一个折叠后的默认位置，只为可见粒子计算受光。顶点函数统一出口兼容 WGSL。
    const clipPosition = T.vec4(2, 2, 2, 1).toVar();
    light.assign(T.vec4(0.0));
    T.If(alpha.greaterThanEqual(0.0005), () => {
      // 以环境光为底，近处雨丝受自车灯和室外灯锥影响。较远雨丝保留低亮度色差。
      const streakShimmer = T.sin(scalar(U.uTime).mul(7.0).add(style.w).add(drop.y.mul(1.2))).mul(0.10).add(0.90);
      const ambient = T.float(0.17).add(dawn.mul(0.21)).add(lightning.mul(0.60))
        .mul(skyDark.mul(0.28).add(0.72)).mul(style.z).mul(streakShimmer).toVar();
      const ambientColor = T.mix(T.vec3(0.48, 0.61, 0.80), T.vec3(0.72, 0.81, 0.93), dawn);
      const energy = ambient.toVar();
      const radiance = ambientColor.mul(ambient).toVar();
      const dx = midpoint.x.sub(carX);
      const lx = dx.mul(carCos).sub(midpoint.z.mul(carSin));
      const forward = dx.mul(carSin).add(midpoint.z.mul(carCos)).negate();
      T.If(forward.greaterThan(1.5).and(forward.lessThan(85)).and(headlight.greaterThan(0.01)), () => {
        const beamX = lx.sub(afs.mul(T.min(1, forward.div(38))));
        const beamWidth = forward.mul(highBeam.mul(0.05).add(0.18)).add(1.05);
        const spread = T.exp(square(T.abs(beamX).sub(0.70).div(beamWidth)).negate());
        const cut = forward.mul(highBeam.mul(0.092).add(0.048)).add(highBeam.mul(0.65).add(1.58));
        const yMask = T.smoothstep(-0.08, 0.32, midpoint.y).mul(T.smoothstep(cut.mul(0.56), cut, midpoint.y).oneMinus());
        const beam = spread.mul(yMask).mul(T.exp(forward.negate().div(highBeam.mul(20).add(18.5))))
          .mul(T.smoothstep(1.5, 4, forward)).mul(headlight).mul(0.82);
        energy.addAssign(beam);
        radiance.addAssign(T.vec3(1.0, 0.89, 0.73).mul(beam));
      });
      const bridge = T.smoothstep(-3, 4, ahead.sub(bridgeStart)).mul(T.smoothstep(-3, 4, bridgeEnd.sub(ahead)));
      const lampSide = T.cos(carZ.add(ahead).mul(6.28318530718 / 64)).mul(0.5);
      const left = lampSide.add(0.5).toVar();
      const right = T.float(0.5).sub(lampSide).toVar();
      const radius = T.max(0, T.float(7.8).sub(midpoint.y)).mul(0.42).add(2.05);
      const leftCone = T.exp(square(midpoint.x.add(5.85).div(radius)).negate());
      const rightCone = T.exp(square(midpoint.x.sub(5.85).div(radius)).negate());
      const cityLight = left.pow(8).mul(leftCone).add(right.pow(8).mul(rightCone));
      const bridgeLight = T.cos(ahead.sub(bridgeStart).sub(16.25).mul(6.28318530718 / 32.5)).mul(0.5).add(0.5).pow(6)
        .mul(T.exp(square(T.abs(midpoint.x).sub(6.25).div(radius)).negate()));
      const lampGain = T.mix(cityLight, bridgeLight, bridge)
        .mul(T.smoothstep(7.1, 9.2, midpoint.y).oneMinus())
        .mul(T.smoothstep(42, 128, cameraDistance).oneMinus()).mul(0.65);
      energy.addAssign(lampGain);
      radiance.addAssign(T.mix(lampColor, T.vec3(0.96, 0.91, 0.80), bridge).mul(lampGain));
      light.assign(T.vec4(radiance.div(T.max(energy, 0.001)), energy));

      const corner = T.mix(head, tail, quad.y).add(side.mul(quad.x.mul(2).mul(halfWidth)));
      clipPosition.assign(T.cameraProjectionMatrix.mul(T.vec4(corner, 1.0)));
    });
    return clipPosition;
  })();
  material.colorNode = T.Fn(() => {
    const crossFade = T.max(0, T.float(1).sub(T.abs(shapeUV.x.mul(2)))).pow(1.45);
    const lengthFade = T.smoothstep(0, 0.12, shapeUV.y)
      .mul(T.max(0, shapeUV.y.oneMinus()).pow(1.35));
    const alpha = scalar(U.uBaseAlpha).mul(0.73).add(T.min(1.0, light.w).mul(scalar(U.uLitAlpha)).mul(0.65))
      .mul(crossFade).mul(lengthFade).mul(visibility);
    T.Discard(alpha.lessThan(0.001));
    return T.vec4(light.rgb.mul(T.clamp(light.w.mul(0.19).add(0.49), 0.49, 0.72)), T.min(alpha, 0.49));
  })();
  return material;
}

