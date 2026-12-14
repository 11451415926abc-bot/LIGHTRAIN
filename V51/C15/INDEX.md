# 灯雨 LIGHTRAIN · V51 C15 分区索引

`V51C15_灯雨LIGHTRAIN_画面修订试跑版.html`　·　131 个分区　·　22,191 行

行号按 C15 可运行 HTML 统计。分区按清单顺序拼接，TXT 中保留原换行，分区之间无需补换行。
同名调用位置由语法树匹配。跨分区函数可用 CSV 查起止位置。

[完整符号索引](符号索引.csv)　|　[更改与验收](../README.md)


## 01 PAGE_页面与启动界面

| 分区 | C15 行号 | 入口示例 |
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

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_00_01 · 版本与时钟及渲染开关](parts/02_MOD_00_版本和引擎加载/MOD_00_01_版本与时钟及渲染开关.txt) | 653–723 | `APP_VERSION` 657、`LEGACY_TIME` 661、`ANIM_WRAP` 665、`ANIM_TIME` 666 |
| [MOD_00_02 · 隧道门禁与恢复和反射试验](parts/02_MOD_00_版本和引擎加载/MOD_00_02_隧道门禁与恢复和反射试验.txt) | 724–842 | `PERF_GATE` 726、`PERF_GATE.register` 728、`PERF_GATE.tick` 729、`PERF_GATE.restoreAll` 739 |
| [MOD_00_03 · 刷新率采样与错误盾牌](parts/02_MOD_00_版本和引擎加载/MOD_00_03_刷新率采样与错误盾牌.txt) | 843–1011 | `_sampleRefreshHz` 850、`DIAG` 870、`DIAG.countImpact` 892、`DIAG.reportError` 925 |
| [MOD_00_04 · Three引擎多源加载](parts/02_MOD_00_版本和引擎加载/MOD_00_04_Three引擎多源加载.txt) | 1012–1078 | `THREE_CDNS` 1015、`setLoadProgress` 1022、`loadThree` 1031、`fetchText` 1041 |

## 03 MOD_01_驾驶配置与订单

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_01_01 · 驾驶常量与乘客订单生成](parts/03_MOD_01_驾驶配置与订单/MOD_01_01_驾驶常量与乘客订单生成.txt) | 1079–1168 | `CONFIG` 1083、`AEB_DETECT_TIERS` 1099、`STATIONS` 1106、`PASSENGER_POOL` 1111 |

## 04 MOD_02_手机与存档

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_02_01 · 手机型号与本地存档迁移](parts/04_MOD_02_手机与存档/MOD_02_01_手机型号与本地存档迁移.txt) | 1169–1245 | `PHONE_MODELS` 1173、`SAVE_KEY_V49` 1190、`STORAGE` 1191、`STORAGE.load` 1194 |

## 05 MOD_03_音频与电台

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_03_01 · 声音通道与合成初始化](parts/05_MOD_03_音频与电台/MOD_03_01_声音通道与合成初始化.txt) | 1246–1476 | `AUDIO` 1250、`AUDIO.setPaused` 1264、`AUDIO._makeStereoPinkBuf` 1282、`rand` 1288 |
| [MOD_03_02 · 雨声风噪与动力声更新](parts/05_MOD_03_音频与电台/MOD_03_02_雨声风噪与动力声更新.txt) | 1477–1561 | `AUDIO.update` 1477 |
| [MOD_03_03 · 鸣笛雨刷与车辆环境音效](parts/05_MOD_03_音频与电台/MOD_03_03_鸣笛雨刷与车辆环境音效.txt) | 1562–1752 | `AUDIO.playHorn` 1562、`AUDIO._playTone` 1577、`AUDIO.playClick` 1596、`AUDIO.playLock` 1600 |
| [MOD_03_04 · 车载音乐播放器](parts/05_MOD_03_音频与电台/MOD_03_04_车载音乐播放器.txt) | 1753–1863 | `RADIO_PLAYER` 1754、`RADIO_PLAYER._revokeBlobs` 1765、`RADIO_PLAYER._ensureEl` 1771、`RADIO_PLAYER.registerTracks` 1783 |

## 06 MOD_04_状态与环境

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_04_01 · 输入与驾驶状态](parts/06_MOD_04_状态与环境/MOD_04_01_输入与驾驶状态.txt) | 1864–1987 | `INPUT` 1868、`STATE` 1870 |
| [MOD_04_02 · 四档天气参数与插值字段](parts/06_MOD_04_状态与环境/MOD_04_02_四档天气参数与插值字段.txt) | 1988–2048 | `RAIN_CURTAIN_GAIN` 1989、`RAIN_CURTAIN_MIN_ALPHA` 1990、`WEATHER_PRESETS` 1992、`WEATHER_ENV_KEYS` 2043 |
| [MOD_04_03 · 街区预设与轮换](parts/06_MOD_04_状态与环境/MOD_04_03_街区预设与轮换.txt) | 2049–2139 | `DISTRICTS` 2050、`DISTRICT_ORDER` 2100、`DISTRICT_MGR` 2101、`DISTRICT_MGR.pickNextId` 2105 |
| [MOD_04_04 · 环境状态与区域判断](parts/06_MOD_04_状态与环境/MOD_04_04_环境状态与区域判断.txt) | 2140–2266 | `ENV` 2141、`LIGHTRAIN_ENV` 2205、`LIGHTRAIN_ENV.getWeather` 2206、`LIGHTRAIN_ENV.listWeathers` 2207 |

