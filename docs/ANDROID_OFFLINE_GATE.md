# 安卓原生构建的离线续接门
核查于 2026-12-19 11:58 +08。官方 Gradle 8.14.5、JDK17、Android SDK 36/Godot4.8 已核；最先失败为 AGP 8.13.2 marker→实现的解析。现有原始官方 marker POM 不代表实现 JAR，更不代表能离线。没有现成完整 cache、公共 Maven repo 身份闭包或已获准可用于此私工程的额外构建环境。Java网络受限，绝不改路或绕开；无新APK，也不授予新增费用或外传代码。

若未来取得合法可信的同配置完整闭包：以 Godot 实际发出的 unsigned release 任务和 Linux host/ARM64 variant 为准。清单需逐项包括原坐标、官方仓来源、固定相对路径、SHA-256或已核校验、已选解析边、原插件 marker 和实现、POM/.module/parent/BOM、原JAR/AAR和含AAPT2在内实际host变体；只配Kotlin/AGP或一张锁文件都不算。官方 Gradle 标准做法是在隔离目录按原 Maven 布局声明可信本地仓，维持源仓顺序和原坐标、元数据及版本，或按相同 Gradle/仓库身份还原有效依赖缓存；实际运行干净 --offline 来证明闭包。本项目不猜传递制品、不造标记和清单、不使用 flatDir 略过元数据、不反复执行已知失败的联网构建。

前提变化才续接：获得上述真实闭包，或一个明确获准且可跑实际构建的独立环境。先验构件和依赖来源，再验独立包ID和Provider、min29/target36、Vulkan true型字段、ARM64/16KiB、无签名的实验工件边界；真机安装、同签名更新和运行时性能均后验。正式旧0.2.5签名、HTML、历史冻结与独立顾问档案不改。安卓阻塞不倒推美术试验和功能证据无效；连续灰暗/假光问题已实测失败，当前不再重复小灯、曝光、旧GI、廉价软Vulkan或无窗口新几何。只有新验证路径有证据才开下一项。

官方参考：[Gradle仓类型](https://docs.gradle.org/8.14.5/userguide/supported_repository_types.html)，[Gradle插件标记](https://docs.gradle.org/8.14.5/userguide/plugins_intermediate.html)，[依赖元数据](https://docs.gradle.org/8.14.5/userguide/supported_metadata_formats.html)。
