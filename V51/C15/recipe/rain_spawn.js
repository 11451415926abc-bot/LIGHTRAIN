function resetRainDrop(i, randomY) {
  // 每组前 11 滴覆盖近景，其余 9 滴照顾侧后方。各天气档截取前缀时仍保留两层雨。
  const isNear = (i % 20) < 11;
  const carX = STATE.carX;
  const carZ = STATE.carZ;
  let x, y, z;
  if (isNear) {
    x = carX + (VRAND() - 0.5) * 19;
    y = randomY ? 0.25 + VRAND() * 7.8 : 7.4 + VRAND() * 2.2;
    z = -18.5 + VRAND() * 17.5;
  } else {
    x = carX + (VRAND() - 0.5) * 36;
    y = randomY ? 0.4 + VRAND() * 13.6 : 12 + VRAND() * 3.6;
    z = -44 + VRAND() * 56;
  }
  rainRespawnDelay[i] = 0;
  if (tunnelObj) {
    const { startZ, endZ } = tunnelObj.zone;
    const candidateZ = carZ - z;
    const glassRoof = tunnelObj.style.skyDome;
    if (exitRainShare > 0 && VRAND() < exitRainShare) {
      // 洞外雨的出生区域固定在出口外，已出生的雨丝只随风、落速和车辆坐标滚动。
      z = Math.min(endZ - carZ > 0 ? carZ - endZ - 2.1 : -2.1, -1.5) - VRAND() * (isNear ? 42 : 72);
      x = carX + (VRAND() - 0.5) * (isNear ? 22 : 38);
    } else if (candidateZ >= startZ - 1.8 && candidateZ <= endZ + 1.8) {
      const pastEntrance = carZ - startZ;
      const entryChance = rainSmoothstep(-14, 0, pastEntrance) * (1 - rainSmoothstep(24, 72, pastEntrance));
      if (entryChance > 0 && VRAND() < entryChance * (glassRoof ? 0.45 : 0.8)) {
        z = pastEntrance + 1.8 + VRAND() * (isNear ? 16 : 28);
        x = carX + (VRAND() - 0.5) * (isNear ? 18 : 32);
      } else if (glassRoof) {
        x = carX + (VRAND() - 0.5) * (isNear ? 18 : 28);
        y = randomY ? 8.25 + VRAND() * 8.55 : 14.2 + VRAND() * 3;
        z = isNear ? -21 + VRAND() * 22 : -46 + VRAND() * 54;
      } else {
        // 洞内空出的粒子隔一段再尝试出生，避免每帧反复抽签而把洞口塞满。
        y = -50;
        rainRespawnDelay[i] = 0.22 + VRAND() * 0.28;
      }
    }
  }
  if (y > 0 && Math.abs(x - carX) < 1.44 && z > -2.9 && z < 2.6) {
    x = carX + (x >= carX ? 1 : -1) * (1.55 + VRAND() * 5.8);
  }
  const idx = i * 3;
  rainPositions[idx]     = x;
  rainPositions[idx + 1] = y;
  rainPositions[idx + 2] = z;
}

function rainSmoothstep(edge0, edge1, value) {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}


