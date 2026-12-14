# V51B · WebGPU 默认开启的实机测试版 · 分区索引

`V51B_webgpu默认开_实机测试.html`　·　120 个分区　·　20,440 行　·　1,049,861 字节

分区的行号对应上传原件。每行末尾的 LF、文档前后的空行及注释原样保留。分区内行号等于原行号减去分区起始行号再加 1。

[符号索引](符号索引.csv) 收录 715 条具名声明或方法，列出定义起止位置、跨区终点和同名调用行。调用位置按 JS 语法树中的直接调用名匹配，存在同名作用域和动态绑定的限制。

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
| [MOD_00_04 · Three引擎多源加载](parts/02_MOD_00_版本和引擎加载/MOD_00_04_Three引擎多源加载.txt) | 1012–1075 | `THREE_CDNS` 1015、`setLoadProgress` 1022、`loadThree` 1031、`fetchText` 1041 |

## MOD_01 驾驶配置与订单

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_01_01 · 驾驶常量与乘客订单生成](parts/03_MOD_01_驾驶配置与订单/MOD_01_01_驾驶常量与乘客订单生成.txt) | 1076–1165 | `CONFIG` 1080、`AEB_DETECT_TIERS` 1096、`STATIONS` 1103、`PASSENGER_POOL` 1108 |

## MOD_02 手机与存档

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_02_01 · 手机型号与本地存档迁移](parts/04_MOD_02_手机与存档/MOD_02_01_手机型号与本地存档迁移.txt) | 1166–1242 | `PHONE_MODELS` 1170、`SAVE_KEY_V49` 1187、`STORAGE` 1188、`STORAGE.load` 1191 |

## MOD_03 音频与电台

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_03_01 · 声音通道与合成初始化](parts/05_MOD_03_音频与电台/MOD_03_01_声音通道与合成初始化.txt) | 1243–1473 | `AUDIO` 1247、`AUDIO.setPaused` 1261、`AUDIO._makeStereoPinkBuf` 1279、`rand` 1285 |
| [MOD_03_02 · 雨声风噪与动力声更新](parts/05_MOD_03_音频与电台/MOD_03_02_雨声风噪与动力声更新.txt) | 1474–1558 | `AUDIO.update` 1474 |
| [MOD_03_03 · 鸣笛雨刷与车辆环境音效](parts/05_MOD_03_音频与电台/MOD_03_03_鸣笛雨刷与车辆环境音效.txt) | 1559–1749 | `AUDIO.playHorn` 1559、`AUDIO._playTone` 1574、`AUDIO.playClick` 1593、`AUDIO.playLock` 1597 |
| [MOD_03_04 · 车载音乐播放器](parts/05_MOD_03_音频与电台/MOD_03_04_车载音乐播放器.txt) | 1750–1860 | `RADIO_PLAYER` 1751、`RADIO_PLAYER._revokeBlobs` 1762、`RADIO_PLAYER._ensureEl` 1768、`RADIO_PLAYER.registerTracks` 1780 |

## MOD_04 状态与环境

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_04_01 · 输入与驾驶状态](parts/06_MOD_04_状态与环境/MOD_04_01_输入与驾驶状态.txt) | 1861–1984 | `INPUT` 1865、`STATE` 1867 |
| [MOD_04_02 · 四档天气参数与插值字段](parts/06_MOD_04_状态与环境/MOD_04_02_四档天气参数与插值字段.txt) | 1985–2042 | `WEATHER_PRESETS` 1986、`WEATHER_ENV_KEYS` 2037 |
| [MOD_04_03 · 街区预设与轮换](parts/06_MOD_04_状态与环境/MOD_04_03_街区预设与轮换.txt) | 2043–2133 | `DISTRICTS` 2044、`DISTRICT_ORDER` 2094、`DISTRICT_MGR` 2095、`DISTRICT_MGR.pickNextId` 2099 |
| [MOD_04_04 · 环境状态与区域判断](parts/06_MOD_04_状态与环境/MOD_04_04_环境状态与区域判断.txt) | 2134–2260 | `ENV` 2135、`LIGHTRAIN_ENV` 2199、`LIGHTRAIN_ENV.getWeather` 2200、`LIGHTRAIN_ENV.listWeathers` 2201 |

