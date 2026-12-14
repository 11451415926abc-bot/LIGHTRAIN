# 灯雨 LIGHTRAIN · V51 C16 分区索引

`V51C16_灯雨LIGHTRAIN_隧道照明试跑版.html`　·　132 个分区　·　22,294 行

行号按 C16 可运行 HTML 统计。分区按清单顺序拼接，TXT 中保留原换行，分区之间无需补换行。
同名调用位置由语法树匹配。跨分区函数可用 CSV 查起止位置。

[完整符号索引](符号索引.csv)　|　[更改与验收](../README.md)


## 01 PAGE_页面与启动界面

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [PAGE_01 · 文档头与横屏样式](parts/01_PAGE_页面与启动界面/PAGE_01_文档头与横屏样式.txt) | 1–98 | — |
| [PAGE_02 · 天气菜单与驾驶控件样式](parts/01_PAGE_页面与启动界面/PAGE_02_天气菜单与驾驶控件样式.txt) | 99–182 | — |
| [PAGE_03 · 封面与夜班小结样式](parts/01_PAGE_页面与启动界面/PAGE_03_封面与夜班小结样式.txt) | 183–278 | — |
| [PAGE_04 · 手机抽屉与诊断面板样式](parts/01_PAGE_页面与启动界面/PAGE_04_手机抽屉与诊断面板样式.txt) | 279–413 | — |
| [PAGE_05 · 画布与报错盾牌](parts/01_PAGE_页面与启动界面/PAGE_05_画布与报错盾牌.txt) | 414–440 | — |
| [PAGE_06 · 状态栏与驾驶控件](parts/01_PAGE_页面与启动界面/PAGE_06_状态栏与驾驶控件.txt) | 441–539 | — |
| [PAGE_07 · 开始界面与手机抽屉及收班](parts/01_PAGE_页面与启动界面/PAGE_07_开始界面与手机抽屉及收班.txt) | 540–620 | — |
| [PAGE_08 · 原始模块目录与维护说明](parts/01_PAGE_页面与启动界面/PAGE_08_原始模块目录与维护说明.txt) | 621–652 | — |

## 02 MOD_00_版本和引擎加载

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_00_01 · 版本与时钟及渲染开关](parts/02_MOD_00_版本和引擎加载/MOD_00_01_版本与时钟及渲染开关.txt) | 653–723 | `APP_VERSION` 657、`LEGACY_TIME` 661、`ANIM_WRAP` 665、`ANIM_TIME` 666 |
| [MOD_00_02 · 隧道门禁与恢复和反射试验](parts/02_MOD_00_版本和引擎加载/MOD_00_02_隧道门禁与恢复和反射试验.txt) | 724–842 | `PERF_GATE` 726、`PERF_GATE.register` 728、`PERF_GATE.tick` 729、`PERF_GATE.restoreAll` 739 |
| [MOD_00_03 · 刷新率采样与错误盾牌](parts/02_MOD_00_版本和引擎加载/MOD_00_03_刷新率采样与错误盾牌.txt) | 843–1011 | `_sampleRefreshHz` 850、`DIAG` 870、`DIAG.countImpact` 892、`DIAG.reportError` 925 |
| [MOD_00_04 · Three引擎多源加载](parts/02_MOD_00_版本和引擎加载/MOD_00_04_Three引擎多源加载.txt) | 1012–1078 | `THREE_CDNS` 1015、`setLoadProgress` 1022、`loadThree` 1031、`fetchText` 1041 |

## 03 MOD_01_驾驶配置与订单

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_01_01 · 驾驶常量与乘客订单生成](parts/03_MOD_01_驾驶配置与订单/MOD_01_01_驾驶常量与乘客订单生成.txt) | 1079–1168 | `CONFIG` 1083、`AEB_DETECT_TIERS` 1099、`STATIONS` 1106、`PASSENGER_POOL` 1111 |

## 04 MOD_02_手机与存档

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_02_01 · 手机型号与本地存档迁移](parts/04_MOD_02_手机与存档/MOD_02_01_手机型号与本地存档迁移.txt) | 1169–1245 | `PHONE_MODELS` 1173、`SAVE_KEY_V49` 1190、`STORAGE` 1191、`STORAGE.load` 1194 |

## 05 MOD_03_音频与电台

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_03_01 · 声音通道与合成初始化](parts/05_MOD_03_音频与电台/MOD_03_01_声音通道与合成初始化.txt) | 1246–1476 | `AUDIO` 1250、`AUDIO.setPaused` 1264、`AUDIO._makeStereoPinkBuf` 1282、`rand` 1288 |
| [MOD_03_02 · 雨声风噪与动力声更新](parts/05_MOD_03_音频与电台/MOD_03_02_雨声风噪与动力声更新.txt) | 1477–1561 | `AUDIO.update` 1477 |
| [MOD_03_03 · 鸣笛雨刷与车辆环境音效](parts/05_MOD_03_音频与电台/MOD_03_03_鸣笛雨刷与车辆环境音效.txt) | 1562–1752 | `AUDIO.playHorn` 1562、`AUDIO._playTone` 1577、`AUDIO.playClick` 1596、`AUDIO.playLock` 1600 |
| [MOD_03_04 · 车载音乐播放器](parts/05_MOD_03_音频与电台/MOD_03_04_车载音乐播放器.txt) | 1753–1863 | `RADIO_PLAYER` 1754、`RADIO_PLAYER._revokeBlobs` 1765、`RADIO_PLAYER._ensureEl` 1771、`RADIO_PLAYER.registerTracks` 1783 |

