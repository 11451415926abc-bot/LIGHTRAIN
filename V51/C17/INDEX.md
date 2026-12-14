# 灯雨 LIGHTRAIN · V51 C17 分区索引

`V51C17_灯雨LIGHTRAIN_路面涟漪试跑版.html`　·　133 个分区　·　22,473 行

行号按 C17 可运行 HTML 统计。分区按清单顺序拼接，TXT 中保留原换行，分区之间无需补换行。
同名调用位置由语法树匹配。跨分区函数可用 CSV 查起止位置。

[完整符号索引](符号索引.csv)　|　[更改与验收](../README.md)


## 01 PAGE_页面与启动界面

| 分区 | C17 行号 | 入口示例 |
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

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_00_01 · 版本与时钟及渲染开关](parts/02_MOD_00_版本和引擎加载/MOD_00_01_版本与时钟及渲染开关.txt) | 653–723 | `APP_VERSION` 657、`LEGACY_TIME` 661、`ANIM_WRAP` 665、`ANIM_TIME` 666 |
| [MOD_00_02 · 隧道门禁与恢复和反射试验](parts/02_MOD_00_版本和引擎加载/MOD_00_02_隧道门禁与恢复和反射试验.txt) | 724–842 | `PERF_GATE` 726、`PERF_GATE.register` 728、`PERF_GATE.tick` 729、`PERF_GATE.restoreAll` 739 |
| [MOD_00_03 · 刷新率采样与错误盾牌](parts/02_MOD_00_版本和引擎加载/MOD_00_03_刷新率采样与错误盾牌.txt) | 843–1011 | `_sampleRefreshHz` 850、`DIAG` 870、`DIAG.countImpact` 892、`DIAG.reportError` 925 |
| [MOD_00_04 · Three引擎多源加载](parts/02_MOD_00_版本和引擎加载/MOD_00_04_Three引擎多源加载.txt) | 1012–1078 | `THREE_CDNS` 1015、`setLoadProgress` 1022、`loadThree` 1031、`fetchText` 1041 |

## 03 MOD_01_驾驶配置与订单

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_01_01 · 驾驶常量与乘客订单生成](parts/03_MOD_01_驾驶配置与订单/MOD_01_01_驾驶常量与乘客订单生成.txt) | 1079–1168 | `CONFIG` 1083、`AEB_DETECT_TIERS` 1099、`STATIONS` 1106、`PASSENGER_POOL` 1111 |

## 04 MOD_02_手机与存档

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_02_01 · 手机型号与本地存档迁移](parts/04_MOD_02_手机与存档/MOD_02_01_手机型号与本地存档迁移.txt) | 1169–1245 | `PHONE_MODELS` 1173、`SAVE_KEY_V49` 1190、`STORAGE` 1191、`STORAGE.load` 1194 |

## 05 MOD_03_音频与电台

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_03_01 · 声音通道与合成初始化](parts/05_MOD_03_音频与电台/MOD_03_01_声音通道与合成初始化.txt) | 1246–1476 | `AUDIO` 1250、`AUDIO.setPaused` 1264、`AUDIO._makeStereoPinkBuf` 1282、`rand` 1288 |
| [MOD_03_02 · 雨声风噪与动力声更新](parts/05_MOD_03_音频与电台/MOD_03_02_雨声风噪与动力声更新.txt) | 1477–1561 | `AUDIO.update` 1477 |
| [MOD_03_03 · 鸣笛雨刷与车辆环境音效](parts/05_MOD_03_音频与电台/MOD_03_03_鸣笛雨刷与车辆环境音效.txt) | 1562–1752 | `AUDIO.playHorn` 1562、`AUDIO._playTone` 1577、`AUDIO.playClick` 1596、`AUDIO.playLock` 1600 |
| [MOD_03_04 · 车载音乐播放器](parts/05_MOD_03_音频与电台/MOD_03_04_车载音乐播放器.txt) | 1753–1863 | `RADIO_PLAYER` 1754、`RADIO_PLAYER._revokeBlobs` 1765、`RADIO_PLAYER._ensureEl` 1771、`RADIO_PLAYER.registerTracks` 1783 |

## 06 MOD_04_状态与环境

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_04_01 · 输入与驾驶状态](parts/06_MOD_04_状态与环境/MOD_04_01_输入与驾驶状态.txt) | 1864–1987 | `INPUT` 1868、`STATE` 1870 |
| [MOD_04_02 · 四档天气参数与插值字段](parts/06_MOD_04_状态与环境/MOD_04_02_四档天气参数与插值字段.txt) | 1988–2048 | `RAIN_CURTAIN_GAIN` 1989、`RAIN_CURTAIN_MIN_ALPHA` 1990、`WEATHER_PRESETS` 1992、`WEATHER_ENV_KEYS` 2043 |
| [MOD_04_03 · 街区预设与轮换](parts/06_MOD_04_状态与环境/MOD_04_03_街区预设与轮换.txt) | 2049–2139 | `DISTRICTS` 2050、`DISTRICT_ORDER` 2100、`DISTRICT_MGR` 2101、`DISTRICT_MGR.pickNextId` 2105 |
| [MOD_04_04 · 环境状态与区域判断](parts/06_MOD_04_状态与环境/MOD_04_04_环境状态与区域判断.txt) | 2140–2266 | `ENV` 2141、`LIGHTRAIN_ENV` 2205、`LIGHTRAIN_ENV.getWeather` 2206、`LIGHTRAIN_ENV.listWeathers` 2207 |