## MOD_05 界面更新

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_05_01 · HUD与夜班统计](parts/07_MOD_05_界面更新/MOD_05_01_HUD与夜班统计.txt) | 2261–2334 | `UI` 2265、`UI.toast` 2273、`UI._syncHUD` 2280、`UI.updateHUD` 2298 |

## MOD_06 渲染与材质

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_06_01 · 场景对象与渲染管线](parts/08_MOD_06_渲染与材质/MOD_06_01_场景对象与渲染管线.txt) | 2335–2490 | `RAIN_COUNT` 2347、`MIRROR_RT` 2354、`GLASS_GPU` 2358、`GLASS_RAIN_UNIFORMS` 2360 |
| [MOD_06_02 · 座舱雨丝天穹及雨帘参数](parts/08_MOD_06_渲染与材质/MOD_06_02_座舱雨丝天穹及雨帘参数.txt) | 2491–2564 | `CABIN_SHADER_UNIFORMS` 2492、`RAIN_SHADER_UNIFORMS` 2513、`SKY_SHADER_UNIFORMS` 2539、`CURTAIN_SHADER_UNIFORMS` 2551 |
| [MOD_06_06 · 湿路参数与共用GLSL](parts/08_MOD_06_渲染与材质/MOD_06_06_湿路参数与共用GLSL.txt) | 2565–2693 | `ROAD_SHADER_UNIFORMS` 2565、`GROUND_COMMON_GLSL` 2607 |
| [MOD_06_14 · 加色雾GLSL与湿路材质](parts/08_MOD_06_渲染与材质/MOD_06_14_加色雾GLSL与湿路材质.txt) | 2694–3045 | `ADDITIVE_FOG_FRAG_GLSL` 2694、`SHADER_HOOKS` 2703、`SHADER_HOOKS.installRoadWetShader` 2704、`mat.customProgramCacheKey` 2708 |
| [MOD_06_15 · 人行道湿滑材质](parts/08_MOD_06_渲染与材质/MOD_06_15_人行道湿滑材质.txt) | 3046–3147 | `SHADER_HOOKS.installSidewalkWetShader` 3047、`mat.customProgramCacheKey` 3051、`mat.onBeforeCompile` 3052 |
| [MOD_06_16 · 座舱与外饰着色器](parts/08_MOD_06_渲染与材质/MOD_06_16_座舱与外饰着色器.txt) | 3148–3354 | `SHADER_HOOKS.installCabinInteriorShader` 3149、`mat.customProgramCacheKey` 3154、`mat.onBeforeCompile` 3155、`SHADER_HOOKS.installExteriorEnvTintShader` 3340 |
| [MOD_06_17 · 建筑与伞面及树冠材质](parts/08_MOD_06_渲染与材质/MOD_06_17_建筑与伞面及树冠材质.txt) | 3355–3574 | `SHADER_HOOKS.installBuildingWetShader` 3356、`mat.customProgramCacheKey` 3363、`mat.onBeforeCompile` 3364、`SHADER_HOOKS.installWetUmbrellaShader` 3480 |
| [MOD_06_18 · 港湾湿滑与加色雾消隐](parts/08_MOD_06_渲染与材质/MOD_06_18_港湾湿滑与加色雾消隐.txt) | 3575–3667 | `SHADER_HOOKS.installBayWetShader` 3576、`mat.customProgramCacheKey` 3580、`mat.onBeforeCompile` 3581、`SHADER_HOOKS.installAdditiveFogFix` 3654 |
| [MOD_06_19 · 夜色衰减与路面参数同步](parts/08_MOD_06_渲染与材质/MOD_06_19_夜色衰减与路面参数同步.txt) | 3668–3816 | `registerNightFadeMat` 3668、`syncRoadShaderUniforms` 3677 |
| [MOD_06_20 · 画布纹理与实例矩阵工具](parts/08_MOD_06_渲染与材质/MOD_06_20_画布纹理与实例矩阵工具.txt) | 3817–3973 | `mkTex` 3818、`mkDynTex` 3832、`mkSharpScreenTex` 3843、`mkSharpScreenMat` 3853 |
| [MOD_06_21 · 夜城环境贴图与平铺工具](parts/08_MOD_06_渲染与材质/MOD_06_21_夜城环境贴图与平铺工具.txt) | 3974–4065 | `buildNightCityEnvMap` 3974、`mkRepeatTex` 4052、`wrapRepeatCanvasTex` 4058 |
| [MOD_06_22 · 木饰金属与内饰纹理](parts/08_MOD_06_渲染与材质/MOD_06_22_木饰金属与内饰纹理.txt) | 4066–4265 | `createWoodTextures` 4066、`createBrushedMetalTexture` 4094、`createBrushedMetalRoughnessTex` 4101、`createLeatherRoughnessTex` 4108 |
| [MOD_06_23 · 墙面湿路与人行道及港湾贴图](parts/08_MOD_06_渲染与材质/MOD_06_23_墙面湿路与人行道及港湾贴图.txt) | 4266–4449 | `createWallNormalTexture` 4266、`createWetRoadTextures` 4283、`createSidewalkTextures` 4381、`createBayConcreteTextures` 4430 |
| [MOD_06_24 · 沿街建筑原型表](parts/08_MOD_06_渲染与材质/MOD_06_24_沿街建筑原型表.txt) | 4450–4600 | `BUILDING_TYPES` 4451、`createVerticalSignTex` 4589 |
| [MOD_06_25 · 商铺立面贴图](parts/08_MOD_06_渲染与材质/MOD_06_25_商铺立面贴图.txt) | 4601–4865 | `createShopfrontTexture` 4601 |
| [MOD_06_26 · 高层窗格与塔楼贴图](parts/08_MOD_06_渲染与材质/MOD_06_26_高层窗格与塔楼贴图.txt) | 4866–5087 | `createUpperTowerTexture` 4866 |
| [MOD_06_27 · 油站充电站与停车场纹理](parts/08_MOD_06_渲染与材质/MOD_06_27_油站充电站与停车场纹理.txt) | 5088–5296 | `createGasStationTexSet` 5089、`createEvCanopyTexSet` 5160、`createOpenLotTexSet` 5193、`makeHoarding` 5223 |
| [MOD_06_28 · 接触阴影与几何合批](parts/08_MOD_06_渲染与材质/MOD_06_28_接触阴影与几何合批.txt) | 5297–5486 | `addBlobShadow` 5297、`scaleBoxUVy` 5318、`collapseBoxFaceGroups` 5329、`freezeStaticSubtree` 5350 |