## 06 MOD_04_状态与环境

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_04_01 · 输入与驾驶状态](parts/06_MOD_04_状态与环境/MOD_04_01_输入与驾驶状态.txt) | 1864–1987 | `INPUT` 1868、`STATE` 1870 |
| [MOD_04_02 · 四档天气参数与插值字段](parts/06_MOD_04_状态与环境/MOD_04_02_四档天气参数与插值字段.txt) | 1988–2048 | `RAIN_CURTAIN_GAIN` 1989、`RAIN_CURTAIN_MIN_ALPHA` 1990、`WEATHER_PRESETS` 1992、`WEATHER_ENV_KEYS` 2043 |
| [MOD_04_03 · 街区预设与轮换](parts/06_MOD_04_状态与环境/MOD_04_03_街区预设与轮换.txt) | 2049–2139 | `DISTRICTS` 2050、`DISTRICT_ORDER` 2100、`DISTRICT_MGR` 2101、`DISTRICT_MGR.pickNextId` 2105 |
| [MOD_04_04 · 环境状态与区域判断](parts/06_MOD_04_状态与环境/MOD_04_04_环境状态与区域判断.txt) | 2140–2266 | `ENV` 2141、`LIGHTRAIN_ENV` 2205、`LIGHTRAIN_ENV.getWeather` 2206、`LIGHTRAIN_ENV.listWeathers` 2207 |

## 07 MOD_05_界面更新

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_05_01 · HUD与夜班统计](parts/07_MOD_05_界面更新/MOD_05_01_HUD与夜班统计.txt) | 2267–2340 | `UI` 2271、`UI.toast` 2279、`UI._syncHUD` 2286、`UI.updateHUD` 2304 |

