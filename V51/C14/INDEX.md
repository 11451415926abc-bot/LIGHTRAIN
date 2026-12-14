# V51C14 · 冻结可运行版 · 分区索引

`V51C14_灯雨LIGHTRAIN_可运行版.html`　·　130 个分区　·　21,999 行　·　1,157,770 字节

分区的行号对应上传原件。每行末尾的 LF、文档前后的空行及注释原样保留。分区内行号等于原行号减去分区起始行号再加 1。

[符号索引](符号索引.csv) 收录 770 条具名声明或方法，列出定义起止位置、跨区终点和同名调用行。调用位置按 JS 语法树中的直接调用名匹配，存在同名作用域和动态绑定的限制。

下方列出各分区的前几个入口。点分区名打开原始片段。分区可处在同一函数内部，按清单顺序拼合后运行。


## PAGE 页面与启动界面

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [PAGE_01 · 文档头与横屏样式](parts/01_PAGE_页面与启动界面/PAGE_01_文档头与横屏样式.txt) | 1–98 | — |
| [PAGE_02 · 天气菜单与驾驶控件样式](parts/01_PAGE_页面与启动界面/PAGE_02_天气菜单与驾驶控件样式.txt) | 99–182 | — |
| [PAGE_03 · 封面与夜班小结样式](parts/01_PAGE_页面与启动界面/PAGE_03_封面与夜班小结样式.txt) | 183–278 | — |
| [PAGE_04 · 手机抽屉与诊断面板样式](parts/01_PAGE_页面与启动界面/PAGE_04_手机抽屉与诊断面板样式.txt) | 279–413 | — |
| [PAGE_05 · 画布与报错盾牌](parts/01_PAGE_页面与启动界面/PAGE_05_画布与报错盾牌.txt) | 414–440 | — |
| [PAGE_06 · 状态栏与驾驶控件](parts/01_PAGE_页面与启动界面/PAGE_06_状态栏与驾驶控件.txt) | 441–539 | — |
| [PAGE_07 · 开始界面与手机抽屉及收班](parts/01_PAGE_页面与启动界面/PAGE_07_开始界面与手机抽屉及收班.txt) | 540–620 | — |
| [PAGE_08 · 原始模块目录与维护说明](parts/01_PAGE_页面与启动界面/PAGE_08_原始模块目录与维护说明.txt) | 621–652 | — |

## MOD_00 版本和引擎加载

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_00_01 · 版本与时钟及渲染开关](parts/02_MOD_00_版本和引擎加载/MOD_00_01_版本与时钟及渲染开关.txt) | 653–723 | `APP_VERSION` 657、`LEGACY_TIME` 661、`ANIM_WRAP` 665、`ANIM_TIME` 666 |
| [MOD_00_02 · 隧道门禁与恢复和反射试验](parts/02_MOD_00_版本和引擎加载/MOD_00_02_隧道门禁与恢复和反射试验.txt) | 724–842 | `PERF_GATE` 726、`PERF_GATE.register` 728、`PERF_GATE.tick` 729、`PERF_GATE.restoreAll` 739 |
| [MOD_00_03 · 刷新率采样与错误盾牌](parts/02_MOD_00_版本和引擎加载/MOD_00_03_刷新率采样与错误盾牌.txt) | 843–1011 | `_sampleRefreshHz` 850、`DIAG` 870、`DIAG.countImpact` 892、`DIAG.reportError` 925 |
| [MOD_00_04 · Three引擎多源加载](parts/02_MOD_00_版本和引擎加载/MOD_00_04_Three引擎多源加载.txt) | 1012–1078 | `THREE_CDNS` 1015、`setLoadProgress` 1022、`loadThree` 1031、`fetchText` 1041 |

## MOD_01 驾驶配置与订单

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_01_01 · 驾驶常量与乘客订单生成](parts/03_MOD_01_驾驶配置与订单/MOD_01_01_驾驶常量与乘客订单生成.txt) | 1079–1168 | `CONFIG` 1083、`AEB_DETECT_TIERS` 1099、`STATIONS` 1106、`PASSENGER_POOL` 1111 |

## MOD_02 手机与存档

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_02_01 · 手机型号与本地存档迁移](parts/04_MOD_02_手机与存档/MOD_02_01_手机型号与本地存档迁移.txt) | 1169–1245 | `PHONE_MODELS` 1173、`SAVE_KEY_V49` 1190、`STORAGE` 1191、`STORAGE.load` 1194 |