## 07 MOD_05_界面更新

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_05_01 · HUD与夜班统计](parts/07_MOD_05_界面更新/MOD_05_01_HUD与夜班统计.txt) | 2267–2340 | `UI` 2271、`UI.toast` 2279、`UI._syncHUD` 2286、`UI.updateHUD` 2304 |

## 08 MOD_06_渲染与材质

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_06_01 · 场景对象与渲染管线](parts/08_MOD_06_渲染与材质/MOD_06_01_场景对象与渲染管线.txt) | 2341–2500 | `RAIN_COUNT` 2353、`MIRROR_RT` 2360、`GLASS_GPU` 2364、`GLASS_RAIN_UNIFORMS` 2366 |
| [MOD_06_02 · 座舱雨丝天穹及雨帘参数](parts/08_MOD_06_渲染与材质/MOD_06_02_座舱雨丝天穹及雨帘参数.txt) | 2501–2576 | `CABIN_SHADER_UNIFORMS` 2502、`RAIN_SHADER_UNIFORMS` 2523、`SKY_SHADER_UNIFORMS` 2551、`CURTAIN_SHADER_UNIFORMS` 2563 |
| [MOD_06_02a · 雨丝TSL与隧道出口渐现](parts/08_MOD_06_渲染与材质/MOD_06_02a_雨丝TSL与隧道出口渐现.txt) | 2577–2715 | `createRainStreakMaterial` 2579、`scalar` 2583、`square` 2599 |
| [MOD_06_02b · 隧道远段补光与实时灯交接](parts/08_MOD_06_渲染与材质/MOD_06_02b_隧道远段补光与实时灯交接.txt) | 2716–2811 | `LR_TUN_AHEAD` 2723、`LR_TUN_RADIUS` 2723、`LR_TUN_STRIDE` 2723、`LR_TUN_BUFFER` 2724 |
| [MOD_06_02c · 路面雨滴落点与波形](parts/08_MOD_06_渲染与材质/MOD_06_02c_路面雨滴落点与波形.txt) | 2812–2937 | `ROAD_RIPPLES_17` 2815、`lrMicroWaveTex` 2819、`lrWavePhase17` 2846、`lrWaterLightModel17` 2850 |
| [MOD_06_03 · 雨帘TSL构建与同步](parts/08_MOD_06_渲染与材质/MOD_06_03_雨帘TSL构建与同步.txt) | 2938–3021 | `CURTAIN_TSL_CACHE` 2941、`buildCurtainTSLNodes` 2942、`syncCurtainTSLUniforms` 3010 |
| [MOD_06_04 · 天穹TSL构建与同步](parts/08_MOD_06_渲染与材质/MOD_06_04_天穹TSL构建与同步.txt) | 3022–3119 | `SKY_TSL_CACHE` 3025、`buildSkyTSLNodes` 3026、`syncSkyTSLUniforms` 3107 |
| [MOD_06_05 · 路灯光斑TSL顶点与截光](parts/08_MOD_06_渲染与材质/MOD_06_05_路灯光斑TSL顶点与截光.txt) | 3120–3141 | `buildLampSpriteBillboard` 3122 |
| [MOD_06_06 · 湿路参数与共用GLSL](parts/08_MOD_06_渲染与材质/MOD_06_06_湿路参数与共用GLSL.txt) | 3142–3270 | `ROAD_SHADER_UNIFORMS` 3142、`GROUND_COMMON_GLSL` 3184 |
| [MOD_06_07 · 路面湿反射TSL](parts/08_MOD_06_渲染与材质/MOD_06_07_路面湿反射TSL.txt) | 3271–3740 | `ROAD_TSL_CACHE` 3275、`buildRoadTSLNodes` 3276、`syncRoadTSLUniforms` 3719 |
| [MOD_06_08 · 海面碎光TSL](parts/08_MOD_06_渲染与材质/MOD_06_08_海面碎光TSL.txt) | 3741–3790 | `RIVER_TSL_CACHE` 3745、`buildRiverTSLNodes` 3746、`syncRiverTSLUniforms` 3782 |
| [MOD_06_09 · 人行道和港湾TSL](parts/08_MOD_06_渲染与材质/MOD_06_09_人行道和港湾TSL.txt) | 3791–3960 | `SIDEWALK_TSL_CACHE` 3799、`buildSidewalkTSLNodes` 3800、`BAY_TSL_CACHE` 3891、`buildBayTSLNodes` 3892 |
| [MOD_06_10 · 座舱照明与外饰染色TSL](parts/08_MOD_06_渲染与材质/MOD_06_10_座舱照明与外饰染色TSL.txt) | 3961–4183 | `CABIN_TSL_CACHE` 3967、`buildCabinTSLNodes` 3968、`cabinInject` 3994、`direct` 4142 |
| [MOD_06_11 · 立面湿滑与节点材质转换](parts/08_MOD_06_渲染与材质/MOD_06_11_立面湿滑与节点材质转换.txt) | 4184–4302 | `buildBldgTSLNodes` 4187、`lrToNodeMaterial` 4280 |
| [MOD_06_12 · 雨伞与树冠TSL](parts/08_MOD_06_渲染与材质/MOD_06_12_雨伞与树冠TSL.txt) | 4303–4378 | `UMB_FOLIAGE_TSL_CACHE` 4312、`buildUmbFoliageTSLNodes` 4313、`umbInject` 4324、`foliageInject` 4343 |
| [MOD_06_13 · 光源衰减与屏幕锐化TSL](parts/08_MOD_06_渲染与材质/MOD_06_13_光源衰减与屏幕锐化TSL.txt) | 4379–4436 | `LR_LEGACY_LIGHT_CLASSES` 4386、`lrAttachLegacyLightNode` 4387、`legacyAtten` 4394、`setupDirect` 4400 |
| [MOD_06_14 · 加色雾GLSL与湿路材质](parts/08_MOD_06_渲染与材质/MOD_06_14_加色雾GLSL与湿路材质.txt) | 4437–4809 | `ADDITIVE_FOG_FRAG_GLSL` 4437、`SHADER_HOOKS` 4446、`SHADER_HOOKS.installRoadWetShader` 4447、`nm.customProgramCacheKey` 4458 |
| [MOD_06_15 · 人行道湿滑材质](parts/08_MOD_06_渲染与材质/MOD_06_15_人行道湿滑材质.txt) | 4810–4927 | `SHADER_HOOKS.installSidewalkWetShader` 4811、`nm.customProgramCacheKey` 4821、`mat.customProgramCacheKey` 4831、`mat.onBeforeCompile` 4832 |
| [MOD_06_16 · 座舱与外饰着色器](parts/08_MOD_06_渲染与材质/MOD_06_16_座舱与外饰着色器.txt) | 4928–5159 | `SHADER_HOOKS.installCabinInteriorShader` 4929、`nm.setupLightingModel` 4938、`mat.customProgramCacheKey` 4947、`mat.onBeforeCompile` 4948 |
| [MOD_06_17 · 建筑与伞面及树冠材质](parts/08_MOD_06_渲染与材质/MOD_06_17_建筑与伞面及树冠材质.txt) | 5160–5423 | `SHADER_HOOKS.installBuildingWetShader` 5161、`nm.setupLightingModel` 5173、`mat.customProgramCacheKey` 5184、`mat.onBeforeCompile` 5185 |
| [MOD_06_18 · 港湾湿滑与加色雾消隐](parts/08_MOD_06_渲染与材质/MOD_06_18_港湾湿滑与加色雾消隐.txt) | 5424–5561 | `SHADER_HOOKS.installBayWetShader` 5425、`nm.customProgramCacheKey` 5437、`mat.customProgramCacheKey` 5447、`mat.onBeforeCompile` 5448 |
| [MOD_06_19 · 夜色衰减与路面参数同步](parts/08_MOD_06_渲染与材质/MOD_06_19_夜色衰减与路面参数同步.txt) | 5562–5717 | `registerNightFadeMat` 5562、`syncRoadShaderUniforms` 5571 |
| [MOD_06_20 · 画布纹理与实例矩阵工具](parts/08_MOD_06_渲染与材质/MOD_06_20_画布纹理与实例矩阵工具.txt) | 5718–5882 | `mkTex` 5719、`mkDynTex` 5733、`mkSharpScreenTex` 5744、`mkSharpScreenMat` 5754 |
| [MOD_06_21 · 夜城环境贴图与平铺工具](parts/08_MOD_06_渲染与材质/MOD_06_21_夜城环境贴图与平铺工具.txt) | 5883–5974 | `buildNightCityEnvMap` 5883、`mkRepeatTex` 5961、`wrapRepeatCanvasTex` 5967 |
| [MOD_06_22 · 木饰金属与内饰纹理](parts/08_MOD_06_渲染与材质/MOD_06_22_木饰金属与内饰纹理.txt) | 5975–6174 | `createWoodTextures` 5975、`createBrushedMetalTexture` 6003、`createBrushedMetalRoughnessTex` 6010、`createLeatherRoughnessTex` 6017 |
| [MOD_06_23 · 墙面湿路与人行道及港湾贴图](parts/08_MOD_06_渲染与材质/MOD_06_23_墙面湿路与人行道及港湾贴图.txt) | 6175–6358 | `createWallNormalTexture` 6175、`createWetRoadTextures` 6192、`createSidewalkTextures` 6290、`createBayConcreteTextures` 6339 |
| [MOD_06_24 · 沿街建筑原型表](parts/08_MOD_06_渲染与材质/MOD_06_24_沿街建筑原型表.txt) | 6359–6509 | `BUILDING_TYPES` 6360、`createVerticalSignTex` 6498 |
| [MOD_06_25 · 商铺立面贴图](parts/08_MOD_06_渲染与材质/MOD_06_25_商铺立面贴图.txt) | 6510–6774 | `createShopfrontTexture` 6510 |
| [MOD_06_26 · 高层窗格与塔楼贴图](parts/08_MOD_06_渲染与材质/MOD_06_26_高层窗格与塔楼贴图.txt) | 6775–6996 | `createUpperTowerTexture` 6775 |
| [MOD_06_27 · 油站充电站与停车场纹理](parts/08_MOD_06_渲染与材质/MOD_06_27_油站充电站与停车场纹理.txt) | 6997–7205 | `createGasStationTexSet` 6998、`createEvCanopyTexSet` 7069、`createOpenLotTexSet` 7102、`makeHoarding` 7132 |
| [MOD_06_28 · 接触阴影与几何合批](parts/08_MOD_06_渲染与材质/MOD_06_28_接触阴影与几何合批.txt) | 7206–7395 | `addBlobShadow` 7206、`scaleBoxUVy` 7227、`collapseBoxFaceGroups` 7238、`freezeStaticSubtree` 7259 |