## 08 MOD_06_渲染与材质

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_06_01 · 场景对象与渲染管线](parts/08_MOD_06_渲染与材质/MOD_06_01_场景对象与渲染管线.txt) | 2341–2500 | `RAIN_COUNT` 2353、`MIRROR_RT` 2360、`GLASS_GPU` 2364、`GLASS_RAIN_UNIFORMS` 2366 |
| [MOD_06_02 · 座舱雨丝天穹及雨帘参数](parts/08_MOD_06_渲染与材质/MOD_06_02_座舱雨丝天穹及雨帘参数.txt) | 2501–2576 | `CABIN_SHADER_UNIFORMS` 2502、`RAIN_SHADER_UNIFORMS` 2523、`SKY_SHADER_UNIFORMS` 2551、`CURTAIN_SHADER_UNIFORMS` 2563 |
| [MOD_06_02a · 雨丝TSL与隧道出口渐现](parts/08_MOD_06_渲染与材质/MOD_06_02a_雨丝TSL与隧道出口渐现.txt) | 2577–2715 | `createRainStreakMaterial` 2579、`scalar` 2583、`square` 2599 |
| [MOD_06_02b · 隧道远段补光与实时灯交接](parts/08_MOD_06_渲染与材质/MOD_06_02b_隧道远段补光与实时灯交接.txt) | 2716–2811 | `LR_TUN_AHEAD` 2723、`LR_TUN_RADIUS` 2723、`LR_TUN_STRIDE` 2723、`LR_TUN_BUFFER` 2724 |
| [MOD_06_03 · 雨帘TSL构建与同步](parts/08_MOD_06_渲染与材质/MOD_06_03_雨帘TSL构建与同步.txt) | 2812–2895 | `CURTAIN_TSL_CACHE` 2815、`buildCurtainTSLNodes` 2816、`syncCurtainTSLUniforms` 2884 |
| [MOD_06_04 · 天穹TSL构建与同步](parts/08_MOD_06_渲染与材质/MOD_06_04_天穹TSL构建与同步.txt) | 2896–2993 | `SKY_TSL_CACHE` 2899、`buildSkyTSLNodes` 2900、`syncSkyTSLUniforms` 2981 |
| [MOD_06_05 · 路灯光斑TSL顶点与截光](parts/08_MOD_06_渲染与材质/MOD_06_05_路灯光斑TSL顶点与截光.txt) | 2994–3015 | `buildLampSpriteBillboard` 2996 |
| [MOD_06_06 · 湿路参数与共用GLSL](parts/08_MOD_06_渲染与材质/MOD_06_06_湿路参数与共用GLSL.txt) | 3016–3144 | `ROAD_SHADER_UNIFORMS` 3016、`GROUND_COMMON_GLSL` 3058 |
| [MOD_06_07 · 路面湿反射TSL](parts/08_MOD_06_渲染与材质/MOD_06_07_路面湿反射TSL.txt) | 3145–3566 | `ROAD_TSL_CACHE` 3149、`buildRoadTSLNodes` 3150、`syncRoadTSLUniforms` 3551 |
| [MOD_06_08 · 海面碎光TSL](parts/08_MOD_06_渲染与材质/MOD_06_08_海面碎光TSL.txt) | 3567–3616 | `RIVER_TSL_CACHE` 3571、`buildRiverTSLNodes` 3572、`syncRiverTSLUniforms` 3608 |
| [MOD_06_09 · 人行道和港湾TSL](parts/08_MOD_06_渲染与材质/MOD_06_09_人行道和港湾TSL.txt) | 3617–3786 | `SIDEWALK_TSL_CACHE` 3625、`buildSidewalkTSLNodes` 3626、`BAY_TSL_CACHE` 3717、`buildBayTSLNodes` 3718 |
| [MOD_06_10 · 座舱照明与外饰染色TSL](parts/08_MOD_06_渲染与材质/MOD_06_10_座舱照明与外饰染色TSL.txt) | 3787–4009 | `CABIN_TSL_CACHE` 3793、`buildCabinTSLNodes` 3794、`cabinInject` 3820、`direct` 3968 |
| [MOD_06_11 · 立面湿滑与节点材质转换](parts/08_MOD_06_渲染与材质/MOD_06_11_立面湿滑与节点材质转换.txt) | 4010–4128 | `buildBldgTSLNodes` 4013、`lrToNodeMaterial` 4106 |
| [MOD_06_12 · 雨伞与树冠TSL](parts/08_MOD_06_渲染与材质/MOD_06_12_雨伞与树冠TSL.txt) | 4129–4204 | `UMB_FOLIAGE_TSL_CACHE` 4138、`buildUmbFoliageTSLNodes` 4139、`umbInject` 4150、`foliageInject` 4169 |
| [MOD_06_13 · 光源衰减与屏幕锐化TSL](parts/08_MOD_06_渲染与材质/MOD_06_13_光源衰减与屏幕锐化TSL.txt) | 4205–4262 | `LR_LEGACY_LIGHT_CLASSES` 4212、`lrAttachLegacyLightNode` 4213、`legacyAtten` 4220、`setupDirect` 4226 |
| [MOD_06_14 · 加色雾GLSL与湿路材质](parts/08_MOD_06_渲染与材质/MOD_06_14_加色雾GLSL与湿路材质.txt) | 4263–4631 | `ADDITIVE_FOG_FRAG_GLSL` 4263、`SHADER_HOOKS` 4272、`SHADER_HOOKS.installRoadWetShader` 4273、`nm.customProgramCacheKey` 4284 |
| [MOD_06_15 · 人行道湿滑材质](parts/08_MOD_06_渲染与材质/MOD_06_15_人行道湿滑材质.txt) | 4632–4749 | `SHADER_HOOKS.installSidewalkWetShader` 4633、`nm.customProgramCacheKey` 4643、`mat.customProgramCacheKey` 4653、`mat.onBeforeCompile` 4654 |
| [MOD_06_16 · 座舱与外饰着色器](parts/08_MOD_06_渲染与材质/MOD_06_16_座舱与外饰着色器.txt) | 4750–4981 | `SHADER_HOOKS.installCabinInteriorShader` 4751、`nm.setupLightingModel` 4760、`mat.customProgramCacheKey` 4769、`mat.onBeforeCompile` 4770 |
| [MOD_06_17 · 建筑与伞面及树冠材质](parts/08_MOD_06_渲染与材质/MOD_06_17_建筑与伞面及树冠材质.txt) | 4982–5245 | `SHADER_HOOKS.installBuildingWetShader` 4983、`nm.setupLightingModel` 4995、`mat.customProgramCacheKey` 5006、`mat.onBeforeCompile` 5007 |
| [MOD_06_18 · 港湾湿滑与加色雾消隐](parts/08_MOD_06_渲染与材质/MOD_06_18_港湾湿滑与加色雾消隐.txt) | 5246–5383 | `SHADER_HOOKS.installBayWetShader` 5247、`nm.customProgramCacheKey` 5259、`mat.customProgramCacheKey` 5269、`mat.onBeforeCompile` 5270 |
| [MOD_06_19 · 夜色衰减与路面参数同步](parts/08_MOD_06_渲染与材质/MOD_06_19_夜色衰减与路面参数同步.txt) | 5384–5538 | `registerNightFadeMat` 5384、`syncRoadShaderUniforms` 5393 |
| [MOD_06_20 · 画布纹理与实例矩阵工具](parts/08_MOD_06_渲染与材质/MOD_06_20_画布纹理与实例矩阵工具.txt) | 5539–5703 | `mkTex` 5540、`mkDynTex` 5554、`mkSharpScreenTex` 5565、`mkSharpScreenMat` 5575 |
| [MOD_06_21 · 夜城环境贴图与平铺工具](parts/08_MOD_06_渲染与材质/MOD_06_21_夜城环境贴图与平铺工具.txt) | 5704–5795 | `buildNightCityEnvMap` 5704、`mkRepeatTex` 5782、`wrapRepeatCanvasTex` 5788 |
| [MOD_06_22 · 木饰金属与内饰纹理](parts/08_MOD_06_渲染与材质/MOD_06_22_木饰金属与内饰纹理.txt) | 5796–5995 | `createWoodTextures` 5796、`createBrushedMetalTexture` 5824、`createBrushedMetalRoughnessTex` 5831、`createLeatherRoughnessTex` 5838 |
| [MOD_06_23 · 墙面湿路与人行道及港湾贴图](parts/08_MOD_06_渲染与材质/MOD_06_23_墙面湿路与人行道及港湾贴图.txt) | 5996–6179 | `createWallNormalTexture` 5996、`createWetRoadTextures` 6013、`createSidewalkTextures` 6111、`createBayConcreteTextures` 6160 |
| [MOD_06_24 · 沿街建筑原型表](parts/08_MOD_06_渲染与材质/MOD_06_24_沿街建筑原型表.txt) | 6180–6330 | `BUILDING_TYPES` 6181、`createVerticalSignTex` 6319 |
| [MOD_06_25 · 商铺立面贴图](parts/08_MOD_06_渲染与材质/MOD_06_25_商铺立面贴图.txt) | 6331–6595 | `createShopfrontTexture` 6331 |
| [MOD_06_26 · 高层窗格与塔楼贴图](parts/08_MOD_06_渲染与材质/MOD_06_26_高层窗格与塔楼贴图.txt) | 6596–6817 | `createUpperTowerTexture` 6596 |
| [MOD_06_27 · 油站充电站与停车场纹理](parts/08_MOD_06_渲染与材质/MOD_06_27_油站充电站与停车场纹理.txt) | 6818–7026 | `createGasStationTexSet` 6819、`createEvCanopyTexSet` 6890、`createOpenLotTexSet` 6923、`makeHoarding` 6953 |
| [MOD_06_28 · 接触阴影与几何合批](parts/08_MOD_06_渲染与材质/MOD_06_28_接触阴影与几何合批.txt) | 7027–7216 | `addBlobShadow` 7027、`scaleBoxUVy` 7048、`collapseBoxFaceGroups` 7059、`freezeStaticSubtree` 7080 |