## MOD_07 玻璃与水珠

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_07_01 · 雨滴高度与玻璃GLSL](parts/09_MOD_07_玻璃与水珠/MOD_07_01_雨滴高度与玻璃GLSL.txt) | 5487–5802 | `DROP_DOME_VERT` 5496、`DROP_DOME_FRAG` 5519、`GLASS_RAIN_VERT` 5533、`GLASS_RAIN_FRAG` 5541 |
| [MOD_07_02 · 水珠池与轨迹及雨刷物理](parts/09_MOD_07_玻璃与水珠/MOD_07_02_水珠池与轨迹及雨刷物理.txt) | 5803–6149 | `GLASS_SIM` 5804、`createGlassGpuLayer` 5809、`createGlassPool` 5853、`spawnGlassDrop` 5896 |
| [MOD_07_03 · 水珠打包与高度图渲染](parts/09_MOD_07_玻璃与水珠/MOD_07_03_水珠打包与高度图渲染.txt) | 6150–6268 | `packGlassPoolToGpu` 6151、`renderGlassRainHeightmaps` 6219 |
| [MOD_07_04 · 玻璃材质与雨滴初始化和逐帧同步](parts/09_MOD_07_玻璃与水珠/MOD_07_04_玻璃材质与雨滴初始化和逐帧同步.txt) | 6269–6446 | `createGpuGlassMaterial` 6270、`init3DGlassRain` 6316、`update3DGlassRain` 6361 |