## MOD_03 音频与电台

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_03_01 · 声音通道与合成初始化](parts/05_MOD_03_音频与电台/MOD_03_01_声音通道与合成初始化.txt) | 1246–1476 | `AUDIO` 1250、`AUDIO.setPaused` 1264、`AUDIO._makeStereoPinkBuf` 1282、`rand` 1288 |
| [MOD_03_02 · 雨声风噪与动力声更新](parts/05_MOD_03_音频与电台/MOD_03_02_雨声风噪与动力声更新.txt) | 1477–1561 | `AUDIO.update` 1477 |
| [MOD_03_03 · 鸣笛雨刷与车辆环境音效](parts/05_MOD_03_音频与电台/MOD_03_03_鸣笛雨刷与车辆环境音效.txt) | 1562–1752 | `AUDIO.playHorn` 1562、`AUDIO._playTone` 1577、`AUDIO.playClick` 1596、`AUDIO.playLock` 1600 |
| [MOD_03_04 · 车载音乐播放器](parts/05_MOD_03_音频与电台/MOD_03_04_车载音乐播放器.txt) | 1753–1863 | `RADIO_PLAYER` 1754、`RADIO_PLAYER._revokeBlobs` 1765、`RADIO_PLAYER._ensureEl` 1771、`RADIO_PLAYER.registerTracks` 1783 |

## MOD_04 状态与环境

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_04_01 · 输入与驾驶状态](parts/06_MOD_04_状态与环境/MOD_04_01_输入与驾驶状态.txt) | 1864–1987 | `INPUT` 1868、`STATE` 1870 |
| [MOD_04_02 · 四档天气参数与插值字段](parts/06_MOD_04_状态与环境/MOD_04_02_四档天气参数与插值字段.txt) | 1988–2045 | `WEATHER_PRESETS` 1989、`WEATHER_ENV_KEYS` 2040 |
| [MOD_04_03 · 街区预设与轮换](parts/06_MOD_04_状态与环境/MOD_04_03_街区预设与轮换.txt) | 2046–2136 | `DISTRICTS` 2047、`DISTRICT_ORDER` 2097、`DISTRICT_MGR` 2098、`DISTRICT_MGR.pickNextId` 2102 |
| [MOD_04_04 · 环境状态与区域判断](parts/06_MOD_04_状态与环境/MOD_04_04_环境状态与区域判断.txt) | 2137–2263 | `ENV` 2138、`LIGHTRAIN_ENV` 2202、`LIGHTRAIN_ENV.getWeather` 2203、`LIGHTRAIN_ENV.listWeathers` 2204 |

## MOD_05 界面更新

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_05_01 · HUD与夜班统计](parts/07_MOD_05_界面更新/MOD_05_01_HUD与夜班统计.txt) | 2264–2337 | `UI` 2268、`UI.toast` 2276、`UI._syncHUD` 2283、`UI.updateHUD` 2301 |