## 09 MOD_07_玻璃与水珠

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_07_01 · 雨滴高度与玻璃GLSL](parts/09_MOD_07_玻璃与水珠/MOD_07_01_雨滴高度与玻璃GLSL.txt) | 7217–7532 | `DROP_DOME_VERT` 7226、`DROP_DOME_FRAG` 7249、`GLASS_RAIN_VERT` 7263、`GLASS_RAIN_FRAG` 7271 |
| [MOD_07_02 · 水珠池与轨迹及雨刷物理](parts/09_MOD_07_玻璃与水珠/MOD_07_02_水珠池与轨迹及雨刷物理.txt) | 7533–7879 | `GLASS_SIM` 7534、`createGlassGpuLayer` 7539、`createGlassPool` 7583、`spawnGlassDrop` 7626 |
| [MOD_07_03 · 水珠打包与高度图渲染](parts/09_MOD_07_玻璃与水珠/MOD_07_03_水珠打包与高度图渲染.txt) | 7880–7998 | `packGlassPoolToGpu` 7881、`renderGlassRainHeightmaps` 7949 |
| [MOD_07_04 · 玻璃材质与雨滴初始化和逐帧同步](parts/09_MOD_07_玻璃与水珠/MOD_07_04_玻璃材质与雨滴初始化和逐帧同步.txt) | 7999–8176 | `createGpuGlassMaterial` 8000、`init3DGlassRain` 8046、`update3DGlassRain` 8091 |