## 09 MOD_07_玻璃与水珠

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_07_01 · 雨滴高度与玻璃GLSL](parts/09_MOD_07_玻璃与水珠/MOD_07_01_雨滴高度与玻璃GLSL.txt) | 7396–7711 | `DROP_DOME_VERT` 7405、`DROP_DOME_FRAG` 7428、`GLASS_RAIN_VERT` 7442、`GLASS_RAIN_FRAG` 7450 |
| [MOD_07_02 · 水珠池与轨迹及雨刷物理](parts/09_MOD_07_玻璃与水珠/MOD_07_02_水珠池与轨迹及雨刷物理.txt) | 7712–8058 | `GLASS_SIM` 7713、`createGlassGpuLayer` 7718、`createGlassPool` 7762、`spawnGlassDrop` 7805 |
| [MOD_07_03 · 水珠打包与高度图渲染](parts/09_MOD_07_玻璃与水珠/MOD_07_03_水珠打包与高度图渲染.txt) | 8059–8177 | `packGlassPoolToGpu` 8060、`renderGlassRainHeightmaps` 8128 |
| [MOD_07_04 · 玻璃材质与雨滴初始化和逐帧同步](parts/09_MOD_07_玻璃与水珠/MOD_07_04_玻璃材质与雨滴初始化和逐帧同步.txt) | 8178–8355 | `createGpuGlassMaterial` 8179、`init3DGlassRain` 8225、`update3DGlassRain` 8270 |