## MOD_06 渲染与材质

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_06_01 · 场景对象与渲染管线](parts/08_MOD_06_渲染与材质/MOD_06_01_场景对象与渲染管线.txt) | 2338–2493 | `RAIN_COUNT` 2350、`MIRROR_RT` 2357、`GLASS_GPU` 2361、`GLASS_RAIN_UNIFORMS` 2363 |
| [MOD_06_02 · 座舱雨丝天穹及雨帘参数](parts/08_MOD_06_渲染与材质/MOD_06_02_座舱雨丝天穹及雨帘参数.txt) | 2494–2567 | `CABIN_SHADER_UNIFORMS` 2495、`RAIN_SHADER_UNIFORMS` 2516、`SKY_SHADER_UNIFORMS` 2542、`CURTAIN_SHADER_UNIFORMS` 2554 |
| [MOD_06_03 · 雨帘TSL构建与同步](parts/08_MOD_06_渲染与材质/MOD_06_03_雨帘TSL构建与同步.txt) | 2568–2654 | `CURTAIN_TSL_CACHE` 2571、`buildCurtainTSLNodes` 2572、`syncCurtainTSLUniforms` 2641 |
| [MOD_06_04 · 天穹TSL构建与同步](parts/08_MOD_06_渲染与材质/MOD_06_04_天穹TSL构建与同步.txt) | 2655–2752 | `SKY_TSL_CACHE` 2658、`buildSkyTSLNodes` 2659、`syncSkyTSLUniforms` 2740 |
| [MOD_06_05 · 路灯光斑TSL顶点与截光](parts/08_MOD_06_渲染与材质/MOD_06_05_路灯光斑TSL顶点与截光.txt) | 2753–2774 | `buildLampSpriteBillboard` 2755 |
| [MOD_06_06 · 湿路参数与共用GLSL](parts/08_MOD_06_渲染与材质/MOD_06_06_湿路参数与共用GLSL.txt) | 2775–2903 | `ROAD_SHADER_UNIFORMS` 2775、`GROUND_COMMON_GLSL` 2817 |
| [MOD_06_07 · 路面湿反射TSL](parts/08_MOD_06_渲染与材质/MOD_06_07_路面湿反射TSL.txt) | 2904–3320 | `ROAD_TSL_CACHE` 2908、`buildRoadTSLNodes` 2909、`syncRoadTSLUniforms` 3305 |
| [MOD_06_08 · 海面碎光TSL](parts/08_MOD_06_渲染与材质/MOD_06_08_海面碎光TSL.txt) | 3321–3370 | `RIVER_TSL_CACHE` 3325、`buildRiverTSLNodes` 3326、`syncRiverTSLUniforms` 3362 |
| [MOD_06_09 · 人行道和港湾TSL](parts/08_MOD_06_渲染与材质/MOD_06_09_人行道和港湾TSL.txt) | 3371–3540 | `SIDEWALK_TSL_CACHE` 3379、`buildSidewalkTSLNodes` 3380、`BAY_TSL_CACHE` 3471、`buildBayTSLNodes` 3472 |
| [MOD_06_10 · 座舱照明与外饰染色TSL](parts/08_MOD_06_渲染与材质/MOD_06_10_座舱照明与外饰染色TSL.txt) | 3541–3763 | `CABIN_TSL_CACHE` 3547、`buildCabinTSLNodes` 3548、`cabinInject` 3574、`direct` 3722 |
| [MOD_06_11 · 立面湿滑与节点材质转换](parts/08_MOD_06_渲染与材质/MOD_06_11_立面湿滑与节点材质转换.txt) | 3764–3882 | `buildBldgTSLNodes` 3767、`lrToNodeMaterial` 3860 |
| [MOD_06_12 · 雨伞与树冠TSL](parts/08_MOD_06_渲染与材质/MOD_06_12_雨伞与树冠TSL.txt) | 3883–3958 | `UMB_FOLIAGE_TSL_CACHE` 3892、`buildUmbFoliageTSLNodes` 3893、`umbInject` 3904、`foliageInject` 3923 |
| [MOD_06_13 · 光源衰减与屏幕锐化TSL](parts/08_MOD_06_渲染与材质/MOD_06_13_光源衰减与屏幕锐化TSL.txt) | 3959–4016 | `LR_LEGACY_LIGHT_CLASSES` 3966、`lrAttachLegacyLightNode` 3967、`legacyAtten` 3974、`setupDirect` 3980 |
| [MOD_06_14 · 加色雾GLSL与湿路材质](parts/08_MOD_06_渲染与材质/MOD_06_14_加色雾GLSL与湿路材质.txt) | 4017–4385 | `ADDITIVE_FOG_FRAG_GLSL` 4017、`SHADER_HOOKS` 4026、`SHADER_HOOKS.installRoadWetShader` 4027、`nm.customProgramCacheKey` 4038 |
| [MOD_06_15 · 人行道湿滑材质](parts/08_MOD_06_渲染与材质/MOD_06_15_人行道湿滑材质.txt) | 4386–4503 | `SHADER_HOOKS.installSidewalkWetShader` 4387、`nm.customProgramCacheKey` 4397、`mat.customProgramCacheKey` 4407、`mat.onBeforeCompile` 4408 |
| [MOD_06_16 · 座舱与外饰着色器](parts/08_MOD_06_渲染与材质/MOD_06_16_座舱与外饰着色器.txt) | 4504–4735 | `SHADER_HOOKS.installCabinInteriorShader` 4505、`nm.setupLightingModel` 4514、`mat.customProgramCacheKey` 4523、`mat.onBeforeCompile` 4524 |
| [MOD_06_17 · 建筑与伞面及树冠材质](parts/08_MOD_06_渲染与材质/MOD_06_17_建筑与伞面及树冠材质.txt) | 4736–4999 | `SHADER_HOOKS.installBuildingWetShader` 4737、`nm.setupLightingModel` 4749、`mat.customProgramCacheKey` 4760、`mat.onBeforeCompile` 4761 |
| [MOD_06_18 · 港湾湿滑与加色雾消隐](parts/08_MOD_06_渲染与材质/MOD_06_18_港湾湿滑与加色雾消隐.txt) | 5000–5137 | `SHADER_HOOKS.installBayWetShader` 5001、`nm.customProgramCacheKey` 5013、`mat.customProgramCacheKey` 5023、`mat.onBeforeCompile` 5024 |
| [MOD_06_19 · 夜色衰减与路面参数同步](parts/08_MOD_06_渲染与材质/MOD_06_19_夜色衰减与路面参数同步.txt) | 5138–5292 | `registerNightFadeMat` 5138、`syncRoadShaderUniforms` 5147 |
| [MOD_06_20 · 画布纹理与实例矩阵工具](parts/08_MOD_06_渲染与材质/MOD_06_20_画布纹理与实例矩阵工具.txt) | 5293–5457 | `mkTex` 5294、`mkDynTex` 5308、`mkSharpScreenTex` 5319、`mkSharpScreenMat` 5329 |
| [MOD_06_21 · 夜城环境贴图与平铺工具](parts/08_MOD_06_渲染与材质/MOD_06_21_夜城环境贴图与平铺工具.txt) | 5458–5549 | `buildNightCityEnvMap` 5458、`mkRepeatTex` 5536、`wrapRepeatCanvasTex` 5542 |
| [MOD_06_22 · 木饰金属与内饰纹理](parts/08_MOD_06_渲染与材质/MOD_06_22_木饰金属与内饰纹理.txt) | 5550–5749 | `createWoodTextures` 5550、`createBrushedMetalTexture` 5578、`createBrushedMetalRoughnessTex` 5585、`createLeatherRoughnessTex` 5592 |
| [MOD_06_23 · 墙面湿路与人行道及港湾贴图](parts/08_MOD_06_渲染与材质/MOD_06_23_墙面湿路与人行道及港湾贴图.txt) | 5750–5933 | `createWallNormalTexture` 5750、`createWetRoadTextures` 5767、`createSidewalkTextures` 5865、`createBayConcreteTextures` 5914 |
| [MOD_06_24 · 沿街建筑原型表](parts/08_MOD_06_渲染与材质/MOD_06_24_沿街建筑原型表.txt) | 5934–6084 | `BUILDING_TYPES` 5935、`createVerticalSignTex` 6073 |
| [MOD_06_25 · 商铺立面贴图](parts/08_MOD_06_渲染与材质/MOD_06_25_商铺立面贴图.txt) | 6085–6349 | `createShopfrontTexture` 6085 |
| [MOD_06_26 · 高层窗格与塔楼贴图](parts/08_MOD_06_渲染与材质/MOD_06_26_高层窗格与塔楼贴图.txt) | 6350–6571 | `createUpperTowerTexture` 6350 |
| [MOD_06_27 · 油站充电站与停车场纹理](parts/08_MOD_06_渲染与材质/MOD_06_27_油站充电站与停车场纹理.txt) | 6572–6780 | `createGasStationTexSet` 6573、`createEvCanopyTexSet` 6644、`createOpenLotTexSet` 6677、`makeHoarding` 6707 |
| [MOD_06_28 · 接触阴影与几何合批](parts/08_MOD_06_渲染与材质/MOD_06_28_接触阴影与几何合批.txt) | 6781–6970 | `addBlobShadow` 6781、`scaleBoxUVy` 6802、`collapseBoxFaceGroups` 6813、`freezeStaticSubtree` 6834 |