## 07 MOD_05_界面更新

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_05_01 · HUD与夜班统计](parts/07_MOD_05_界面更新/MOD_05_01_HUD与夜班统计.txt) | 2267–2340 | `UI` 2271、`UI.toast` 2279、`UI._syncHUD` 2286、`UI.updateHUD` 2304 |

## 08 MOD_06_渲染与材质

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_06_01 · 场景对象与渲染管线](parts/08_MOD_06_渲染与材质/MOD_06_01_场景对象与渲染管线.txt) | 2341–2500 | `RAIN_COUNT` 2353、`MIRROR_RT` 2360、`GLASS_GPU` 2364、`GLASS_RAIN_UNIFORMS` 2366 |
| [MOD_06_02 · 座舱雨丝天穹及雨帘参数](parts/08_MOD_06_渲染与材质/MOD_06_02_座舱雨丝天穹及雨帘参数.txt) | 2501–2576 | `CABIN_SHADER_UNIFORMS` 2502、`RAIN_SHADER_UNIFORMS` 2523、`SKY_SHADER_UNIFORMS` 2551、`CURTAIN_SHADER_UNIFORMS` 2563 |
| [MOD_06_02a · 雨丝TSL与隧道出口渐现](parts/08_MOD_06_渲染与材质/MOD_06_02a_雨丝TSL与隧道出口渐现.txt) | 2577–2715 | `createRainStreakMaterial` 2579、`scalar` 2583、`square` 2599 |
| [MOD_06_03 · 雨帘TSL构建与同步](parts/08_MOD_06_渲染与材质/MOD_06_03_雨帘TSL构建与同步.txt) | 2716–2799 | `CURTAIN_TSL_CACHE` 2719、`buildCurtainTSLNodes` 2720、`syncCurtainTSLUniforms` 2788 |
| [MOD_06_04 · 天穹TSL构建与同步](parts/08_MOD_06_渲染与材质/MOD_06_04_天穹TSL构建与同步.txt) | 2800–2897 | `SKY_TSL_CACHE` 2803、`buildSkyTSLNodes` 2804、`syncSkyTSLUniforms` 2885 |
| [MOD_06_05 · 路灯光斑TSL顶点与截光](parts/08_MOD_06_渲染与材质/MOD_06_05_路灯光斑TSL顶点与截光.txt) | 2898–2919 | `buildLampSpriteBillboard` 2900 |
| [MOD_06_06 · 湿路参数与共用GLSL](parts/08_MOD_06_渲染与材质/MOD_06_06_湿路参数与共用GLSL.txt) | 2920–3048 | `ROAD_SHADER_UNIFORMS` 2920、`GROUND_COMMON_GLSL` 2962 |
| [MOD_06_07 · 路面湿反射TSL](parts/08_MOD_06_渲染与材质/MOD_06_07_路面湿反射TSL.txt) | 3049–3466 | `ROAD_TSL_CACHE` 3053、`buildRoadTSLNodes` 3054、`syncRoadTSLUniforms` 3451 |
| [MOD_06_08 · 海面碎光TSL](parts/08_MOD_06_渲染与材质/MOD_06_08_海面碎光TSL.txt) | 3467–3516 | `RIVER_TSL_CACHE` 3471、`buildRiverTSLNodes` 3472、`syncRiverTSLUniforms` 3508 |
| [MOD_06_09 · 人行道和港湾TSL](parts/08_MOD_06_渲染与材质/MOD_06_09_人行道和港湾TSL.txt) | 3517–3686 | `SIDEWALK_TSL_CACHE` 3525、`buildSidewalkTSLNodes` 3526、`BAY_TSL_CACHE` 3617、`buildBayTSLNodes` 3618 |
| [MOD_06_10 · 座舱照明与外饰染色TSL](parts/08_MOD_06_渲染与材质/MOD_06_10_座舱照明与外饰染色TSL.txt) | 3687–3909 | `CABIN_TSL_CACHE` 3693、`buildCabinTSLNodes` 3694、`cabinInject` 3720、`direct` 3868 |
| [MOD_06_11 · 立面湿滑与节点材质转换](parts/08_MOD_06_渲染与材质/MOD_06_11_立面湿滑与节点材质转换.txt) | 3910–4028 | `buildBldgTSLNodes` 3913、`lrToNodeMaterial` 4006 |
| [MOD_06_12 · 雨伞与树冠TSL](parts/08_MOD_06_渲染与材质/MOD_06_12_雨伞与树冠TSL.txt) | 4029–4104 | `UMB_FOLIAGE_TSL_CACHE` 4038、`buildUmbFoliageTSLNodes` 4039、`umbInject` 4050、`foliageInject` 4069 |
| [MOD_06_13 · 光源衰减与屏幕锐化TSL](parts/08_MOD_06_渲染与材质/MOD_06_13_光源衰减与屏幕锐化TSL.txt) | 4105–4162 | `LR_LEGACY_LIGHT_CLASSES` 4112、`lrAttachLegacyLightNode` 4113、`legacyAtten` 4120、`setupDirect` 4126 |
| [MOD_06_14 · 加色雾GLSL与湿路材质](parts/08_MOD_06_渲染与材质/MOD_06_14_加色雾GLSL与湿路材质.txt) | 4163–4531 | `ADDITIVE_FOG_FRAG_GLSL` 4163、`SHADER_HOOKS` 4172、`SHADER_HOOKS.installRoadWetShader` 4173、`nm.customProgramCacheKey` 4184 |
| [MOD_06_15 · 人行道湿滑材质](parts/08_MOD_06_渲染与材质/MOD_06_15_人行道湿滑材质.txt) | 4532–4649 | `SHADER_HOOKS.installSidewalkWetShader` 4533、`nm.customProgramCacheKey` 4543、`mat.customProgramCacheKey` 4553、`mat.onBeforeCompile` 4554 |
| [MOD_06_16 · 座舱与外饰着色器](parts/08_MOD_06_渲染与材质/MOD_06_16_座舱与外饰着色器.txt) | 4650–4881 | `SHADER_HOOKS.installCabinInteriorShader` 4651、`nm.setupLightingModel` 4660、`mat.customProgramCacheKey` 4669、`mat.onBeforeCompile` 4670 |
| [MOD_06_17 · 建筑与伞面及树冠材质](parts/08_MOD_06_渲染与材质/MOD_06_17_建筑与伞面及树冠材质.txt) | 4882–5145 | `SHADER_HOOKS.installBuildingWetShader` 4883、`nm.setupLightingModel` 4895、`mat.customProgramCacheKey` 4906、`mat.onBeforeCompile` 4907 |
| [MOD_06_18 · 港湾湿滑与加色雾消隐](parts/08_MOD_06_渲染与材质/MOD_06_18_港湾湿滑与加色雾消隐.txt) | 5146–5283 | `SHADER_HOOKS.installBayWetShader` 5147、`nm.customProgramCacheKey` 5159、`mat.customProgramCacheKey` 5169、`mat.onBeforeCompile` 5170 |
| [MOD_06_19 · 夜色衰减与路面参数同步](parts/08_MOD_06_渲染与材质/MOD_06_19_夜色衰减与路面参数同步.txt) | 5284–5438 | `registerNightFadeMat` 5284、`syncRoadShaderUniforms` 5293 |
| [MOD_06_20 · 画布纹理与实例矩阵工具](parts/08_MOD_06_渲染与材质/MOD_06_20_画布纹理与实例矩阵工具.txt) | 5439–5603 | `mkTex` 5440、`mkDynTex` 5454、`mkSharpScreenTex` 5465、`mkSharpScreenMat` 5475 |
| [MOD_06_21 · 夜城环境贴图与平铺工具](parts/08_MOD_06_渲染与材质/MOD_06_21_夜城环境贴图与平铺工具.txt) | 5604–5695 | `buildNightCityEnvMap` 5604、`mkRepeatTex` 5682、`wrapRepeatCanvasTex` 5688 |
| [MOD_06_22 · 木饰金属与内饰纹理](parts/08_MOD_06_渲染与材质/MOD_06_22_木饰金属与内饰纹理.txt) | 5696–5895 | `createWoodTextures` 5696、`createBrushedMetalTexture` 5724、`createBrushedMetalRoughnessTex` 5731、`createLeatherRoughnessTex` 5738 |
| [MOD_06_23 · 墙面湿路与人行道及港湾贴图](parts/08_MOD_06_渲染与材质/MOD_06_23_墙面湿路与人行道及港湾贴图.txt) | 5896–6079 | `createWallNormalTexture` 5896、`createWetRoadTextures` 5913、`createSidewalkTextures` 6011、`createBayConcreteTextures` 6060 |
| [MOD_06_24 · 沿街建筑原型表](parts/08_MOD_06_渲染与材质/MOD_06_24_沿街建筑原型表.txt) | 6080–6230 | `BUILDING_TYPES` 6081、`createVerticalSignTex` 6219 |
| [MOD_06_25 · 商铺立面贴图](parts/08_MOD_06_渲染与材质/MOD_06_25_商铺立面贴图.txt) | 6231–6495 | `createShopfrontTexture` 6231 |
| [MOD_06_26 · 高层窗格与塔楼贴图](parts/08_MOD_06_渲染与材质/MOD_06_26_高层窗格与塔楼贴图.txt) | 6496–6717 | `createUpperTowerTexture` 6496 |
| [MOD_06_27 · 油站充电站与停车场纹理](parts/08_MOD_06_渲染与材质/MOD_06_27_油站充电站与停车场纹理.txt) | 6718–6926 | `createGasStationTexSet` 6719、`createEvCanopyTexSet` 6790、`createOpenLotTexSet` 6823、`makeHoarding` 6853 |
| [MOD_06_28 · 接触阴影与几何合批](parts/08_MOD_06_渲染与材质/MOD_06_28_接触阴影与几何合批.txt) | 6927–7116 | `addBlobShadow` 6927、`scaleBoxUVy` 6948、`collapseBoxFaceGroups` 6959、`freezeStaticSubtree` 6980 |