## 10 MOD_08_驾驶舱建模

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_08_01 · 机位扫光与座舱材质](parts/10_MOD_08_驾驶舱建模/MOD_08_01_机位扫光与座舱材质.txt) | 8356–8497 | `rRectPath` 8361、`build3DCockpit` 8376、`fillRoundedRect` 8409、`makeSquircleGeo` 8416 |
| [MOD_08_02 · 引擎盖与仪表台和饰板](parts/10_MOD_08_驾驶舱建模/MOD_08_02_引擎盖与仪表台和饰板.txt) | 8498–8786 | `evalHood` 8503、`dashBumpFn` 8575、`dashRecessFn` 8582、`dashWrapFn` 8589 |
| [MOD_08_03 · 仪表投影与车机及实体按键](parts/10_MOD_08_驾驶舱建模/MOD_08_03_仪表投影与车机及实体按键.txt) | 8787–9032 | `mkSharpBtnTex` 8870、`drawAutoSymbol` 8905、`mkFaceBtn` 8994 |
| [MOD_08_04 · 中央通道与手刹和手机支架](parts/10_MOD_08_驾驶舱建模/MOD_08_04_中央通道与手刹和手机支架.txt) | 9033–9208 | — |
| [MOD_08_05 · 转向柱与方向盘](parts/10_MOD_08_驾驶舱建模/MOD_08_05_转向柱与方向盘.txt) | 9209–9375 | `buildSculptStalk` 9222、`makeTaperSpoke` 9256、`mkWheelPodTex` 9281、`shieldRad` 9322 |
| [MOD_08_06 · 车门窗框与玻璃](parts/10_MOD_08_驾驶舱建模/MOD_08_06_车门窗框与玻璃.txt) | 9376–9620 | `mkWinSwitch` 9454、`winTopY` 9484、`addRoofGrab` 9529 |
| [MOD_08_07 · 左右外后视镜总成](parts/10_MOD_08_驾驶舱建模/MOD_08_07_左右外后视镜总成.txt) | 9621–9835 | `evalMirrorContour` 9627、`buildMirrorShellGeo` 9638、`buildMirrorBezelGeo` 9670、`buildConformalShellPatch` 9709 |
| [MOD_08_08 · 前柱与顶棚天窗及阅读灯](parts/10_MOD_08_驾驶舱建模/MOD_08_08_前柱与顶棚天窗及阅读灯.txt) | 9836–10054 | `mkFrameGeo` 9990 |
| [MOD_08_09 · 内后视镜与三相机及前挡雨刷](parts/10_MOD_08_驾驶舱建模/MOD_08_09_内后视镜与三相机及前挡雨刷.txt) | 10055–10150 | `make3DWiper` 10118、`m4` 10122 |
| [MOD_08_10 · 座椅乘客与前灯及静态优化](parts/10_MOD_08_驾驶舱建模/MOD_08_10_座椅乘客与前灯及静态优化.txt) | 10151–10378 | `makeErgonomicSeat` 10152、`isInNoCastParent` 10300、`isUnderNoCast` 10355 |