## MOD_07 玻璃与水珠

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_07_01 · 雨滴高度与玻璃GLSL](parts/09_MOD_07_玻璃与水珠/MOD_07_01_雨滴高度与玻璃GLSL.txt) | 6971–7286 | `DROP_DOME_VERT` 6980、`DROP_DOME_FRAG` 7003、`GLASS_RAIN_VERT` 7017、`GLASS_RAIN_FRAG` 7025 |
| [MOD_07_02 · 水珠池与轨迹及雨刷物理](parts/09_MOD_07_玻璃与水珠/MOD_07_02_水珠池与轨迹及雨刷物理.txt) | 7287–7633 | `GLASS_SIM` 7288、`createGlassGpuLayer` 7293、`createGlassPool` 7337、`spawnGlassDrop` 7380 |
| [MOD_07_03 · 水珠打包与高度图渲染](parts/09_MOD_07_玻璃与水珠/MOD_07_03_水珠打包与高度图渲染.txt) | 7634–7752 | `packGlassPoolToGpu` 7635、`renderGlassRainHeightmaps` 7703 |
| [MOD_07_04 · 玻璃材质与雨滴初始化和逐帧同步](parts/09_MOD_07_玻璃与水珠/MOD_07_04_玻璃材质与雨滴初始化和逐帧同步.txt) | 7753–7930 | `createGpuGlassMaterial` 7754、`init3DGlassRain` 7800、`update3DGlassRain` 7845 |

