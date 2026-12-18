# 《灯雨》原生版本构建与验证

## P0 基准与版本连续性

- 恢复来源：冻结 35047c16。运行源码按 `baseline/SOURCE-SHA256.txt` 独立核验；候选使用隔离副本，不改冻结和工作树，不改 HTML、不提交远端。
- 基准 APK：`LIGHTRAIN-0.2.2-arm64.apk`，应用 ID `net.lightrain.freeride`，versionCode **4**，保留原公共证书。上一发行 0.2.1 为同一 ID 和证书/versionCode 3；不把旧 APK 改名当新包。继续集成的诊断候选要使用递增 code，不覆盖这份基准文件。
- 基准不含新诊断；只复用以前发过的 Android 图标，Android 导出配置单独维护，游戏配置 `project.godot` 保持原样。
- 游戏入口 `res://main.tscn`。ARM64、Godot Mobile/Vulkan；不带 WebView/HTML 渲染、不自动退回 OpenGL，不申请 Android 网络权限。

## 工具链与可重跑构建

已使用 Godot **4.8.stable.official.6b1d9928d** 及同版本官方预构建 Android 发布模板（非 Gradle 构建流程），OpenJDK **21.0.13.1**，Android SDK 平台 **36**、build-tools **36.1.0**，Python **3.11+**、Bash 和 GNU/Linux 基本工具。二进制输入 SHA-256 见候选的 `toolchain.txt`，SDK 和模板不随源码包分发。

从工程或源码解包根目录执行，输出目录必须是**新目录**：

```sh
(cd work/project && sha256sum -c ../../baseline/SOURCE-SHA256.txt)
export GODOT_BIN=/path/to/Godot_v4.8-stable_linux.x86_64
export JAVA_HOME=/path/to/jdk-21
export ANDROID_SDK_ROOT=/path/to/android/sdk
export LR_ANDROID_TEMPLATE=/path/to/4.8.stable/android_release.apk
export LR_SIGN_KEYSTORE=/private/path/to/original-release-keystore
export LR_SIGN_PASS_FILE=/private/path/to/original-release-password-file
bash build/build-android.sh candidates/clean-rebuild
```

`version.txt` 应和模板在同一目录。原签名私钥与密码单独安全保管，不打包、不记录于日志、不发送。不同证书签名不能覆盖先前安装的包。脚本按 227 项冻结校验、干净导入、无窗口启动、未签名导出、修复模板 Provider 重名并复核、恢复模板主题图标引用、16KiB 对齐、原证书签名、复核清单/ELF/签名顺序执行。输出 `static-apk.json`、`install-continuity.json`、`APK-SHA256.txt`。复现目标是固定源码、工具链、包清单和签名身份；ZIP 时间戳等可能使重跑 APK 哈希不同，不能把一次校验值视为跨构建恒定。

## 手机安装与回滚限制

下载 APK 后从手机文件管理器点安装，按 Android 提示临时允许该来源安装，安装后可关闭该权限。要求 ARM64、Android 7.0（API 24）或更新且设备确实支持 Godot Vulkan Mobile；Find X9 Pro 是唯一首要目标。官方旧包保持原签且版本低于 4 时应能按 Android 规则覆盖，**未对手机实际安装、启动或存档连续性做验证**，不要先卸载，卸载通常会清掉本地数据。新版覆盖之后，Android 一般不会让低 versionCode 的旧 APK 直接覆盖；工程上使用冻结源码与更高 versionCode 另建同签回退包，保留存档格式相容性再实测。未确认 Android 实机安装和持久性能，不把包校验或 Linux 运行当真机验收。