## MOD_08 驾驶舱建模

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_08_01 · 机位扫光与座舱材质](parts/10_MOD_08_驾驶舱建模/MOD_08_01_机位扫光与座舱材质.txt) | 6447–6587 | `rRectPath` 6452、`build3DCockpit` 6467、`fillRoundedRect` 6499、`makeSquircleGeo` 6506 |
| [MOD_08_02 · 引擎盖与仪表台和饰板](parts/10_MOD_08_驾驶舱建模/MOD_08_02_引擎盖与仪表台和饰板.txt) | 6588–6876 | `evalHood` 6593、`dashBumpFn` 6665、`dashRecessFn` 6672、`dashWrapFn` 6679 |
| [MOD_08_03 · 仪表投影与车机及实体按键](parts/10_MOD_08_驾驶舱建模/MOD_08_03_仪表投影与车机及实体按键.txt) | 6877–7122 | `mkSharpBtnTex` 6960、`drawAutoSymbol` 6995、`mkFaceBtn` 7084 |
| [MOD_08_04 · 中央通道与手刹和手机支架](parts/10_MOD_08_驾驶舱建模/MOD_08_04_中央通道与手刹和手机支架.txt) | 7123–7298 | — |
| [MOD_08_05 · 转向柱与方向盘](parts/10_MOD_08_驾驶舱建模/MOD_08_05_转向柱与方向盘.txt) | 7299–7465 | `buildSculptStalk` 7312、`makeTaperSpoke` 7346、`mkWheelPodTex` 7371、`shieldRad` 7412 |
| [MOD_08_06 · 车门窗框与玻璃](parts/10_MOD_08_驾驶舱建模/MOD_08_06_车门窗框与玻璃.txt) | 7466–7710 | `mkWinSwitch` 7544、`winTopY` 7574、`addRoofGrab` 7619 |
| [MOD_08_07 · 左右外后视镜总成](parts/10_MOD_08_驾驶舱建模/MOD_08_07_左右外后视镜总成.txt) | 7711–7925 | `evalMirrorContour` 7717、`buildMirrorShellGeo` 7728、`buildMirrorBezelGeo` 7760、`buildConformalShellPatch` 7799 |
| [MOD_08_08 · 前柱与顶棚天窗及阅读灯](parts/10_MOD_08_驾驶舱建模/MOD_08_08_前柱与顶棚天窗及阅读灯.txt) | 7926–8144 | `mkFrameGeo` 8080 |
| [MOD_08_09 · 内后视镜与三相机及前挡雨刷](parts/10_MOD_08_驾驶舱建模/MOD_08_09_内后视镜与三相机及前挡雨刷.txt) | 8145–8240 | `make3DWiper` 8208、`m4` 8212 |
| [MOD_08_10 · 座椅乘客与前灯及静态优化](parts/10_MOD_08_驾驶舱建模/MOD_08_10_座椅乘客与前灯及静态优化.txt) | 8241–8467 | `makeErgonomicSeat` 8242、`isInNoCastParent` 8389、`isUnderNoCast` 8444 |

## MOD_09 屏幕与后视镜

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_09_01 · 仪表与抬头显示及手机切换](parts/11_MOD_09_屏幕与后视镜/MOD_09_01_仪表与抬头显示及手机切换.txt) | 8468–8745 | `updateClusterTexture` 8470、`drawModernWingBar` 8506、`updateHudTexture` 8651、`getActivePhoneModel` 8688 |
| [MOD_09_02 · 手机导航与道路绘制](parts/11_MOD_09_屏幕与后视镜/MOD_09_02_手机导航与道路绘制.txt) | 8746–9089 | `updatePhoneTexture` 8747、`drawNavMap` 8765、`zToY` 8767 |
| [MOD_09_03 · 导航横幅与手机界面](parts/11_MOD_09_屏幕与后视镜/MOD_09_03_导航横幅与手机界面.txt) | 9090–9242 | `drawNavBanner` 9091、`drawCard` 9166、`drawStatusCard` 9171、`drawCenterActionCard` 9178 |
| [MOD_09_04 · 中控触控与电台屏幕](parts/11_MOD_09_屏幕与后视镜/MOD_09_04_中控触控与电台屏幕.txt) | 9243–9454 | `resolveRadioScreenAction` 9244、`updateRadioTexture` 9280、`drawTileBox` 9289、`fmtMMSS` 9431 |
| [MOD_09_05 · 镜面材质与曝光同步](parts/11_MOD_09_屏幕与后视镜/MOD_09_05_镜面材质与曝光同步.txt) | 9455–9570 | `createRealMirrorMat` 9456、`syncMirrorShaderUniforms` 9542 |
| [MOD_09_06 · 三镜剔除与分帧渲染](parts/11_MOD_09_屏幕与后视镜/MOD_09_06_三镜剔除与分帧渲染.txt) | 9571–9816 | `_mirHide` 9583、`_mirHideArr` 9588、`_mirSetArrVis` 9592、`_mirRestoreAll` 9596 |