## 11 MOD_09_屏幕与后视镜

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_09_01 · 仪表与抬头显示及手机切换](parts/11_MOD_09_屏幕与后视镜/MOD_09_01_仪表与抬头显示及手机切换.txt) | 10379–10656 | `updateClusterTexture` 10381、`drawModernWingBar` 10417、`updateHudTexture` 10562、`getActivePhoneModel` 10599 |
| [MOD_09_02 · 手机导航与道路绘制](parts/11_MOD_09_屏幕与后视镜/MOD_09_02_手机导航与道路绘制.txt) | 10657–11000 | `updatePhoneTexture` 10658、`drawNavMap` 10676、`zToY` 10678 |
| [MOD_09_03 · 导航横幅与手机界面](parts/11_MOD_09_屏幕与后视镜/MOD_09_03_导航横幅与手机界面.txt) | 11001–11153 | `drawNavBanner` 11002、`drawCard` 11077、`drawStatusCard` 11082、`drawCenterActionCard` 11089 |
| [MOD_09_04 · 中控触控与电台屏幕](parts/11_MOD_09_屏幕与后视镜/MOD_09_04_中控触控与电台屏幕.txt) | 11154–11365 | `resolveRadioScreenAction` 11155、`updateRadioTexture` 11191、`drawTileBox` 11200、`fmtMMSS` 11342 |
| [MOD_09_05 · 镜面材质与曝光同步](parts/11_MOD_09_屏幕与后视镜/MOD_09_05_镜面材质与曝光同步.txt) | 11366–11481 | `createRealMirrorMat` 11367、`syncMirrorShaderUniforms` 11453 |
| [MOD_09_06 · 三镜剔除与分帧渲染](parts/11_MOD_09_屏幕与后视镜/MOD_09_06_三镜剔除与分帧渲染.txt) | 11482–11727 | `_mirHide` 11494、`_mirHideArr` 11499、`_mirSetArrVis` 11503、`_mirRestoreAll` 11507 |

