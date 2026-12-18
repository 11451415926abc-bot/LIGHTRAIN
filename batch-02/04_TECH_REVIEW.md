# 历史技术审查、设计思路和未验证假设

本文件保留本窗口旧助手的主要技术意见，供新模型独立复核。静态源码阅读不是图形运行测试；所有路径/行号均以所指旧版本为准，不强制执行既有建议。对于具体硬件数据、引擎特性、工具支持和模型能力，建议按当前官方文档及实测重新核实，而不是引用旧回复中可能过时或无法随包复核的数字。

## HTML RAINSCENE1
- 完整包有38分区、2,375,715字节原HTML，Three.js r187、TSL、WebGPU、ACES Filmic、PBR、PMREM环境贴图、动态分辨率、实例化与流式加载、诊断和固定seed等。38分区按source/parts.json的orderedParts连接，城区11分区位于MOD_12前后半之间。读取说明包含重建/校验命令，修改用`python rebuild.py --edited`（原文件不覆盖）。
- 原助手静态审查定位：`game/city/civic-models.js` 基础配色 FAR、VAR、WARM，低明度灰蓝、灰绿、灰褐及二次混色。旧版本思路导致材质与夜景照明混淆，建议按真实建筑材质色板再由环境光形成夜间效果；色板仅示例，非硬约束。
- `civic-models.js` 约228–269行：窗户大量共享矩形底板、暖色发光几何、竖框、窗台；应依据业态使用不同结构，近窗/室内、玻璃和反射可采用实际模型或可接受的近似。原助手指出便利店门头约地块56%宽、高0.68米，`signs.js` 图集BOX 236×60、STRIP 236×22、WIDE 236×16；字体受高度及附加装饰挤压。可核实实际屏幕像素和观察距离，不把参数本身当唯一验收标准。
- `fuel-site.js` 顶部注释表明只是路边景物而非玩法/灯光。原助手指出连续边界、accessWidth=0、vehicleAccess=false及专用地块跳过普通店面补光；当前代码未证明可驶入。设计上明亮顶棚、加油机、品牌灯带、开阔入口、合理车道及受光倒影。若用户要可进入，验证碰撞与出入而非只做视觉开口。
- `new-city.js` 约429–432行的wall/window共享材质对性能有利但可能限制差异；约437–481行采用PlaneGeometry和AdditiveBlending的店前光斑，不能仅靠它产生真实墙面、柱子、屋檐受光。建议共享材质库与场景关联局部照明/反射。
- `MOD_06_SHADERS_PBR.js` 的buildNightCityEnvMap（原助手定位3468附近）用512×256程序化Canvas夜景环境纹理/PMREM；是泛化反射，不一定和实际店铺相对应。可以保留基础环境反射，再探索与真实灯源位置关联的反射。
- `MOD_07_GLASS_RAIN.js` 原助手看到renderGlassRainHeightmaps为空函数，createGpuGlassMaterial为透明MeshPhysicalMaterial；旧GLSL路径可能不参与现用节点渲染。建议核对实际生效路径，再考虑用现有水滴模拟数据接入屏幕空间采样、法线扰动/折射，不必重写整个运动模拟。
- BLOOM_REQ（MOD_00_SHIELD_LOADER）曾被指出是预留而非完整HDR bloom。需查实际渲染路径，避免用光晕和配置名称证明效果。保护仪表清晰和暗部层次。
- 原助手对截图的主观评分：雨夜7.5、座舱7.5、道路7、建筑3、材质配色2.5、窗2、商业辨识2、建筑夜间照明2、整体协调3.5/10。不是客观测量，不要求新模型复用。VAULT1旧图有更好的整体视觉氛围，但完整VAULT1源码未上传；不能追溯所有差异。
- 用户最终重点不是每栋房子的参数，而是旧版那种极致雨夜场景，漂亮建筑、灯光、水倒影、反射和折射，允许取消曾经不合理限制。禁止将历史HTML指令错误当成原生主线当前任务。

## Godot 冻结 35047c16 与 P0 0.2.2
- 冻结工程是完整原生Godot工程，Godot 4.8.stable、Mobile/Vulkan，入口project/main.tscn；参考清远清城、广州花都，原生无尽分段续接、双车型NPC、座舱、中央真实后景镜、两款车内手机Clarity10/Fold N6、物理灯光控制、存档；不做外后视镜；UI意向为Apple式清晰层级；HTML继续保留接单，APK移除。早期APK小样并非本包。
- 原助手静态审查：`world/native_street/street_block.gd` 使用BoxMesh/MultiMesh共享实例；少数立面变体，单街区364实例上限、较低发光强度、部分批次关闭投影；中央后视镜384×128约30Hz、商铺玻璃掠射角反光近似。应复核细节和实际运行，不能简单把引擎更换等同美术能力升级。保留无尽路、座舱、存档等成熟功能。
- P0构建：0.2.2/versionCode4，应用ID net.lightrain.freeride，ARM64，签名与16KiB对齐记录在源包；前0.2.1 versionCode3。APK SHA-256 02168bc5b40645a278b0bc8a1dfa2eafe98a46230d8347345718d0374424d95f 是记录中的二进制哈希，实际APK未在本迁移中独立获取。冻结文件无变化。构建工具链/签名密钥不随包提供；详见BUILD_RELEASE.md。用户无需卸载旧版或删除存档来处理签名冲突。
- 0.2.2启动问题：`ui/arrival.gd` set_world_ready控制enter.disabled和PREPARING ROAD文案；原助手定位`main.gd`、`world/endless_live_world.gd` world_tick/first_vision_ready、`world/endless_stream.gd` ready_around、`world/native_street/street_window.gd`和district_pool.gd等链路。录屏只有14.86秒，未能证明永久死锁。报告称0.2.5已修复基本入座驾驶，当前不是继续猜旧bug的任务。

## GPU与路线建议（历史研究，需新模型独立验证）
- 目标芯片Dimensity 9500 / Mali-G1 Ultra MC12，手机OPPO Find X9 Pro。原助手引用过厂商峰值提升和UL用户成绩中位数（用户要求非媒体实测）；数值未随包保存原始网页证据，不可据此预测游戏FPS。曾提到Steel Nomad Light稳定度52%，只能作为持续负载警示，不能当用户手机具体结论。用户希望真实长程、发热、降频等证据。
- 原生APK的潜在优势是成熟资产管线、系统/资源控制和GPU诊断；并非APK格式自动提高画质或性能。Godot Mobile与Forward+功能及成本有差异（SSR/后期特性等），可用同一实际场景对照，是否适合目标Android驱动需核实；硬件光追非默认可用。
- 实测可考虑逐帧时间、P95/P99、1% low、卡顿位置、CPU/GPU有效指标、分辨率、内存、资源上传、温控、后视镜。GPU时间无法测时标不可用；Android Perfetto/AGI、RenderDoc、Arm工具等要看支持条件，用户无需承担复杂电脑调试。历史30/60FPS、30分钟是研究目标，非硬性运行配置。
- P1最优先是证明真实的完整雨夜街景样板，P2才扩展性能判断；允许并行。若云端完整软件Vulkan图形取证失败，考虑实际硬件渲染环境、可回放固定路线、可导出图像/诊断的轻量真机候选等实际可行手段。是否有权限、可用硬件及工具不能预设。
- 最根本风险：模型同系列审美盲区、资产生产质量、持续任务调度不明、完整场景图形反馈缺失、过度工程化与大量低质量扩展。外部成熟资产和工具可弥补，但质量和许可、整合成本需实际验证。新模型可以质疑所有历史技术选型，提出更好的方案。