## 09 MOD_07_玻璃与水珠

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_07_01 · 雨滴高度与玻璃GLSL](parts/09_MOD_07_玻璃与水珠/MOD_07_01_雨滴高度与玻璃GLSL.txt) | 7117–7432 | `DROP_DOME_VERT` 7126、`DROP_DOME_FRAG` 7149、`GLASS_RAIN_VERT` 7163、`GLASS_RAIN_FRAG` 7171 |
| [MOD_07_02 · 水珠池与轨迹及雨刷物理](parts/09_MOD_07_玻璃与水珠/MOD_07_02_水珠池与轨迹及雨刷物理.txt) | 7433–7779 | `GLASS_SIM` 7434、`createGlassGpuLayer` 7439、`createGlassPool` 7483、`spawnGlassDrop` 7526 |
| [MOD_07_03 · 水珠打包与高度图渲染](parts/09_MOD_07_玻璃与水珠/MOD_07_03_水珠打包与高度图渲染.txt) | 7780–7898 | `packGlassPoolToGpu` 7781、`renderGlassRainHeightmaps` 7849 |
| [MOD_07_04 · 玻璃材质与雨滴初始化和逐帧同步](parts/09_MOD_07_玻璃与水珠/MOD_07_04_玻璃材质与雨滴初始化和逐帧同步.txt) | 7899–8076 | `createGpuGlassMaterial` 7900、`init3DGlassRain` 7946、`update3DGlassRain` 7991 |