## MOD_10 世界构建

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_10_01 · 港湾与停车区](parts/12_MOD_10_世界构建/MOD_10_01_港湾与停车区.txt) | 9817–10044 | `createTrapezoidBayObject` 9818、`makeApronGeo` 9829、`btGeo` 9909、`addStud` 9977 |
| [MOD_10_02 · 龙门架与导航标牌](parts/12_MOD_10_世界构建/MOD_10_02_龙门架与导航标牌.txt) | 10045–10202 | `createHighwayGantryObject` 10046、`m4` 10051、`updateHighwayGantrySign` 10102、`drawDownArrow` 10131 |
| [MOD_10_03 · 特殊地块和服务设施](parts/12_MOD_10_世界构建/MOD_10_03_特殊地块和服务设施.txt) | 10203–10569 | `_bldgMat4` 10203、`_addMergedStatic` 10208、`_buildGasStation` 10218、`_buildEvSupercharger` 10332 |
| [MOD_10_04 · 沿街建筑建模](parts/12_MOD_10_世界构建/MOD_10_04_沿街建筑建模.txt) | 10570–10879 | `createDetailedBuilding` 10571、`makePlateTex` 10867、`makeTaxiTopTex` 10873 |
| [MOD_10_05 · 车灯光束与社会车辆共享几何](parts/12_MOD_10_世界构建/MOD_10_05_车灯光束与社会车辆共享几何.txt) | 10880–11077 | `createTaperedBeamTex` 10880、`getNpcShared` 10902、`getStations` 10906、`sampleSt` 10931 |
| [MOD_10_06 · 车灯光晕与车型零件](parts/12_MOD_10_世界构建/MOD_10_06_车灯光晕与车型零件.txt) | 11078–11312 | `makeNpcHaloMat` 11082、`m.customProgramCacheKey` 11085、`m.onBeforeCompile` 11086、`uvGen.generateTopUV` 11152 |
| [MOD_10_07 · 社会车辆装配](parts/12_MOD_10_世界构建/MOD_10_07_社会车辆装配.txt) | 11313–11533 | `createDetailedNPC` 11314、`frontZAt` 11425、`rearZAt` 11462 |
| [MOD_10_08 · 行人与乘客建模](parts/12_MOD_10_世界构建/MOD_10_08_行人与乘客建模.txt) | 11534–11814 | `getHumanShared` 11534、`createSeatedPassenger` 11556、`sgGeo` 11559、`cWrap` 11561 |
| [MOD_10_09 · 候车亭与斑马线和信号灯](parts/12_MOD_10_世界构建/MOD_10_09_候车亭与斑马线和信号灯.txt) | 11815–12159 | `createStationObject` 11815、`setStationAppearance` 11885、`updateCrosswalkCountdownTex` 11895、`resetCrosswalkPed` 11914 |
| [MOD_10_10 · 隧道纹理与天幕](parts/12_MOD_10_世界构建/MOD_10_10_隧道纹理与天幕.txt) | 12160–12281 | `makeTunnelWallTex` 12165、`makeTunnelWallNormalTex` 12210、`makeTunnelVaultTex` 12229、`makeSkyDomeTex` 12256 |
| [MOD_10_11 · 隧道壳体与入口照明及实例池](parts/12_MOD_10_世界构建/MOD_10_11_隧道壳体与入口照明及实例池.txt) | 12282–12675 | `createTunnelObject` 12282、`trackGeo` 12289、`makeJerseyBarrierGeo` 12344、`makePortalArchGeo` 12402 |
| [MOD_10_12 · 隧道配置与特殊路段排布](parts/12_MOD_10_世界构建/MOD_10_12_隧道配置与特殊路段排布.txt) | 12676–12861 | `configureTunnel` 12676、`placeSpecialSegment` 12794、`placeTunnel` 12852 |
| [MOD_10_13 · 跨海桥材质与海面](parts/12_MOD_10_世界构建/MOD_10_13_跨海桥材质与海面.txt) | 12862–13006 | `createCoastalBuildingFacadeTex` 12868、`createBridgeObject` 12898、`trackGeo` 12901、`riverMat.customProgramCacheKey` 12947 |
| [MOD_10_14 · 桥身主塔与悬索](parts/12_MOD_10_世界构建/MOD_10_14_桥身主塔与悬索.txt) | 13007–13189 | `makeBridgeBarrierGeo` 13028、`mkBrInst` 13069、`buildTowerMergedGeos` 13091、`pushBox` 13093 |
| [MOD_10_15 · 桥灯航标与海岸景物](parts/12_MOD_10_世界构建/MOD_10_15_桥灯航标与海岸景物.txt) | 13190–13429 | `makeApronEnd` 13283、`addCoastalLandmark` 13334 |
| [MOD_10_16 · 大桥配置与放置](parts/12_MOD_10_世界构建/MOD_10_16_大桥配置与放置.txt) | 13430–13550 | `configureBridge` 13430、`placeBridge` 13542 |