## 10 MOD_08_驾驶舱建模

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_08_01 · 机位扫光与座舱材质](parts/10_MOD_08_驾驶舱建模/MOD_08_01_机位扫光与座舱材质.txt) | 8177–8318 | `rRectPath` 8182、`build3DCockpit` 8197、`fillRoundedRect` 8230、`makeSquircleGeo` 8237 |
| [MOD_08_02 · 引擎盖与仪表台和饰板](parts/10_MOD_08_驾驶舱建模/MOD_08_02_引擎盖与仪表台和饰板.txt) | 8319–8607 | `evalHood` 8324、`dashBumpFn` 8396、`dashRecessFn` 8403、`dashWrapFn` 8410 |
| [MOD_08_03 · 仪表投影与车机及实体按键](parts/10_MOD_08_驾驶舱建模/MOD_08_03_仪表投影与车机及实体按键.txt) | 8608–8853 | `mkSharpBtnTex` 8691、`drawAutoSymbol` 8726、`mkFaceBtn` 8815 |
| [MOD_08_04 · 中央通道与手刹和手机支架](parts/10_MOD_08_驾驶舱建模/MOD_08_04_中央通道与手刹和手机支架.txt) | 8854–9029 | — |
| [MOD_08_05 · 转向柱与方向盘](parts/10_MOD_08_驾驶舱建模/MOD_08_05_转向柱与方向盘.txt) | 9030–9196 | `buildSculptStalk` 9043、`makeTaperSpoke` 9077、`mkWheelPodTex` 9102、`shieldRad` 9143 |
| [MOD_08_06 · 车门窗框与玻璃](parts/10_MOD_08_驾驶舱建模/MOD_08_06_车门窗框与玻璃.txt) | 9197–9441 | `mkWinSwitch` 9275、`winTopY` 9305、`addRoofGrab` 9350 |
| [MOD_08_07 · 左右外后视镜总成](parts/10_MOD_08_驾驶舱建模/MOD_08_07_左右外后视镜总成.txt) | 9442–9656 | `evalMirrorContour` 9448、`buildMirrorShellGeo` 9459、`buildMirrorBezelGeo` 9491、`buildConformalShellPatch` 9530 |
| [MOD_08_08 · 前柱与顶棚天窗及阅读灯](parts/10_MOD_08_驾驶舱建模/MOD_08_08_前柱与顶棚天窗及阅读灯.txt) | 9657–9875 | `mkFrameGeo` 9811 |
| [MOD_08_09 · 内后视镜与三相机及前挡雨刷](parts/10_MOD_08_驾驶舱建模/MOD_08_09_内后视镜与三相机及前挡雨刷.txt) | 9876–9971 | `make3DWiper` 9939、`m4` 9943 |
| [MOD_08_10 · 座椅乘客与前灯及静态优化](parts/10_MOD_08_驾驶舱建模/MOD_08_10_座椅乘客与前灯及静态优化.txt) | 9972–10199 | `makeErgonomicSeat` 9973、`isInNoCastParent` 10121、`isUnderNoCast` 10176 |

## 11 MOD_09_屏幕与后视镜

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_09_01 · 仪表与抬头显示及手机切换](parts/11_MOD_09_屏幕与后视镜/MOD_09_01_仪表与抬头显示及手机切换.txt) | 10200–10477 | `updateClusterTexture` 10202、`drawModernWingBar` 10238、`updateHudTexture` 10383、`getActivePhoneModel` 10420 |
| [MOD_09_02 · 手机导航与道路绘制](parts/11_MOD_09_屏幕与后视镜/MOD_09_02_手机导航与道路绘制.txt) | 10478–10821 | `updatePhoneTexture` 10479、`drawNavMap` 10497、`zToY` 10499 |
| [MOD_09_03 · 导航横幅与手机界面](parts/11_MOD_09_屏幕与后视镜/MOD_09_03_导航横幅与手机界面.txt) | 10822–10974 | `drawNavBanner` 10823、`drawCard` 10898、`drawStatusCard` 10903、`drawCenterActionCard` 10910 |
| [MOD_09_04 · 中控触控与电台屏幕](parts/11_MOD_09_屏幕与后视镜/MOD_09_04_中控触控与电台屏幕.txt) | 10975–11186 | `resolveRadioScreenAction` 10976、`updateRadioTexture` 11012、`drawTileBox` 11021、`fmtMMSS` 11163 |
| [MOD_09_05 · 镜面材质与曝光同步](parts/11_MOD_09_屏幕与后视镜/MOD_09_05_镜面材质与曝光同步.txt) | 11187–11302 | `createRealMirrorMat` 11188、`syncMirrorShaderUniforms` 11274 |
| [MOD_09_06 · 三镜剔除与分帧渲染](parts/11_MOD_09_屏幕与后视镜/MOD_09_06_三镜剔除与分帧渲染.txt) | 11303–11548 | `_mirHide` 11315、`_mirHideArr` 11320、`_mirSetArrVis` 11324、`_mirRestoreAll` 11328 |