## MOD_08 驾驶舱建模

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_08_01 · 机位扫光与座舱材质](parts/10_MOD_08_驾驶舱建模/MOD_08_01_机位扫光与座舱材质.txt) | 7931–8072 | `rRectPath` 7936、`build3DCockpit` 7951、`fillRoundedRect` 7984、`makeSquircleGeo` 7991 |
| [MOD_08_02 · 引擎盖与仪表台和饰板](parts/10_MOD_08_驾驶舱建模/MOD_08_02_引擎盖与仪表台和饰板.txt) | 8073–8361 | `evalHood` 8078、`dashBumpFn` 8150、`dashRecessFn` 8157、`dashWrapFn` 8164 |
| [MOD_08_03 · 仪表投影与车机及实体按键](parts/10_MOD_08_驾驶舱建模/MOD_08_03_仪表投影与车机及实体按键.txt) | 8362–8607 | `mkSharpBtnTex` 8445、`drawAutoSymbol` 8480、`mkFaceBtn` 8569 |
| [MOD_08_04 · 中央通道与手刹和手机支架](parts/10_MOD_08_驾驶舱建模/MOD_08_04_中央通道与手刹和手机支架.txt) | 8608–8783 | — |
| [MOD_08_05 · 转向柱与方向盘](parts/10_MOD_08_驾驶舱建模/MOD_08_05_转向柱与方向盘.txt) | 8784–8950 | `buildSculptStalk` 8797、`makeTaperSpoke` 8831、`mkWheelPodTex` 8856、`shieldRad` 8897 |
| [MOD_08_06 · 车门窗框与玻璃](parts/10_MOD_08_驾驶舱建模/MOD_08_06_车门窗框与玻璃.txt) | 8951–9195 | `mkWinSwitch` 9029、`winTopY` 9059、`addRoofGrab` 9104 |
| [MOD_08_07 · 左右外后视镜总成](parts/10_MOD_08_驾驶舱建模/MOD_08_07_左右外后视镜总成.txt) | 9196–9410 | `evalMirrorContour` 9202、`buildMirrorShellGeo` 9213、`buildMirrorBezelGeo` 9245、`buildConformalShellPatch` 9284 |
| [MOD_08_08 · 前柱与顶棚天窗及阅读灯](parts/10_MOD_08_驾驶舱建模/MOD_08_08_前柱与顶棚天窗及阅读灯.txt) | 9411–9629 | `mkFrameGeo` 9565 |
| [MOD_08_09 · 内后视镜与三相机及前挡雨刷](parts/10_MOD_08_驾驶舱建模/MOD_08_09_内后视镜与三相机及前挡雨刷.txt) | 9630–9725 | `make3DWiper` 9693、`m4` 9697 |
| [MOD_08_10 · 座椅乘客与前灯及静态优化](parts/10_MOD_08_驾驶舱建模/MOD_08_10_座椅乘客与前灯及静态优化.txt) | 9726–9953 | `makeErgonomicSeat` 9727、`isInNoCastParent` 9875、`isUnderNoCast` 9930 |

## MOD_09 屏幕与后视镜

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_09_01 · 仪表与抬头显示及手机切换](parts/11_MOD_09_屏幕与后视镜/MOD_09_01_仪表与抬头显示及手机切换.txt) | 9954–10231 | `updateClusterTexture` 9956、`drawModernWingBar` 9992、`updateHudTexture` 10137、`getActivePhoneModel` 10174 |
| [MOD_09_02 · 手机导航与道路绘制](parts/11_MOD_09_屏幕与后视镜/MOD_09_02_手机导航与道路绘制.txt) | 10232–10575 | `updatePhoneTexture` 10233、`drawNavMap` 10251、`zToY` 10253 |
| [MOD_09_03 · 导航横幅与手机界面](parts/11_MOD_09_屏幕与后视镜/MOD_09_03_导航横幅与手机界面.txt) | 10576–10728 | `drawNavBanner` 10577、`drawCard` 10652、`drawStatusCard` 10657、`drawCenterActionCard` 10664 |
| [MOD_09_04 · 中控触控与电台屏幕](parts/11_MOD_09_屏幕与后视镜/MOD_09_04_中控触控与电台屏幕.txt) | 10729–10940 | `resolveRadioScreenAction` 10730、`updateRadioTexture` 10766、`drawTileBox` 10775、`fmtMMSS` 10917 |
| [MOD_09_05 · 镜面材质与曝光同步](parts/11_MOD_09_屏幕与后视镜/MOD_09_05_镜面材质与曝光同步.txt) | 10941–11056 | `createRealMirrorMat` 10942、`syncMirrorShaderUniforms` 11028 |
| [MOD_09_06 · 三镜剔除与分帧渲染](parts/11_MOD_09_屏幕与后视镜/MOD_09_06_三镜剔除与分帧渲染.txt) | 11057–11302 | `_mirHide` 11069、`_mirHideArr` 11074、`_mirSetArrVis` 11078、`_mirRestoreAll` 11082 |