## 10 MOD_08_驾驶舱建模

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_08_01 · 机位扫光与座舱材质](parts/10_MOD_08_驾驶舱建模/MOD_08_01_机位扫光与座舱材质.txt) | 8077–8218 | `rRectPath` 8082、`build3DCockpit` 8097、`fillRoundedRect` 8130、`makeSquircleGeo` 8137 |
| [MOD_08_02 · 引擎盖与仪表台和饰板](parts/10_MOD_08_驾驶舱建模/MOD_08_02_引擎盖与仪表台和饰板.txt) | 8219–8507 | `evalHood` 8224、`dashBumpFn` 8296、`dashRecessFn` 8303、`dashWrapFn` 8310 |
| [MOD_08_03 · 仪表投影与车机及实体按键](parts/10_MOD_08_驾驶舱建模/MOD_08_03_仪表投影与车机及实体按键.txt) | 8508–8753 | `mkSharpBtnTex` 8591、`drawAutoSymbol` 8626、`mkFaceBtn` 8715 |
| [MOD_08_04 · 中央通道与手刹和手机支架](parts/10_MOD_08_驾驶舱建模/MOD_08_04_中央通道与手刹和手机支架.txt) | 8754–8929 | — |
| [MOD_08_05 · 转向柱与方向盘](parts/10_MOD_08_驾驶舱建模/MOD_08_05_转向柱与方向盘.txt) | 8930–9096 | `buildSculptStalk` 8943、`makeTaperSpoke` 8977、`mkWheelPodTex` 9002、`shieldRad` 9043 |
| [MOD_08_06 · 车门窗框与玻璃](parts/10_MOD_08_驾驶舱建模/MOD_08_06_车门窗框与玻璃.txt) | 9097–9341 | `mkWinSwitch` 9175、`winTopY` 9205、`addRoofGrab` 9250 |
| [MOD_08_07 · 左右外后视镜总成](parts/10_MOD_08_驾驶舱建模/MOD_08_07_左右外后视镜总成.txt) | 9342–9556 | `evalMirrorContour` 9348、`buildMirrorShellGeo` 9359、`buildMirrorBezelGeo` 9391、`buildConformalShellPatch` 9430 |
| [MOD_08_08 · 前柱与顶棚天窗及阅读灯](parts/10_MOD_08_驾驶舱建模/MOD_08_08_前柱与顶棚天窗及阅读灯.txt) | 9557–9775 | `mkFrameGeo` 9711 |
| [MOD_08_09 · 内后视镜与三相机及前挡雨刷](parts/10_MOD_08_驾驶舱建模/MOD_08_09_内后视镜与三相机及前挡雨刷.txt) | 9776–9871 | `make3DWiper` 9839、`m4` 9843 |
| [MOD_08_10 · 座椅乘客与前灯及静态优化](parts/10_MOD_08_驾驶舱建模/MOD_08_10_座椅乘客与前灯及静态优化.txt) | 9872–10099 | `makeErgonomicSeat` 9873、`isInNoCastParent` 10021、`isUnderNoCast` 10076 |