## 12 MOD_10_世界构建

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_10_01 · 港湾与停车区](parts/12_MOD_10_世界构建/MOD_10_01_港湾与停车区.txt) | 11728–11955 | `createTrapezoidBayObject` 11729、`makeApronGeo` 11740、`btGeo` 11820、`addStud` 11888 |
| [MOD_10_02 · 龙门架与导航标牌](parts/12_MOD_10_世界构建/MOD_10_02_龙门架与导航标牌.txt) | 11956–12113 | `createHighwayGantryObject` 11957、`m4` 11962、`updateHighwayGantrySign` 12013、`drawDownArrow` 12042 |
| [MOD_10_03 · 特殊地块和服务设施](parts/12_MOD_10_世界构建/MOD_10_03_特殊地块和服务设施.txt) | 12114–12480 | `_bldgMat4` 12114、`_addMergedStatic` 12119、`_buildGasStation` 12129、`_buildEvSupercharger` 12243 |
| [MOD_10_04 · 沿街建筑建模](parts/12_MOD_10_世界构建/MOD_10_04_沿街建筑建模.txt) | 12481–12790 | `createDetailedBuilding` 12482、`makePlateTex` 12778、`makeTaxiTopTex` 12784 |
| [MOD_10_05 · 车灯光束与社会车辆共享几何](parts/12_MOD_10_世界构建/MOD_10_05_车灯光束与社会车辆共享几何.txt) | 12791–12988 | `createTaperedBeamTex` 12791、`getNpcShared` 12813、`getStations` 12817、`sampleSt` 12842 |
| [MOD_10_06 · 车灯光晕与车型零件](parts/12_MOD_10_世界构建/MOD_10_06_车灯光晕与车型零件.txt) | 12989–13238 | `makeNpcHaloMat` 12993、`nm.customProgramCacheKey` 13006、`m.customProgramCacheKey` 13011、`m.onBeforeCompile` 13012 |
| [MOD_10_07 · 社会车辆装配](parts/12_MOD_10_世界构建/MOD_10_07_社会车辆装配.txt) | 13239–13459 | `createDetailedNPC` 13240、`frontZAt` 13351、`rearZAt` 13388 |
| [MOD_10_08 · 行人与乘客建模](parts/12_MOD_10_世界构建/MOD_10_08_行人与乘客建模.txt) | 13460–13740 | `getHumanShared` 13460、`createSeatedPassenger` 13482、`sgGeo` 13485、`cWrap` 13487 |
| [MOD_10_09 · 候车亭与斑马线和信号灯](parts/12_MOD_10_世界构建/MOD_10_09_候车亭与斑马线和信号灯.txt) | 13741–14085 | `createStationObject` 13741、`setStationAppearance` 13811、`updateCrosswalkCountdownTex` 13821、`resetCrosswalkPed` 13840 |
| [MOD_10_10 · 隧道纹理与天幕](parts/12_MOD_10_世界构建/MOD_10_10_隧道纹理与天幕.txt) | 14086–14207 | `makeTunnelWallTex` 14091、`makeTunnelWallNormalTex` 14136、`makeTunnelVaultTex` 14155、`makeSkyDomeTex` 14182 |
| [MOD_10_11 · 隧道壳体与入口照明及实例池](parts/12_MOD_10_世界构建/MOD_10_11_隧道壳体与入口照明及实例池.txt) | 14208–14617 | `createTunnelObject` 14208、`trackGeo` 14215、`finish` 14239、`glassVaultMat.setupLightingModel` 14249 |
| [MOD_10_12 · 隧道配置与特殊路段排布](parts/12_MOD_10_世界构建/MOD_10_12_隧道配置与特殊路段排布.txt) | 14618–14804 | `configureTunnel` 14618、`placeSpecialSegment` 14737、`placeTunnel` 14795 |
| [MOD_10_13 · 跨海桥材质与海面](parts/12_MOD_10_世界构建/MOD_10_13_跨海桥材质与海面.txt) | 14805–14964 | `createCoastalBuildingFacadeTex` 14811、`createBridgeObject` 14841、`trackGeo` 14844、`riverMat.customProgramCacheKey` 14894 |
| [MOD_10_14 · 桥身主塔与悬索](parts/12_MOD_10_世界构建/MOD_10_14_桥身主塔与悬索.txt) | 14965–15147 | `makeBridgeBarrierGeo` 14986、`mkBrInst` 15027、`buildTowerMergedGeos` 15049、`pushBox` 15051 |
| [MOD_10_15 · 桥灯航标与海岸景物](parts/12_MOD_10_世界构建/MOD_10_15_桥灯航标与海岸景物.txt) | 15148–15387 | `makeApronEnd` 15241、`addCoastalLandmark` 15292 |
| [MOD_10_16 · 大桥配置与放置](parts/12_MOD_10_世界构建/MOD_10_16_大桥配置与放置.txt) | 15388–15508 | `configureBridge` 15388、`placeBridge` 15500 |

## 13 MOD_11_场景初始化

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_11_01 · 渲染器与上下文恢复](parts/13_MOD_11_场景初始化/MOD_11_01_渲染器与上下文恢复.txt) | 15509–15579 | `init3D` 15510 |
| [MOD_11_02 · 场景雾与公共材质](parts/13_MOD_11_场景初始化/MOD_11_02_场景雾与公共材质.txt) | 15580–15774 | — |
| [MOD_11_03 · 座舱挂载与天空云穹](parts/13_MOD_11_场景初始化/MOD_11_03_座舱挂载与天空云穹.txt) | 15775–15904 | `nm.customProgramCacheKey` 15804 |
| [MOD_11_04 · 道路与道牙及护栏](parts/13_MOD_11_场景初始化/MOD_11_04_道路与道牙及护栏.txt) | 15905–15988 | `prepDynInst` 15942 |
| [MOD_11_05 · 路灯实例与光斑和光池](parts/13_MOD_11_场景初始化/MOD_11_05_路灯实例与光斑和光池.txt) | 15989–16139 | `m4` 15993、`nm.customProgramCacheKey` 16056、`lampSpriteMat.customProgramCacheKey` 16064、`lampSpriteMat.onBeforeCompile` 16065 |
| [MOD_11_06 · 建筑材质与对象池](parts/13_MOD_11_场景初始化/MOD_11_06_建筑材质与对象池.txt) | 16140–16293 | — |
| [MOD_11_07 · 建筑槽位调度](parts/13_MOD_11_场景初始化/MOD_11_07_建筑槽位调度.txt) | 16294–16558 | `bldgSched.popFree` 16317、`bldgSched.pushFree` 16328、`bldgSched.pushRecent` 16336、`bldgSched.isOnCooldown` 16343 |
| [MOD_11_08 · 天际线与行道树](parts/13_MOD_11_场景初始化/MOD_11_08_天际线与行道树.txt) | 16559–16685 | `makeLimb` 16601、`m4` 16644 |
| [MOD_11_09 · 行人站台与桥隧和双向车流](parts/13_MOD_11_场景初始化/MOD_11_09_行人站台与桥隧和双向车流.txt) | 16686–16801 | — |
| [MOD_11_10 · 雨丝实例网格与经典着色器](parts/13_MOD_11_场景初始化/MOD_11_10_雨丝实例网格与经典着色器.txt) | 16802–17097 | — |
| [MOD_11_11 · 双层雨帘几何与材质](parts/13_MOD_11_场景初始化/MOD_11_11_双层雨帘几何与材质.txt) | 17098–17242 | `curtainMat.customProgramCacheKey` 17140 |
| [MOD_11_12 · 雨丝重置与画布尺寸](parts/13_MOD_11_场景初始化/MOD_11_12_雨丝重置与画布尺寸.txt) | 17243–17309 | `resetRainDrop` 17243、`rainSmoothstep` 17293、`resizeAll` 17299 |