## MOD_10 世界构建

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_10_01 · 港湾与停车区](parts/12_MOD_10_世界构建/MOD_10_01_港湾与停车区.txt) | 11303–11530 | `createTrapezoidBayObject` 11304、`makeApronGeo` 11315、`btGeo` 11395、`addStud` 11463 |
| [MOD_10_02 · 龙门架与导航标牌](parts/12_MOD_10_世界构建/MOD_10_02_龙门架与导航标牌.txt) | 11531–11688 | `createHighwayGantryObject` 11532、`m4` 11537、`updateHighwayGantrySign` 11588、`drawDownArrow` 11617 |
| [MOD_10_03 · 特殊地块和服务设施](parts/12_MOD_10_世界构建/MOD_10_03_特殊地块和服务设施.txt) | 11689–12055 | `_bldgMat4` 11689、`_addMergedStatic` 11694、`_buildGasStation` 11704、`_buildEvSupercharger` 11818 |
| [MOD_10_04 · 沿街建筑建模](parts/12_MOD_10_世界构建/MOD_10_04_沿街建筑建模.txt) | 12056–12365 | `createDetailedBuilding` 12057、`makePlateTex` 12353、`makeTaxiTopTex` 12359 |
| [MOD_10_05 · 车灯光束与社会车辆共享几何](parts/12_MOD_10_世界构建/MOD_10_05_车灯光束与社会车辆共享几何.txt) | 12366–12563 | `createTaperedBeamTex` 12366、`getNpcShared` 12388、`getStations` 12392、`sampleSt` 12417 |
| [MOD_10_06 · 车灯光晕与车型零件](parts/12_MOD_10_世界构建/MOD_10_06_车灯光晕与车型零件.txt) | 12564–12813 | `makeNpcHaloMat` 12568、`nm.customProgramCacheKey` 12581、`m.customProgramCacheKey` 12586、`m.onBeforeCompile` 12587 |
| [MOD_10_07 · 社会车辆装配](parts/12_MOD_10_世界构建/MOD_10_07_社会车辆装配.txt) | 12814–13034 | `createDetailedNPC` 12815、`frontZAt` 12926、`rearZAt` 12963 |
| [MOD_10_08 · 行人与乘客建模](parts/12_MOD_10_世界构建/MOD_10_08_行人与乘客建模.txt) | 13035–13315 | `getHumanShared` 13035、`createSeatedPassenger` 13057、`sgGeo` 13060、`cWrap` 13062 |
| [MOD_10_09 · 候车亭与斑马线和信号灯](parts/12_MOD_10_世界构建/MOD_10_09_候车亭与斑马线和信号灯.txt) | 13316–13660 | `createStationObject` 13316、`setStationAppearance` 13386、`updateCrosswalkCountdownTex` 13396、`resetCrosswalkPed` 13415 |
| [MOD_10_10 · 隧道纹理与天幕](parts/12_MOD_10_世界构建/MOD_10_10_隧道纹理与天幕.txt) | 13661–13782 | `makeTunnelWallTex` 13666、`makeTunnelWallNormalTex` 13711、`makeTunnelVaultTex` 13730、`makeSkyDomeTex` 13757 |
| [MOD_10_11 · 隧道壳体与入口照明及实例池](parts/12_MOD_10_世界构建/MOD_10_11_隧道壳体与入口照明及实例池.txt) | 13783–14176 | `createTunnelObject` 13783、`trackGeo` 13790、`makeJerseyBarrierGeo` 13845、`makePortalArchGeo` 13903 |
| [MOD_10_12 · 隧道配置与特殊路段排布](parts/12_MOD_10_世界构建/MOD_10_12_隧道配置与特殊路段排布.txt) | 14177–14362 | `configureTunnel` 14177、`placeSpecialSegment` 14295、`placeTunnel` 14353 |
| [MOD_10_13 · 跨海桥材质与海面](parts/12_MOD_10_世界构建/MOD_10_13_跨海桥材质与海面.txt) | 14363–14522 | `createCoastalBuildingFacadeTex` 14369、`createBridgeObject` 14399、`trackGeo` 14402、`riverMat.customProgramCacheKey` 14452 |
| [MOD_10_14 · 桥身主塔与悬索](parts/12_MOD_10_世界构建/MOD_10_14_桥身主塔与悬索.txt) | 14523–14705 | `makeBridgeBarrierGeo` 14544、`mkBrInst` 14585、`buildTowerMergedGeos` 14607、`pushBox` 14609 |
| [MOD_10_15 · 桥灯航标与海岸景物](parts/12_MOD_10_世界构建/MOD_10_15_桥灯航标与海岸景物.txt) | 14706–14945 | `makeApronEnd` 14799、`addCoastalLandmark` 14850 |
| [MOD_10_16 · 大桥配置与放置](parts/12_MOD_10_世界构建/MOD_10_16_大桥配置与放置.txt) | 14946–15066 | `configureBridge` 14946、`placeBridge` 15058 |