## 11 MOD_09_屏幕与后视镜

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_09_01 · 仪表与抬头显示及手机切换](parts/11_MOD_09_屏幕与后视镜/MOD_09_01_仪表与抬头显示及手机切换.txt) | 10100–10377 | `updateClusterTexture` 10102、`drawModernWingBar` 10138、`updateHudTexture` 10283、`getActivePhoneModel` 10320 |
| [MOD_09_02 · 手机导航与道路绘制](parts/11_MOD_09_屏幕与后视镜/MOD_09_02_手机导航与道路绘制.txt) | 10378–10721 | `updatePhoneTexture` 10379、`drawNavMap` 10397、`zToY` 10399 |
| [MOD_09_03 · 导航横幅与手机界面](parts/11_MOD_09_屏幕与后视镜/MOD_09_03_导航横幅与手机界面.txt) | 10722–10874 | `drawNavBanner` 10723、`drawCard` 10798、`drawStatusCard` 10803、`drawCenterActionCard` 10810 |
| [MOD_09_04 · 中控触控与电台屏幕](parts/11_MOD_09_屏幕与后视镜/MOD_09_04_中控触控与电台屏幕.txt) | 10875–11086 | `resolveRadioScreenAction` 10876、`updateRadioTexture` 10912、`drawTileBox` 10921、`fmtMMSS` 11063 |
| [MOD_09_05 · 镜面材质与曝光同步](parts/11_MOD_09_屏幕与后视镜/MOD_09_05_镜面材质与曝光同步.txt) | 11087–11202 | `createRealMirrorMat` 11088、`syncMirrorShaderUniforms` 11174 |
| [MOD_09_06 · 三镜剔除与分帧渲染](parts/11_MOD_09_屏幕与后视镜/MOD_09_06_三镜剔除与分帧渲染.txt) | 11203–11448 | `_mirHide` 11215、`_mirHideArr` 11220、`_mirSetArrVis` 11224、`_mirRestoreAll` 11228 |