## 14 MOD_12_游戏循环

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_12_01 · 任务选址与建筑同步和屏幕标记](parts/14_MOD_12_游戏循环/MOD_12_01_任务选址与建筑同步和屏幕标记.txt) | 17310–17468 | `randomCrosswalkDist` 17315、`randomRideDist` 17323、`randomNextPickupOffset` 17324、`randomNextBayOffset` 17325 |
| [MOD_12_02 · 跟车变道与鸣笛让行](parts/14_MOD_12_游戏循环/MOD_12_02_跟车变道与鸣笛让行.txt) | 17469–17767 | `assignNpcDriverProfile` 17475、`assignOncomingProfile` 17513、`calcNpcFollowSpeed` 17532、`stepNpcLongitudinal` 17549 |
| [MOD_12_03 · 驾驶动力与制动转向](parts/14_MOD_12_游戏循环/MOD_12_03_驾驶动力与制动转向.txt) | 17768–18017 | `GEAR_LOW` 17768、`GEAR_HIGH` 17769、`GEAR_UP_NORM` 17770、`GEAR_DOWN_NORM` 17771 |
| [MOD_12_04 · 挡位油耗与前挡雾及桥隧过渡](parts/14_MOD_12_游戏循环/MOD_12_04_挡位油耗与前挡雾及桥隧过渡.txt) | 18018–18271 | — |
| [MOD_12_05 · 车身姿态与相机和车窗](parts/14_MOD_12_游戏循环/MOD_12_05_车身姿态与相机和车窗.txt) | 18272–18422 | — |
| [MOD_12_06 · 道路滚动与动态路灯](parts/14_MOD_12_游戏循环/MOD_12_06_道路滚动与动态路灯.txt) | 18423–18607 | `stepWorldAndTraffic` 18424 |
| [MOD_12_07 · 建筑队列与裁剪](parts/14_MOD_12_游戏循环/MOD_12_07_建筑队列与裁剪.txt) | 18608–18771 | — |
| [MOD_12_08 · 港湾路口与行人更新](parts/14_MOD_12_游戏循环/MOD_12_08_港湾路口与行人更新.txt) | 18772–18995 | — |
| [MOD_12_09 · 雾隐距离与对向车流](parts/14_MOD_12_游戏循环/MOD_12_09_雾隐距离与对向车流.txt) | 18996–19161 | — |
| [MOD_12_10 · 同向跟车与变道及车辆循环](parts/14_MOD_12_游戏循环/MOD_12_10_同向跟车与变道及车辆循环.txt) | 19162–19651 | — |
| [MOD_12_11 · 路牌与轮胎水雾及座舱扫光](parts/14_MOD_12_游戏循环/MOD_12_11_路牌与轮胎水雾及座舱扫光.txt) | 19652–19842 | — |
| [MOD_12_12 · 站台与乘客订单推进](parts/14_MOD_12_游戏循环/MOD_12_12_站台与乘客订单推进.txt) | 19843–19910 | — |
| [MOD_12_13 · 雨丝与乘客动画及雨刷灯光](parts/14_MOD_12_游戏循环/MOD_12_13_雨丝与乘客动画及雨刷灯光.txt) | 19911–20090 | `stepAtmosphereAndLighting` 19912 |
| [MOD_12_14 · 时钟与天气插值和闪电及场景雾](parts/14_MOD_12_游戏循环/MOD_12_14_时钟与天气插值和闪电及场景雾.txt) | 20091–20263 | — |
| [MOD_12_15 · 天穹雨帘与雨丝及灯光同步](parts/14_MOD_12_游戏循环/MOD_12_15_天穹雨帘与雨丝及灯光同步.txt) | 20264–20396 | — |
| [MOD_12_16 · 座舱玻璃与屏幕更新及总调度](parts/14_MOD_12_游戏循环/MOD_12_16_座舱玻璃与屏幕更新及总调度.txt) | 20397–20578 | `stepCabinAndScreens` 20398、`update` 20568 |