## 12 MOD_10_世界构建

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_10_01 · 港湾与停车区](parts/12_MOD_10_世界构建/MOD_10_01_港湾与停车区.txt) | 11549–11776 | `createTrapezoidBayObject` 11550、`makeApronGeo` 11561、`btGeo` 11641、`addStud` 11709 |
| [MOD_10_02 · 龙门架与导航标牌](parts/12_MOD_10_世界构建/MOD_10_02_龙门架与导航标牌.txt) | 11777–11934 | `createHighwayGantryObject` 11778、`m4` 11783、`updateHighwayGantrySign` 11834、`drawDownArrow` 11863 |
| [MOD_10_03 · 特殊地块和服务设施](parts/12_MOD_10_世界构建/MOD_10_03_特殊地块和服务设施.txt) | 11935–12301 | `_bldgMat4` 11935、`_addMergedStatic` 11940、`_buildGasStation` 11950、`_buildEvSupercharger` 12064 |
| [MOD_10_04 · 沿街建筑建模](parts/12_MOD_10_世界构建/MOD_10_04_沿街建筑建模.txt) | 12302–12611 | `createDetailedBuilding` 12303、`makePlateTex` 12599、`makeTaxiTopTex` 12605 |
| [MOD_10_05 · 车灯光束与社会车辆共享几何](parts/12_MOD_10_世界构建/MOD_10_05_车灯光束与社会车辆共享几何.txt) | 12612–12809 | `createTaperedBeamTex` 12612、`getNpcShared` 12634、`getStations` 12638、`sampleSt` 12663 |
| [MOD_10_06 · 车灯光晕与车型零件](parts/12_MOD_10_世界构建/MOD_10_06_车灯光晕与车型零件.txt) | 12810–13059 | `makeNpcHaloMat` 12814、`nm.customProgramCacheKey` 12827、`m.customProgramCacheKey` 12832、`m.onBeforeCompile` 12833 |
| [MOD_10_07 · 社会车辆装配](parts/12_MOD_10_世界构建/MOD_10_07_社会车辆装配.txt) | 13060–13280 | `createDetailedNPC` 13061、`frontZAt` 13172、`rearZAt` 13209 |
| [MOD_10_08 · 行人与乘客建模](parts/12_MOD_10_世界构建/MOD_10_08_行人与乘客建模.txt) | 13281–13561 | `getHumanShared` 13281、`createSeatedPassenger` 13303、`sgGeo` 13306、`cWrap` 13308 |
| [MOD_10_09 · 候车亭与斑马线和信号灯](parts/12_MOD_10_世界构建/MOD_10_09_候车亭与斑马线和信号灯.txt) | 13562–13906 | `createStationObject` 13562、`setStationAppearance` 13632、`updateCrosswalkCountdownTex` 13642、`resetCrosswalkPed` 13661 |
| [MOD_10_10 · 隧道纹理与天幕](parts/12_MOD_10_世界构建/MOD_10_10_隧道纹理与天幕.txt) | 13907–14028 | `makeTunnelWallTex` 13912、`makeTunnelWallNormalTex` 13957、`makeTunnelVaultTex` 13976、`makeSkyDomeTex` 14003 |
| [MOD_10_11 · 隧道壳体与入口照明及实例池](parts/12_MOD_10_世界构建/MOD_10_11_隧道壳体与入口照明及实例池.txt) | 14029–14438 | `createTunnelObject` 14029、`trackGeo` 14036、`finish` 14060、`glassVaultMat.setupLightingModel` 14070 |
| [MOD_10_12 · 隧道配置与特殊路段排布](parts/12_MOD_10_世界构建/MOD_10_12_隧道配置与特殊路段排布.txt) | 14439–14625 | `configureTunnel` 14439、`placeSpecialSegment` 14558、`placeTunnel` 14616 |
| [MOD_10_13 · 跨海桥材质与海面](parts/12_MOD_10_世界构建/MOD_10_13_跨海桥材质与海面.txt) | 14626–14785 | `createCoastalBuildingFacadeTex` 14632、`createBridgeObject` 14662、`trackGeo` 14665、`riverMat.customProgramCacheKey` 14715 |
| [MOD_10_14 · 桥身主塔与悬索](parts/12_MOD_10_世界构建/MOD_10_14_桥身主塔与悬索.txt) | 14786–14968 | `makeBridgeBarrierGeo` 14807、`mkBrInst` 14848、`buildTowerMergedGeos` 14870、`pushBox` 14872 |
| [MOD_10_15 · 桥灯航标与海岸景物](parts/12_MOD_10_世界构建/MOD_10_15_桥灯航标与海岸景物.txt) | 14969–15208 | `makeApronEnd` 15062、`addCoastalLandmark` 15113 |
| [MOD_10_16 · 大桥配置与放置](parts/12_MOD_10_世界构建/MOD_10_16_大桥配置与放置.txt) | 15209–15329 | `configureBridge` 15209、`placeBridge` 15321 |