## 12 MOD_10_世界构建

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_10_01 · 港湾与停车区](parts/12_MOD_10_世界构建/MOD_10_01_港湾与停车区.txt) | 11449–11676 | `createTrapezoidBayObject` 11450、`makeApronGeo` 11461、`btGeo` 11541、`addStud` 11609 |
| [MOD_10_02 · 龙门架与导航标牌](parts/12_MOD_10_世界构建/MOD_10_02_龙门架与导航标牌.txt) | 11677–11834 | `createHighwayGantryObject` 11678、`m4` 11683、`updateHighwayGantrySign` 11734、`drawDownArrow` 11763 |
| [MOD_10_03 · 特殊地块和服务设施](parts/12_MOD_10_世界构建/MOD_10_03_特殊地块和服务设施.txt) | 11835–12201 | `_bldgMat4` 11835、`_addMergedStatic` 11840、`_buildGasStation` 11850、`_buildEvSupercharger` 11964 |
| [MOD_10_04 · 沿街建筑建模](parts/12_MOD_10_世界构建/MOD_10_04_沿街建筑建模.txt) | 12202–12511 | `createDetailedBuilding` 12203、`makePlateTex` 12499、`makeTaxiTopTex` 12505 |
| [MOD_10_05 · 车灯光束与社会车辆共享几何](parts/12_MOD_10_世界构建/MOD_10_05_车灯光束与社会车辆共享几何.txt) | 12512–12709 | `createTaperedBeamTex` 12512、`getNpcShared` 12534、`getStations` 12538、`sampleSt` 12563 |
| [MOD_10_06 · 车灯光晕与车型零件](parts/12_MOD_10_世界构建/MOD_10_06_车灯光晕与车型零件.txt) | 12710–12959 | `makeNpcHaloMat` 12714、`nm.customProgramCacheKey` 12727、`m.customProgramCacheKey` 12732、`m.onBeforeCompile` 12733 |
| [MOD_10_07 · 社会车辆装配](parts/12_MOD_10_世界构建/MOD_10_07_社会车辆装配.txt) | 12960–13180 | `createDetailedNPC` 12961、`frontZAt` 13072、`rearZAt` 13109 |
| [MOD_10_08 · 行人与乘客建模](parts/12_MOD_10_世界构建/MOD_10_08_行人与乘客建模.txt) | 13181–13461 | `getHumanShared` 13181、`createSeatedPassenger` 13203、`sgGeo` 13206、`cWrap` 13208 |
| [MOD_10_09 · 候车亭与斑马线和信号灯](parts/12_MOD_10_世界构建/MOD_10_09_候车亭与斑马线和信号灯.txt) | 13462–13806 | `createStationObject` 13462、`setStationAppearance` 13532、`updateCrosswalkCountdownTex` 13542、`resetCrosswalkPed` 13561 |
| [MOD_10_10 · 隧道纹理与天幕](parts/12_MOD_10_世界构建/MOD_10_10_隧道纹理与天幕.txt) | 13807–13928 | `makeTunnelWallTex` 13812、`makeTunnelWallNormalTex` 13857、`makeTunnelVaultTex` 13876、`makeSkyDomeTex` 13903 |
| [MOD_10_11 · 隧道壳体与入口照明及实例池](parts/12_MOD_10_世界构建/MOD_10_11_隧道壳体与入口照明及实例池.txt) | 13929–14338 | `createTunnelObject` 13929、`trackGeo` 13936、`finish` 13960、`glassVaultMat.setupLightingModel` 13970 |
| [MOD_10_12 · 隧道配置与特殊路段排布](parts/12_MOD_10_世界构建/MOD_10_12_隧道配置与特殊路段排布.txt) | 14339–14525 | `configureTunnel` 14339、`placeSpecialSegment` 14458、`placeTunnel` 14516 |
| [MOD_10_13 · 跨海桥材质与海面](parts/12_MOD_10_世界构建/MOD_10_13_跨海桥材质与海面.txt) | 14526–14685 | `createCoastalBuildingFacadeTex` 14532、`createBridgeObject` 14562、`trackGeo` 14565、`riverMat.customProgramCacheKey` 14615 |
| [MOD_10_14 · 桥身主塔与悬索](parts/12_MOD_10_世界构建/MOD_10_14_桥身主塔与悬索.txt) | 14686–14868 | `makeBridgeBarrierGeo` 14707、`mkBrInst` 14748、`buildTowerMergedGeos` 14770、`pushBox` 14772 |
| [MOD_10_15 · 桥灯航标与海岸景物](parts/12_MOD_10_世界构建/MOD_10_15_桥灯航标与海岸景物.txt) | 14869–15108 | `makeApronEnd` 14962、`addCoastalLandmark` 15013 |
| [MOD_10_16 · 大桥配置与放置](parts/12_MOD_10_世界构建/MOD_10_16_大桥配置与放置.txt) | 15109–15229 | `configureBridge` 15109、`placeBridge` 15221 |

## 13 MOD_11_场景初始化

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_11_01 · 渲染器与上下文恢复](parts/13_MOD_11_场景初始化/MOD_11_01_渲染器与上下文恢复.txt) | 15230–15300 | `init3D` 15231 |
| [MOD_11_02 · 场景雾与公共材质](parts/13_MOD_11_场景初始化/MOD_11_02_场景雾与公共材质.txt) | 15301–15495 | — |
| [MOD_11_03 · 座舱挂载与天空云穹](parts/13_MOD_11_场景初始化/MOD_11_03_座舱挂载与天空云穹.txt) | 15496–15625 | `nm.customProgramCacheKey` 15525 |
| [MOD_11_04 · 道路与道牙及护栏](parts/13_MOD_11_场景初始化/MOD_11_04_道路与道牙及护栏.txt) | 15626–15709 | `prepDynInst` 15663 |
| [MOD_11_05 · 路灯实例与光斑和光池](parts/13_MOD_11_场景初始化/MOD_11_05_路灯实例与光斑和光池.txt) | 15710–15860 | `m4` 15714、`nm.customProgramCacheKey` 15777、`lampSpriteMat.customProgramCacheKey` 15785、`lampSpriteMat.onBeforeCompile` 15786 |
| [MOD_11_06 · 建筑材质与对象池](parts/13_MOD_11_场景初始化/MOD_11_06_建筑材质与对象池.txt) | 15861–16014 | — |
| [MOD_11_07 · 建筑槽位调度](parts/13_MOD_11_场景初始化/MOD_11_07_建筑槽位调度.txt) | 16015–16279 | `bldgSched.popFree` 16038、`bldgSched.pushFree` 16049、`bldgSched.pushRecent` 16057、`bldgSched.isOnCooldown` 16064 |
| [MOD_11_08 · 天际线与行道树](parts/13_MOD_11_场景初始化/MOD_11_08_天际线与行道树.txt) | 16280–16406 | `makeLimb` 16322、`m4` 16365 |
| [MOD_11_09 · 行人站台与桥隧和双向车流](parts/13_MOD_11_场景初始化/MOD_11_09_行人站台与桥隧和双向车流.txt) | 16407–16522 | — |
| [MOD_11_10 · 雨丝实例网格与经典着色器](parts/13_MOD_11_场景初始化/MOD_11_10_雨丝实例网格与经典着色器.txt) | 16523–16818 | — |
| [MOD_11_11 · 双层雨帘几何与材质](parts/13_MOD_11_场景初始化/MOD_11_11_双层雨帘几何与材质.txt) | 16819–16963 | `curtainMat.customProgramCacheKey` 16861 |
| [MOD_11_12 · 雨丝重置与画布尺寸](parts/13_MOD_11_场景初始化/MOD_11_12_雨丝重置与画布尺寸.txt) | 16964–17030 | `resetRainDrop` 16964、`rainSmoothstep` 17014、`resizeAll` 17020 |

