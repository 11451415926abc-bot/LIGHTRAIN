# 灯雨 LIGHTRAIN · R4 中央镜对照版

试用版本是 release/LIGHTRAIN_VAULT1_R4.html。日常稳定基线是 release/LIGHTRAIN_VAULT1_R3.html。A、B、C 是固定随机种子的独立实验版。没有修改 R3 文件。回退时关闭实验页，打开 R3。各版本保留原有存档逻辑，若浏览器共享同一站点存储，试驾里程可能计入记录。可用单独浏览器配置做隔离测试。

- A 保持原中央镜刷新与画质。
- B 保留上车前的画面，在驾驶中暂停常规中央镜绘制。启动、恢复设备、后台预热保留。B 的中央镜不能反映实时交通。
- C 在 A 上加一次对向车预热。R4 试用版则直接从 R3 加同一小段代码，不含实验随机序列和管线采集钩子。使用 WebGPU 时生效，附加 ?rearWarm=0 可禁用。启动时可能增加等待，请参考报告限制。
- 对照版沿用 R3 的主画面、雨水、建筑、车流模型、车内手机选择、物理、帧率门限和动态分辨率策略。固定视觉、车流、天气及路段随机序列用于比较，会改变每局随机性。具体选项及种子见 checks/r4-build.py。
- 结果见 LIGHTRAIN-R4.html。scratch/r4 中五份 ZIP 都是云端软件渲染采样。没有包含个人手机的原始记录。

## 可选手机短测

已有实验足以决定暂不降质。若要判断本机效果，可以在相同浏览器、横屏分辨率、刷新率、温度和供电条件下，保持暴雨、车载 18 Pro Max、AEB 2。每次重新打开文件，尽量相同时间起步，直行加速 20–30 秒，避免打开面板或切后台。有顿挫可按「记一下」。停稳、松开油门、解除巡航后，点 DIAG → 结束记录并下载 ZIP。重复同版时把结果分开保存。A、B 各一次只能初筛，更可靠的顺序是 A、B、B、A。无需跑满十分钟。

## 离线复核

在解压目录运行下列命令。Python 使用 3.10+，构建及单元测试使用 Node.js 18+。先在空白输出路径构建，再与 release 比较。

```sh
python checks/r4-build.py
python checks/r4-warm.py
node build/pack.cjs source/LIGHTRAIN_VAULT1_R4.html scratch/check-R4.html
cmp scratch/check-R4.html release/LIGHTRAIN_VAULT1_R4.html
node build/pack.cjs source/LIGHTRAIN_VAULT1_R4_A.html scratch/check-A.html
node build/pack.cjs source/LIGHTRAIN_VAULT1_R4_B.html scratch/check-B.html
cmp scratch/check-A.html release/LIGHTRAIN_VAULT1_R4_A.html
cmp scratch/check-B.html release/LIGHTRAIN_VAULT1_R4_B.html
node checks/r4-mirror.cjs
node checks/r4-cadence.cjs scratch/r4/synthetic-test/synthetic
python checks/r4-acceptance.py
python checks/r4-compare.py scratch/r4/1A.zip scratch/r4/2B.zip scratch/r4/3B.zip scratch/r4/4A.zip
python checks/r4-probe.py
python checks/r4-report.py
```

复算输出 first36、first10s 和辅助窗口 first10AfterSubmit 各列依次为间隔个数、合计毫秒、累计超时毫秒、最大毫秒。首个窗口按提交次数，后两个按上车后、首提交后各十秒内首尾都在窗口的间隔统计。null 表示无有效样本。heldTotal 是整份记录跳过的机会数。浏览器前后台切换、记录损坏或条件不符时勿合并。报告生成器针对附带的五份云端样本，文字分析只适用于这组数据。

独立重跑需 Python Playwright、Linux 系统 Chromium 及 SwiftShader。保留原始样本，另复制目录并将副本的 scratch/r4 移走，然后依序执行 python checks/r4-run.py A 1、B 2、B 3、A 4。追加验证单独执行 python checks/r4-run.py C 5。脚本使用真实浏览器时钟，直接封存内存快照，不含停车进面板的过程。第四轮导出后另查场景对象，查询结果只用于解释该轮。软件测试不代表手机性能。

## 试用版启动验收说明

第一次运行检查脚本时仅指定 ANGLE SwiftShader，未显式指定 Vulkan 后端。浏览器报 Instance dropped in popErrorScope，且检查要求在封面读回的对向车坐标必须严格等于出生点 −42，实际约 −40.73。保留 scratch/drive4-failed.log。这轮未通过，不纳入任何性能结论。复测改用 A/B 同一套 Vulkan SwiftShader 参数与暴雨设置。

坐标检查的时机也有误。主循环在封面就会执行 update，lrRef1CreateStepper 只检查 ready3D，stepWorldAndTraffic 会继续按照车速和帧步推进对向车。改为两个检查。同步单测在绘制和异常退出时精确核对 −42 与世界矩阵恢复。浏览器测试检验封面初期对向车在 30 米以外的前方，同时要求已进行两次镜面提交。此测试不覆盖设备失效恢复。

复测脚本为 checks/r4-drive.py。可在同一 Linux 环境执行 VK_ICD_FILENAMES=/usr/lib/chromium/vk_swiftshader_icd.json python checks/r4-drive.py。该脚本检查出车、加速、刹车和从 DIAG 导出。13 组模拟记录和 5 种损坏检测见 scratch/r4-unit.log。合成数据仅用于检查校验机制。

复测实际通过，封面车辆 Z 约 −40.87，预热及正常镜面共提交两次。启动、加速、刹停和下载完成，无浏览器错误。导出 25 行原始回调和 25 行详细帧，复算一致。此为功能检查，未验证长途表现。