## 13 MOD_11_场景初始化

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_11_01 · 渲染器与上下文恢复](parts/13_MOD_11_场景初始化/MOD_11_01_渲染器与上下文恢复.txt) | 15330–15400 | `init3D` 15331 |
| [MOD_11_02 · 场景雾与公共材质](parts/13_MOD_11_场景初始化/MOD_11_02_场景雾与公共材质.txt) | 15401–15595 | — |
| [MOD_11_03 · 座舱挂载与天空云穹](parts/13_MOD_11_场景初始化/MOD_11_03_座舱挂载与天空云穹.txt) | 15596–15725 | `nm.customProgramCacheKey` 15625 |
| [MOD_11_04 · 道路与道牙及护栏](parts/13_MOD_11_场景初始化/MOD_11_04_道路与道牙及护栏.txt) | 15726–15809 | `prepDynInst` 15763 |
| [MOD_11_05 · 路灯实例与光斑和光池](parts/13_MOD_11_场景初始化/MOD_11_05_路灯实例与光斑和光池.txt) | 15810–15960 | `m4` 15814、`nm.customProgramCacheKey` 15877、`lampSpriteMat.customProgramCacheKey` 15885、`lampSpriteMat.onBeforeCompile` 15886 |
| [MOD_11_06 · 建筑材质与对象池](parts/13_MOD_11_场景初始化/MOD_11_06_建筑材质与对象池.txt) | 15961–16114 | — |
| [MOD_11_07 · 建筑槽位调度](parts/13_MOD_11_场景初始化/MOD_11_07_建筑槽位调度.txt) | 16115–16379 | `bldgSched.popFree` 16138、`bldgSched.pushFree` 16149、`bldgSched.pushRecent` 16157、`bldgSched.isOnCooldown` 16164 |
| [MOD_11_08 · 天际线与行道树](parts/13_MOD_11_场景初始化/MOD_11_08_天际线与行道树.txt) | 16380–16506 | `makeLimb` 16422、`m4` 16465 |
| [MOD_11_09 · 行人站台与桥隧和双向车流](parts/13_MOD_11_场景初始化/MOD_11_09_行人站台与桥隧和双向车流.txt) | 16507–16622 | — |
| [MOD_11_10 · 雨丝实例网格与经典着色器](parts/13_MOD_11_场景初始化/MOD_11_10_雨丝实例网格与经典着色器.txt) | 16623–16918 | — |
| [MOD_11_11 · 双层雨帘几何与材质](parts/13_MOD_11_场景初始化/MOD_11_11_双层雨帘几何与材质.txt) | 16919–17063 | `curtainMat.customProgramCacheKey` 16961 |
| [MOD_11_12 · 雨丝重置与画布尺寸](parts/13_MOD_11_场景初始化/MOD_11_12_雨丝重置与画布尺寸.txt) | 17064–17130 | `resetRainDrop` 17064、`rainSmoothstep` 17114、`resizeAll` 17120 |

## 14 MOD_12_游戏循环

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_12_01 · 任务选址与建筑同步和屏幕标记](parts/14_MOD_12_游戏循环/MOD_12_01_任务选址与建筑同步和屏幕标记.txt) | 17131–17289 | `randomCrosswalkDist` 17136、`randomRideDist` 17144、`randomNextPickupOffset` 17145、`randomNextBayOffset` 17146 |
| [MOD_12_02 · 跟车变道与鸣笛让行](parts/14_MOD_12_游戏循环/MOD_12_02_跟车变道与鸣笛让行.txt) | 17290–17588 | `assignNpcDriverProfile` 17296、`assignOncomingProfile` 17334、`calcNpcFollowSpeed` 17353、`stepNpcLongitudinal` 17370 |
| [MOD_12_03 · 驾驶动力与制动转向](parts/14_MOD_12_游戏循环/MOD_12_03_驾驶动力与制动转向.txt) | 17589–17838 | `GEAR_LOW` 17589、`GEAR_HIGH` 17590、`GEAR_UP_NORM` 17591、`GEAR_DOWN_NORM` 17592 |
| [MOD_12_04 · 挡位油耗与前挡雾及桥隧过渡](parts/14_MOD_12_游戏循环/MOD_12_04_挡位油耗与前挡雾及桥隧过渡.txt) | 17839–18092 | — |
| [MOD_12_05 · 车身姿态与相机和车窗](parts/14_MOD_12_游戏循环/MOD_12_05_车身姿态与相机和车窗.txt) | 18093–18243 | — |
| [MOD_12_06 · 道路滚动与动态路灯](parts/14_MOD_12_游戏循环/MOD_12_06_道路滚动与动态路灯.txt) | 18244–18428 | `stepWorldAndTraffic` 18245 |
| [MOD_12_07 · 建筑队列与裁剪](parts/14_MOD_12_游戏循环/MOD_12_07_建筑队列与裁剪.txt) | 18429–18592 | — |
| [MOD_12_08 · 港湾路口与行人更新](parts/14_MOD_12_游戏循环/MOD_12_08_港湾路口与行人更新.txt) | 18593–18816 | — |
| [MOD_12_09 · 雾隐距离与对向车流](parts/14_MOD_12_游戏循环/MOD_12_09_雾隐距离与对向车流.txt) | 18817–18982 | — |
| [MOD_12_10 · 同向跟车与变道及车辆循环](parts/14_MOD_12_游戏循环/MOD_12_10_同向跟车与变道及车辆循环.txt) | 18983–19472 | — |
| [MOD_12_11 · 路牌与轮胎水雾及座舱扫光](parts/14_MOD_12_游戏循环/MOD_12_11_路牌与轮胎水雾及座舱扫光.txt) | 19473–19663 | — |
| [MOD_12_12 · 站台与乘客订单推进](parts/14_MOD_12_游戏循环/MOD_12_12_站台与乘客订单推进.txt) | 19664–19731 | — |
| [MOD_12_13 · 雨丝与乘客动画及雨刷灯光](parts/14_MOD_12_游戏循环/MOD_12_13_雨丝与乘客动画及雨刷灯光.txt) | 19732–19911 | `stepAtmosphereAndLighting` 19733 |
| [MOD_12_14 · 时钟与天气插值和闪电及场景雾](parts/14_MOD_12_游戏循环/MOD_12_14_时钟与天气插值和闪电及场景雾.txt) | 19912–20084 | — |
| [MOD_12_15 · 天穹雨帘与雨丝及灯光同步](parts/14_MOD_12_游戏循环/MOD_12_15_天穹雨帘与雨丝及灯光同步.txt) | 20085–20217 | — |
| [MOD_12_16 · 座舱玻璃与屏幕更新及总调度](parts/14_MOD_12_游戏循环/MOD_12_16_座舱玻璃与屏幕更新及总调度.txt) | 20218–20399 | `stepCabinAndScreens` 20219、`update` 20389 |