## 14 MOD_12_游戏循环

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_12_01 · 任务选址与建筑同步和屏幕标记](parts/14_MOD_12_游戏循环/MOD_12_01_任务选址与建筑同步和屏幕标记.txt) | 17031–17189 | `randomCrosswalkDist` 17036、`randomRideDist` 17044、`randomNextPickupOffset` 17045、`randomNextBayOffset` 17046 |
| [MOD_12_02 · 跟车变道与鸣笛让行](parts/14_MOD_12_游戏循环/MOD_12_02_跟车变道与鸣笛让行.txt) | 17190–17488 | `assignNpcDriverProfile` 17196、`assignOncomingProfile` 17234、`calcNpcFollowSpeed` 17253、`stepNpcLongitudinal` 17270 |
| [MOD_12_03 · 驾驶动力与制动转向](parts/14_MOD_12_游戏循环/MOD_12_03_驾驶动力与制动转向.txt) | 17489–17738 | `GEAR_LOW` 17489、`GEAR_HIGH` 17490、`GEAR_UP_NORM` 17491、`GEAR_DOWN_NORM` 17492 |
| [MOD_12_04 · 挡位油耗与前挡雾及桥隧过渡](parts/14_MOD_12_游戏循环/MOD_12_04_挡位油耗与前挡雾及桥隧过渡.txt) | 17739–17992 | — |
| [MOD_12_05 · 车身姿态与相机和车窗](parts/14_MOD_12_游戏循环/MOD_12_05_车身姿态与相机和车窗.txt) | 17993–18143 | — |
| [MOD_12_06 · 道路滚动与动态路灯](parts/14_MOD_12_游戏循环/MOD_12_06_道路滚动与动态路灯.txt) | 18144–18325 | `stepWorldAndTraffic` 18145 |
| [MOD_12_07 · 建筑队列与裁剪](parts/14_MOD_12_游戏循环/MOD_12_07_建筑队列与裁剪.txt) | 18326–18489 | — |
| [MOD_12_08 · 港湾路口与行人更新](parts/14_MOD_12_游戏循环/MOD_12_08_港湾路口与行人更新.txt) | 18490–18713 | — |
| [MOD_12_09 · 雾隐距离与对向车流](parts/14_MOD_12_游戏循环/MOD_12_09_雾隐距离与对向车流.txt) | 18714–18879 | — |
| [MOD_12_10 · 同向跟车与变道及车辆循环](parts/14_MOD_12_游戏循环/MOD_12_10_同向跟车与变道及车辆循环.txt) | 18880–19369 | — |
| [MOD_12_11 · 路牌与轮胎水雾及座舱扫光](parts/14_MOD_12_游戏循环/MOD_12_11_路牌与轮胎水雾及座舱扫光.txt) | 19370–19560 | — |
| [MOD_12_12 · 站台与乘客订单推进](parts/14_MOD_12_游戏循环/MOD_12_12_站台与乘客订单推进.txt) | 19561–19628 | — |
| [MOD_12_13 · 雨丝与乘客动画及雨刷灯光](parts/14_MOD_12_游戏循环/MOD_12_13_雨丝与乘客动画及雨刷灯光.txt) | 19629–19808 | `stepAtmosphereAndLighting` 19630 |
| [MOD_12_14 · 时钟与天气插值和闪电及场景雾](parts/14_MOD_12_游戏循环/MOD_12_14_时钟与天气插值和闪电及场景雾.txt) | 19809–19981 | — |
| [MOD_12_15 · 天穹雨帘与雨丝及灯光同步](parts/14_MOD_12_游戏循环/MOD_12_15_天穹雨帘与雨丝及灯光同步.txt) | 19982–20114 | — |
| [MOD_12_16 · 座舱玻璃与屏幕更新及总调度](parts/14_MOD_12_游戏循环/MOD_12_16_座舱玻璃与屏幕更新及总调度.txt) | 20115–20296 | `stepCabinAndScreens` 20116、`update` 20286 |