## MOD_11 场景初始化

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_11_01 · 渲染器与上下文恢复](parts/13_MOD_11_场景初始化/MOD_11_01_渲染器与上下文恢复.txt) | 15067–15137 | `init3D` 15068 |
| [MOD_11_02 · 场景雾与公共材质](parts/13_MOD_11_场景初始化/MOD_11_02_场景雾与公共材质.txt) | 15138–15332 | — |
| [MOD_11_03 · 座舱挂载与天空云穹](parts/13_MOD_11_场景初始化/MOD_11_03_座舱挂载与天空云穹.txt) | 15333–15462 | `nm.customProgramCacheKey` 15362 |
| [MOD_11_04 · 道路与道牙及护栏](parts/13_MOD_11_场景初始化/MOD_11_04_道路与道牙及护栏.txt) | 15463–15546 | `prepDynInst` 15500 |
| [MOD_11_05 · 路灯实例与光斑和光池](parts/13_MOD_11_场景初始化/MOD_11_05_路灯实例与光斑和光池.txt) | 15547–15697 | `m4` 15551、`nm.customProgramCacheKey` 15614、`lampSpriteMat.customProgramCacheKey` 15622、`lampSpriteMat.onBeforeCompile` 15623 |
| [MOD_11_06 · 建筑材质与对象池](parts/13_MOD_11_场景初始化/MOD_11_06_建筑材质与对象池.txt) | 15698–15851 | — |
| [MOD_11_07 · 建筑槽位调度](parts/13_MOD_11_场景初始化/MOD_11_07_建筑槽位调度.txt) | 15852–16116 | `bldgSched.popFree` 15875、`bldgSched.pushFree` 15886、`bldgSched.pushRecent` 15894、`bldgSched.isOnCooldown` 15901 |
| [MOD_11_08 · 天际线与行道树](parts/13_MOD_11_场景初始化/MOD_11_08_天际线与行道树.txt) | 16117–16243 | `makeLimb` 16159、`m4` 16202 |
| [MOD_11_09 · 行人站台与桥隧和双向车流](parts/13_MOD_11_场景初始化/MOD_11_09_行人站台与桥隧和双向车流.txt) | 16244–16359 | — |
| [MOD_11_10 · 雨丝几何与点云及原着色器](parts/13_MOD_11_场景初始化/MOD_11_10_雨丝几何与点云及原着色器.txt) | 16360–16660 | — |
| [MOD_11_11 · 双层雨帘几何与材质](parts/13_MOD_11_场景初始化/MOD_11_11_双层雨帘几何与材质.txt) | 16661–16805 | `curtainMat.customProgramCacheKey` 16703 |
| [MOD_11_12 · 雨丝重置与画布尺寸](parts/13_MOD_11_场景初始化/MOD_11_12_雨丝重置与画布尺寸.txt) | 16806–16861 | `resetRainDrop` 16806、`resizeAll` 16851 |

## MOD_12 游戏循环

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_12_01 · 任务选址与建筑同步和屏幕标记](parts/14_MOD_12_游戏循环/MOD_12_01_任务选址与建筑同步和屏幕标记.txt) | 16862–17020 | `randomCrosswalkDist` 16867、`randomRideDist` 16875、`randomNextPickupOffset` 16876、`randomNextBayOffset` 16877 |
| [MOD_12_02 · 跟车变道与鸣笛让行](parts/14_MOD_12_游戏循环/MOD_12_02_跟车变道与鸣笛让行.txt) | 17021–17319 | `assignNpcDriverProfile` 17027、`assignOncomingProfile` 17065、`calcNpcFollowSpeed` 17084、`stepNpcLongitudinal` 17101 |
| [MOD_12_03 · 驾驶动力与制动转向](parts/14_MOD_12_游戏循环/MOD_12_03_驾驶动力与制动转向.txt) | 17320–17569 | `GEAR_LOW` 17320、`GEAR_HIGH` 17321、`GEAR_UP_NORM` 17322、`GEAR_DOWN_NORM` 17323 |
| [MOD_12_04 · 挡位油耗与前挡雾及桥隧过渡](parts/14_MOD_12_游戏循环/MOD_12_04_挡位油耗与前挡雾及桥隧过渡.txt) | 17570–17823 | — |
| [MOD_12_05 · 车身姿态与相机和车窗](parts/14_MOD_12_游戏循环/MOD_12_05_车身姿态与相机和车窗.txt) | 17824–17974 | — |
| [MOD_12_06 · 道路滚动与动态路灯](parts/14_MOD_12_游戏循环/MOD_12_06_道路滚动与动态路灯.txt) | 17975–18156 | `stepWorldAndTraffic` 17976 |
| [MOD_12_07 · 建筑队列与裁剪](parts/14_MOD_12_游戏循环/MOD_12_07_建筑队列与裁剪.txt) | 18157–18320 | — |
| [MOD_12_08 · 港湾路口与行人更新](parts/14_MOD_12_游戏循环/MOD_12_08_港湾路口与行人更新.txt) | 18321–18544 | — |
| [MOD_12_09 · 雾隐距离与对向车流](parts/14_MOD_12_游戏循环/MOD_12_09_雾隐距离与对向车流.txt) | 18545–18710 | — |
| [MOD_12_10 · 同向跟车与变道及车辆循环](parts/14_MOD_12_游戏循环/MOD_12_10_同向跟车与变道及车辆循环.txt) | 18711–19200 | — |
| [MOD_12_11 · 路牌与轮胎水雾及座舱扫光](parts/14_MOD_12_游戏循环/MOD_12_11_路牌与轮胎水雾及座舱扫光.txt) | 19201–19391 | — |
| [MOD_12_12 · 站台与乘客订单推进](parts/14_MOD_12_游戏循环/MOD_12_12_站台与乘客订单推进.txt) | 19392–19459 | — |
| [MOD_12_13 · 雨丝与乘客动画及雨刷灯光](parts/14_MOD_12_游戏循环/MOD_12_13_雨丝与乘客动画及雨刷灯光.txt) | 19460–19617 | `stepAtmosphereAndLighting` 19461 |
| [MOD_12_14 · 时钟与天气插值和闪电及场景雾](parts/14_MOD_12_游戏循环/MOD_12_14_时钟与天气插值和闪电及场景雾.txt) | 19618–19790 | — |
| [MOD_12_15 · 天穹雨帘与雨丝及灯光同步](parts/14_MOD_12_游戏循环/MOD_12_15_天穹雨帘与雨丝及灯光同步.txt) | 19791–19923 | — |
| [MOD_12_16 · 座舱玻璃与屏幕更新及总调度](parts/14_MOD_12_游戏循环/MOD_12_16_座舱玻璃与屏幕更新及总调度.txt) | 19924–20105 | `stepCabinAndScreens` 19925、`update` 20095 |