## 15 MOD_13_交互与启动

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_13_01 · 座舱氛围灯与操作映射](parts/15_MOD_13_交互与启动/MOD_13_01_座舱氛围灯与操作映射.txt) | 20400–20617 | `AMBIENT_THEMES` 20410、`CABIN_FADE` 20418、`tickCabinFade` 20419、`applyCabinLighting` 20432 |
| [MOD_13_02 · 点击射线与拖动和输入复位](parts/15_MOD_13_交互与启动/MOD_13_02_点击射线与拖动和输入复位.txt) | 20618–20734 | `pick3DActionAt` 20618、`endCanvasDrag` 20651、`setGamePaused` 20676、`releaseAllInputs` 20689 |
| [MOD_13_03 · 前车雷达与天气档位切换](parts/15_MOD_13_交互与启动/MOD_13_03_前车雷达与天气档位切换.txt) | 20735–20888 | `syncTopBarOverlap` 20735、`closeWeatherBar` 20740、`closeRadarBar` 20745、`getAebCurSpeedBaseDist` 20751 |
| [MOD_13_04 · 音效巡航与出车和手机选择](parts/15_MOD_13_交互与启动/MOD_13_04_音效巡航与出车和手机选择.txt) | 20889–21069 | `toggleScreenSound` 20889、`toggleCruise` 20904、`reqFull` 20923、`syncPhoneDispatchBtn` 20940 |
| [MOD_13_05 · 接单开关与夜班及键盘输入](parts/15_MOD_13_交互与启动/MOD_13_05_接单开关与夜班及键盘输入.txt) | 21070–21148 | — |
| [MOD_13_06 · 存档载入与场景预热](parts/15_MOD_13_交互与启动/MOD_13_06_存档载入与场景预热.txt) | 21149–21335 | `onThreeReady` 21149 |
| [MOD_13_07 · 帧率闸门与动态分辨率](parts/15_MOD_13_交互与启动/MOD_13_07_帧率闸门与动态分辨率.txt) | 21336–21441 | `loop` 21336 |
| [MOD_13_08 · 更新与多遍渲染及卡顿记录](parts/15_MOD_13_交互与启动/MOD_13_08_更新与多遍渲染及卡顿记录.txt) | 21442–21554 | — |

## 16 MOD_14_诊断与复现

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [MOD_14_01 · 光源路段与车流诊断](parts/16_MOD_14_诊断与复现/MOD_14_01_光源路段与车流诊断.txt) | 21555–21693 | `initDiagSystem` 21561、`f1` 21563、`f2` 21564、`f3` 21565 |
| [MOD_14_02 · 帧耗时与诊断注册表](parts/16_MOD_14_诊断与复现/MOD_14_02_帧耗时与诊断注册表.txt) | 21694–21849 | `DIAG.recordStutter` 21695、`D.frameStats` 21710、`D.framePercentiles` 21723、`D.frameBuckets` 21737 |
| [MOD_14_03 · 场景辅助线框](parts/16_MOD_14_诊断与复现/MOD_14_03_场景辅助线框.txt) | 21850–21985 | `ensureWirePool` 21851、`mkLineMat` 21860、`mkWireMat` 21861、`mkLM` 21903 |
| [MOD_14_04 · 着色器巡检与错误报告](parts/16_MOD_14_诊断与复现/MOD_14_04_着色器巡检与错误报告.txt) | 21986–22048 | `DIAG.checkShaderPrograms` 21987、`DIAG.tripNaN` 22010、`DIAG.buildReportText` 22019、`DIAG.buildErrorPacket` 22046 |
| [MOD_14_05 · 诊断面板与定格控制](parts/16_MOD_14_诊断与复现/MOD_14_05_诊断面板与定格控制.txt) | 22049–22187 | `syncTriggerBadge` 22063、`DIAG.refreshUI` 22068、`DIAG.setOpen` 22082、`DIAG.setMini` 22097 |
| [MOD_14_06 · 复现锁与定点截图及加载入口](parts/16_MOD_14_诊断与复现/MOD_14_06_复现锁与定点截图及加载入口.txt) | 22188–22290 | `window.LIGHTRAIN_SEED.value` 22190、`window.LIGHTRAIN_SEED.active` 22191、`window.LIGHTRAIN_SEED.calls` 22192、`window.LIGHTRAIN_SEED.reseed` 22194 |

## 17 END_页面结尾

| 分区 | C16 行号 | 入口示例 |
|---|---|---|
| [END_01 · 文档结束与尾部空行](parts/17_END_页面结尾/END_01_文档结束与尾部空行.txt) | 22291–22294 | — |