## MOD_11 场景初始化

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_11_01 · 渲染器与上下文恢复](parts/13_MOD_11_场景初始化/MOD_11_01_渲染器与上下文恢复.txt) | 13551–13621 | `init3D` 13552 |
| [MOD_11_02 · 场景雾与公共材质](parts/13_MOD_11_场景初始化/MOD_11_02_场景雾与公共材质.txt) | 13622–13816 | — |
| [MOD_11_03 · 座舱挂载与天空云穹](parts/13_MOD_11_场景初始化/MOD_11_03_座舱挂载与天空云穹.txt) | 13817–13937 | — |
| [MOD_11_04 · 道路与道牙及护栏](parts/13_MOD_11_场景初始化/MOD_11_04_道路与道牙及护栏.txt) | 13938–14021 | `prepDynInst` 13975 |
| [MOD_11_05 · 路灯实例与光斑和光池](parts/13_MOD_11_场景初始化/MOD_11_05_路灯实例与光斑和光池.txt) | 14022–14152 | `m4` 14026、`lampSpriteMat.customProgramCacheKey` 14077、`lampSpriteMat.onBeforeCompile` 14078 |
| [MOD_11_06 · 建筑材质与对象池](parts/13_MOD_11_场景初始化/MOD_11_06_建筑材质与对象池.txt) | 14153–14306 | — |
| [MOD_11_07 · 建筑槽位调度](parts/13_MOD_11_场景初始化/MOD_11_07_建筑槽位调度.txt) | 14307–14571 | `bldgSched.popFree` 14330、`bldgSched.pushFree` 14341、`bldgSched.pushRecent` 14349、`bldgSched.isOnCooldown` 14356 |
| [MOD_11_08 · 天际线与行道树](parts/13_MOD_11_场景初始化/MOD_11_08_天际线与行道树.txt) | 14572–14698 | `makeLimb` 14614、`m4` 14657 |
| [MOD_11_09 · 行人站台与桥隧和双向车流](parts/13_MOD_11_场景初始化/MOD_11_09_行人站台与桥隧和双向车流.txt) | 14699–14814 | — |
| [MOD_11_10 · 雨丝几何与点云及原着色器](parts/13_MOD_11_场景初始化/MOD_11_10_雨丝几何与点云及原着色器.txt) | 14815–15115 | — |
| [MOD_11_11 · 双层雨帘几何与材质](parts/13_MOD_11_场景初始化/MOD_11_11_双层雨帘几何与材质.txt) | 15116–15250 | — |
| [MOD_11_12 · 雨丝重置与画布尺寸](parts/13_MOD_11_场景初始化/MOD_11_12_雨丝重置与画布尺寸.txt) | 15251–15306 | `resetRainDrop` 15251、`resizeAll` 15296 |