## 15 MOD_13_交互与启动

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_13_01 · 座舱氛围灯与操作映射](parts/15_MOD_13_交互与启动/MOD_13_01_座舱氛围灯与操作映射.txt) | 20579–20796 | `AMBIENT_THEMES` 20589、`CABIN_FADE` 20597、`tickCabinFade` 20598、`applyCabinLighting` 20611 |
| [MOD_13_02 · 点击射线与拖动和输入复位](parts/15_MOD_13_交互与启动/MOD_13_02_点击射线与拖动和输入复位.txt) | 20797–20913 | `pick3DActionAt` 20797、`endCanvasDrag` 20830、`setGamePaused` 20855、`releaseAllInputs` 20868 |
| [MOD_13_03 · 前车雷达与天气档位切换](parts/15_MOD_13_交互与启动/MOD_13_03_前车雷达与天气档位切换.txt) | 20914–21067 | `syncTopBarOverlap` 20914、`closeWeatherBar` 20919、`closeRadarBar` 20924、`getAebCurSpeedBaseDist` 20930 |
| [MOD_13_04 · 音效巡航与出车和手机选择](parts/15_MOD_13_交互与启动/MOD_13_04_音效巡航与出车和手机选择.txt) | 21068–21248 | `toggleScreenSound` 21068、`toggleCruise` 21083、`reqFull` 21102、`syncPhoneDispatchBtn` 21119 |
| [MOD_13_05 · 接单开关与夜班及键盘输入](parts/15_MOD_13_交互与启动/MOD_13_05_接单开关与夜班及键盘输入.txt) | 21249–21327 | — |
| [MOD_13_06 · 存档载入与场景预热](parts/15_MOD_13_交互与启动/MOD_13_06_存档载入与场景预热.txt) | 21328–21514 | `onThreeReady` 21328 |
| [MOD_13_07 · 帧率闸门与动态分辨率](parts/15_MOD_13_交互与启动/MOD_13_07_帧率闸门与动态分辨率.txt) | 21515–21620 | `loop` 21515 |
| [MOD_13_08 · 更新与多遍渲染及卡顿记录](parts/15_MOD_13_交互与启动/MOD_13_08_更新与多遍渲染及卡顿记录.txt) | 21621–21733 | — |

## 16 MOD_14_诊断与复现

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [MOD_14_01 · 光源路段与车流诊断](parts/16_MOD_14_诊断与复现/MOD_14_01_光源路段与车流诊断.txt) | 21734–21872 | `initDiagSystem` 21740、`f1` 21742、`f2` 21743、`f3` 21744 |
| [MOD_14_02 · 帧耗时与诊断注册表](parts/16_MOD_14_诊断与复现/MOD_14_02_帧耗时与诊断注册表.txt) | 21873–22028 | `DIAG.recordStutter` 21874、`D.frameStats` 21889、`D.framePercentiles` 21902、`D.frameBuckets` 21916 |
| [MOD_14_03 · 场景辅助线框](parts/16_MOD_14_诊断与复现/MOD_14_03_场景辅助线框.txt) | 22029–22164 | `ensureWirePool` 22030、`mkLineMat` 22039、`mkWireMat` 22040、`mkLM` 22082 |
| [MOD_14_04 · 着色器巡检与错误报告](parts/16_MOD_14_诊断与复现/MOD_14_04_着色器巡检与错误报告.txt) | 22165–22227 | `DIAG.checkShaderPrograms` 22166、`DIAG.tripNaN` 22189、`DIAG.buildReportText` 22198、`DIAG.buildErrorPacket` 22225 |
| [MOD_14_05 · 诊断面板与定格控制](parts/16_MOD_14_诊断与复现/MOD_14_05_诊断面板与定格控制.txt) | 22228–22366 | `syncTriggerBadge` 22242、`DIAG.refreshUI` 22247、`DIAG.setOpen` 22261、`DIAG.setMini` 22276 |
| [MOD_14_06 · 复现锁与定点截图及加载入口](parts/16_MOD_14_诊断与复现/MOD_14_06_复现锁与定点截图及加载入口.txt) | 22367–22469 | `window.LIGHTRAIN_SEED.value` 22369、`window.LIGHTRAIN_SEED.active` 22370、`window.LIGHTRAIN_SEED.calls` 22371、`window.LIGHTRAIN_SEED.reseed` 22373 |

## 17 END_页面结尾

| 分区 | C17 行号 | 入口示例 |
|---|---|---|
| [END_01 · 文档结束与尾部空行](parts/17_END_页面结尾/END_01_文档结束与尾部空行.txt) | 22470–22473 | — |