## MOD_13 交互与启动

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_13_01 · 座舱氛围灯与操作映射](parts/15_MOD_13_交互与启动/MOD_13_01_座舱氛围灯与操作映射.txt) | 20106–20323 | `AMBIENT_THEMES` 20116、`CABIN_FADE` 20124、`tickCabinFade` 20125、`applyCabinLighting` 20138 |
| [MOD_13_02 · 点击射线与拖动和输入复位](parts/15_MOD_13_交互与启动/MOD_13_02_点击射线与拖动和输入复位.txt) | 20324–20440 | `pick3DActionAt` 20324、`endCanvasDrag` 20357、`setGamePaused` 20382、`releaseAllInputs` 20395 |
| [MOD_13_03 · 前车雷达与天气档位切换](parts/15_MOD_13_交互与启动/MOD_13_03_前车雷达与天气档位切换.txt) | 20441–20594 | `syncTopBarOverlap` 20441、`closeWeatherBar` 20446、`closeRadarBar` 20451、`getAebCurSpeedBaseDist` 20457 |
| [MOD_13_04 · 音效巡航与出车和手机选择](parts/15_MOD_13_交互与启动/MOD_13_04_音效巡航与出车和手机选择.txt) | 20595–20775 | `toggleScreenSound` 20595、`toggleCruise` 20610、`reqFull` 20629、`syncPhoneDispatchBtn` 20646 |
| [MOD_13_05 · 接单开关与夜班及键盘输入](parts/15_MOD_13_交互与启动/MOD_13_05_接单开关与夜班及键盘输入.txt) | 20776–20854 | — |
| [MOD_13_06 · 存档载入与场景预热](parts/15_MOD_13_交互与启动/MOD_13_06_存档载入与场景预热.txt) | 20855–21040 | `onThreeReady` 20855 |
| [MOD_13_07 · 帧率闸门与动态分辨率](parts/15_MOD_13_交互与启动/MOD_13_07_帧率闸门与动态分辨率.txt) | 21041–21146 | `loop` 21041 |
| [MOD_13_08 · 更新与多遍渲染及卡顿记录](parts/15_MOD_13_交互与启动/MOD_13_08_更新与多遍渲染及卡顿记录.txt) | 21147–21259 | — |

## MOD_14 诊断与复现

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_14_01 · 光源路段与车流诊断](parts/16_MOD_14_诊断与复现/MOD_14_01_光源路段与车流诊断.txt) | 21260–21398 | `initDiagSystem` 21266、`f1` 21268、`f2` 21269、`f3` 21270 |
| [MOD_14_02 · 帧耗时与诊断注册表](parts/16_MOD_14_诊断与复现/MOD_14_02_帧耗时与诊断注册表.txt) | 21399–21554 | `DIAG.recordStutter` 21400、`D.frameStats` 21415、`D.framePercentiles` 21428、`D.frameBuckets` 21442 |
| [MOD_14_03 · 场景辅助线框](parts/16_MOD_14_诊断与复现/MOD_14_03_场景辅助线框.txt) | 21555–21690 | `ensureWirePool` 21556、`mkLineMat` 21565、`mkWireMat` 21566、`mkLM` 21608 |
| [MOD_14_04 · 着色器巡检与错误报告](parts/16_MOD_14_诊断与复现/MOD_14_04_着色器巡检与错误报告.txt) | 21691–21753 | `DIAG.checkShaderPrograms` 21692、`DIAG.tripNaN` 21715、`DIAG.buildReportText` 21724、`DIAG.buildErrorPacket` 21751 |
| [MOD_14_05 · 诊断面板与定格控制](parts/16_MOD_14_诊断与复现/MOD_14_05_诊断面板与定格控制.txt) | 21754–21892 | `syncTriggerBadge` 21768、`DIAG.refreshUI` 21773、`DIAG.setOpen` 21787、`DIAG.setMini` 21802 |
| [MOD_14_06 · 复现锁与定点截图及加载入口](parts/16_MOD_14_诊断与复现/MOD_14_06_复现锁与定点截图及加载入口.txt) | 21893–21995 | `window.LIGHTRAIN_SEED.value` 21895、`window.LIGHTRAIN_SEED.active` 21896、`window.LIGHTRAIN_SEED.calls` 21897、`window.LIGHTRAIN_SEED.reseed` 21899 |

## END 页面结尾

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [END_01 · 文档结束与尾部空行](parts/17_END_页面结尾/END_01_文档结束与尾部空行.txt) | 21996–21999 | — |