## MOD_12 游戏循环

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_12_01 · 任务选址与建筑同步和屏幕标记](parts/14_MOD_12_游戏循环/MOD_12_01_任务选址与建筑同步和屏幕标记.txt) | 15307–15465 | `randomCrosswalkDist` 15312、`randomRideDist` 15320、`randomNextPickupOffset` 15321、`randomNextBayOffset` 15322 |
| [MOD_12_02 · 跟车变道与鸣笛让行](parts/14_MOD_12_游戏循环/MOD_12_02_跟车变道与鸣笛让行.txt) | 15466–15764 | `assignNpcDriverProfile` 15472、`assignOncomingProfile` 15510、`calcNpcFollowSpeed` 15529、`stepNpcLongitudinal` 15546 |
| [MOD_12_03 · 驾驶动力与制动转向](parts/14_MOD_12_游戏循环/MOD_12_03_驾驶动力与制动转向.txt) | 15765–16014 | `GEAR_LOW` 15765、`GEAR_HIGH` 15766、`GEAR_UP_NORM` 15767、`GEAR_DOWN_NORM` 15768 |
| [MOD_12_04 · 挡位油耗与前挡雾及桥隧过渡](parts/14_MOD_12_游戏循环/MOD_12_04_挡位油耗与前挡雾及桥隧过渡.txt) | 16015–16268 | — |
| [MOD_12_05 · 车身姿态与相机和车窗](parts/14_MOD_12_游戏循环/MOD_12_05_车身姿态与相机和车窗.txt) | 16269–16419 | — |
| [MOD_12_06 · 道路滚动与动态路灯](parts/14_MOD_12_游戏循环/MOD_12_06_道路滚动与动态路灯.txt) | 16420–16601 | `stepWorldAndTraffic` 16421 |
| [MOD_12_07 · 建筑队列与裁剪](parts/14_MOD_12_游戏循环/MOD_12_07_建筑队列与裁剪.txt) | 16602–16765 | — |
| [MOD_12_08 · 港湾路口与行人更新](parts/14_MOD_12_游戏循环/MOD_12_08_港湾路口与行人更新.txt) | 16766–16989 | — |
| [MOD_12_09 · 雾隐距离与对向车流](parts/14_MOD_12_游戏循环/MOD_12_09_雾隐距离与对向车流.txt) | 16990–17155 | — |
| [MOD_12_10 · 同向跟车与变道及车辆循环](parts/14_MOD_12_游戏循环/MOD_12_10_同向跟车与变道及车辆循环.txt) | 17156–17645 | — |
| [MOD_12_11 · 路牌与轮胎水雾及座舱扫光](parts/14_MOD_12_游戏循环/MOD_12_11_路牌与轮胎水雾及座舱扫光.txt) | 17646–17836 | — |
| [MOD_12_12 · 站台与乘客订单推进](parts/14_MOD_12_游戏循环/MOD_12_12_站台与乘客订单推进.txt) | 17837–17904 | — |
| [MOD_12_13 · 雨丝与乘客动画及雨刷灯光](parts/14_MOD_12_游戏循环/MOD_12_13_雨丝与乘客动画及雨刷灯光.txt) | 17905–18062 | `stepAtmosphereAndLighting` 17906 |
| [MOD_12_14 · 时钟与天气插值和闪电及场景雾](parts/14_MOD_12_游戏循环/MOD_12_14_时钟与天气插值和闪电及场景雾.txt) | 18063–18235 | — |
| [MOD_12_15 · 天穹雨帘与雨丝及灯光同步](parts/14_MOD_12_游戏循环/MOD_12_15_天穹雨帘与雨丝及灯光同步.txt) | 18236–18366 | — |
| [MOD_12_16 · 座舱玻璃与屏幕更新及总调度](parts/14_MOD_12_游戏循环/MOD_12_16_座舱玻璃与屏幕更新及总调度.txt) | 18367–18548 | `stepCabinAndScreens` 18368、`update` 18538 |