## 15 MOD_13_交互与启动

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_13_01 · 座舱氛围灯与操作映射](parts/15_MOD_13_交互与启动/MOD_13_01_座舱氛围灯与操作映射.txt) | 20297–20514 | `AMBIENT_THEMES` 20307、`CABIN_FADE` 20315、`tickCabinFade` 20316、`applyCabinLighting` 20329 |
| [MOD_13_02 · 点击射线与拖动和输入复位](parts/15_MOD_13_交互与启动/MOD_13_02_点击射线与拖动和输入复位.txt) | 20515–20631 | `pick3DActionAt` 20515、`endCanvasDrag` 20548、`setGamePaused` 20573、`releaseAllInputs` 20586 |
| [MOD_13_03 · 前车雷达与天气档位切换](parts/15_MOD_13_交互与启动/MOD_13_03_前车雷达与天气档位切换.txt) | 20632–20785 | `syncTopBarOverlap` 20632、`closeWeatherBar` 20637、`closeRadarBar` 20642、`getAebCurSpeedBaseDist` 20648 |
| [MOD_13_04 · 音效巡航与出车和手机选择](parts/15_MOD_13_交互与启动/MOD_13_04_音效巡航与出车和手机选择.txt) | 20786–20966 | `toggleScreenSound` 20786、`toggleCruise` 20801、`reqFull` 20820、`syncPhoneDispatchBtn` 20837 |
| [MOD_13_05 · 接单开关与夜班及键盘输入](parts/15_MOD_13_交互与启动/MOD_13_05_接单开关与夜班及键盘输入.txt) | 20967–21045 | — |
| [MOD_13_06 · 存档载入与场景预热](parts/15_MOD_13_交互与启动/MOD_13_06_存档载入与场景预热.txt) | 21046–21232 | `onThreeReady` 21046 |
| [MOD_13_07 · 帧率闸门与动态分辨率](parts/15_MOD_13_交互与启动/MOD_13_07_帧率闸门与动态分辨率.txt) | 21233–21338 | `loop` 21233 |
| [MOD_13_08 · 更新与多遍渲染及卡顿记录](parts/15_MOD_13_交互与启动/MOD_13_08_更新与多遍渲染及卡顿记录.txt) | 21339–21451 | — |

## 16 MOD_14_诊断与复现

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [MOD_14_01 · 光源路段与车流诊断](parts/16_MOD_14_诊断与复现/MOD_14_01_光源路段与车流诊断.txt) | 21452–21590 | `initDiagSystem` 21458、`f1` 21460、`f2` 21461、`f3` 21462 |
| [MOD_14_02 · 帧耗时与诊断注册表](parts/16_MOD_14_诊断与复现/MOD_14_02_帧耗时与诊断注册表.txt) | 21591–21746 | `DIAG.recordStutter` 21592、`D.frameStats` 21607、`D.framePercentiles` 21620、`D.frameBuckets` 21634 |
| [MOD_14_03 · 场景辅助线框](parts/16_MOD_14_诊断与复现/MOD_14_03_场景辅助线框.txt) | 21747–21882 | `ensureWirePool` 21748、`mkLineMat` 21757、`mkWireMat` 21758、`mkLM` 21800 |
| [MOD_14_04 · 着色器巡检与错误报告](parts/16_MOD_14_诊断与复现/MOD_14_04_着色器巡检与错误报告.txt) | 21883–21945 | `DIAG.checkShaderPrograms` 21884、`DIAG.tripNaN` 21907、`DIAG.buildReportText` 21916、`DIAG.buildErrorPacket` 21943 |
| [MOD_14_05 · 诊断面板与定格控制](parts/16_MOD_14_诊断与复现/MOD_14_05_诊断面板与定格控制.txt) | 21946–22084 | `syncTriggerBadge` 21960、`DIAG.refreshUI` 21965、`DIAG.setOpen` 21979、`DIAG.setMini` 21994 |
| [MOD_14_06 · 复现锁与定点截图及加载入口](parts/16_MOD_14_诊断与复现/MOD_14_06_复现锁与定点截图及加载入口.txt) | 22085–22187 | `window.LIGHTRAIN_SEED.value` 22087、`window.LIGHTRAIN_SEED.active` 22088、`window.LIGHTRAIN_SEED.calls` 22089、`window.LIGHTRAIN_SEED.reseed` 22091 |

## 17 END_页面结尾

| 分区 | C15 行号 | 入口示例 |
|---|---|---|
| [END_01 · 文档结束与尾部空行](parts/17_END_页面结尾/END_01_文档结束与尾部空行.txt) | 22188–22191 | — |