## MOD_13 交互与启动

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_13_01 · 座舱氛围灯与操作映射](parts/15_MOD_13_交互与启动/MOD_13_01_座舱氛围灯与操作映射.txt) | 18549–18766 | `AMBIENT_THEMES` 18559、`CABIN_FADE` 18567、`tickCabinFade` 18568、`applyCabinLighting` 18581 |
| [MOD_13_02 · 点击射线与拖动和输入复位](parts/15_MOD_13_交互与启动/MOD_13_02_点击射线与拖动和输入复位.txt) | 18767–18883 | `pick3DActionAt` 18767、`endCanvasDrag` 18800、`setGamePaused` 18825、`releaseAllInputs` 18838 |
| [MOD_13_03 · 前车雷达与天气档位切换](parts/15_MOD_13_交互与启动/MOD_13_03_前车雷达与天气档位切换.txt) | 18884–19037 | `syncTopBarOverlap` 18884、`closeWeatherBar` 18889、`closeRadarBar` 18894、`getAebCurSpeedBaseDist` 18900 |
| [MOD_13_04 · 音效巡航与出车和手机选择](parts/15_MOD_13_交互与启动/MOD_13_04_音效巡航与出车和手机选择.txt) | 19038–19218 | `toggleScreenSound` 19038、`toggleCruise` 19053、`reqFull` 19072、`syncPhoneDispatchBtn` 19089 |
| [MOD_13_05 · 接单开关与夜班及键盘输入](parts/15_MOD_13_交互与启动/MOD_13_05_接单开关与夜班及键盘输入.txt) | 19219–19297 | — |
| [MOD_13_06 · 存档载入与场景预热](parts/15_MOD_13_交互与启动/MOD_13_06_存档载入与场景预热.txt) | 19298–19481 | `onThreeReady` 19298 |
| [MOD_13_07 · 帧率闸门与动态分辨率](parts/15_MOD_13_交互与启动/MOD_13_07_帧率闸门与动态分辨率.txt) | 19482–19587 | `loop` 19482 |
| [MOD_13_08 · 更新与多遍渲染及卡顿记录](parts/15_MOD_13_交互与启动/MOD_13_08_更新与多遍渲染及卡顿记录.txt) | 19588–19700 | — |

## MOD_14 诊断与复现

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [MOD_14_01 · 光源路段与车流诊断](parts/16_MOD_14_诊断与复现/MOD_14_01_光源路段与车流诊断.txt) | 19701–19839 | `initDiagSystem` 19707、`f1` 19709、`f2` 19710、`f3` 19711 |
| [MOD_14_02 · 帧耗时与诊断注册表](parts/16_MOD_14_诊断与复现/MOD_14_02_帧耗时与诊断注册表.txt) | 19840–19995 | `DIAG.recordStutter` 19841、`D.frameStats` 19856、`D.framePercentiles` 19869、`D.frameBuckets` 19883 |
| [MOD_14_03 · 场景辅助线框](parts/16_MOD_14_诊断与复现/MOD_14_03_场景辅助线框.txt) | 19996–20131 | `ensureWirePool` 19997、`mkLineMat` 20006、`mkWireMat` 20007、`mkLM` 20049 |
| [MOD_14_04 · 着色器巡检与错误报告](parts/16_MOD_14_诊断与复现/MOD_14_04_着色器巡检与错误报告.txt) | 20132–20194 | `DIAG.checkShaderPrograms` 20133、`DIAG.tripNaN` 20156、`DIAG.buildReportText` 20165、`DIAG.buildErrorPacket` 20192 |
| [MOD_14_05 · 诊断面板与定格控制](parts/16_MOD_14_诊断与复现/MOD_14_05_诊断面板与定格控制.txt) | 20195–20333 | `syncTriggerBadge` 20209、`DIAG.refreshUI` 20214、`DIAG.setOpen` 20228、`DIAG.setMini` 20243 |
| [MOD_14_06 · 复现锁与定点截图及加载入口](parts/16_MOD_14_诊断与复现/MOD_14_06_复现锁与定点截图及加载入口.txt) | 20334–20436 | `window.LIGHTRAIN_SEED.value` 20336、`window.LIGHTRAIN_SEED.active` 20337、`window.LIGHTRAIN_SEED.calls` 20338、`window.LIGHTRAIN_SEED.reseed` 20340 |

## END 页面结尾

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [END_01 · 文档结束与尾部空行](parts/17_END_页面结尾/END_01_文档结束与尾部空行.txt) | 20437–20440 | — |
