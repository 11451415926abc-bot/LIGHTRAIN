# V51-A · GPU 探针页 · 分区索引

`V51-A_灯雨LIGHTRAIN_GPU探针页.html`　·　16 个分区　·　1,030 行　·　59,022 字节

分区的行号对应上传原件。每行末尾的 LF、文档前后的空行及注释原样保留。分区内行号等于原行号减去分区起始行号再加 1。

[符号索引](符号索引.csv) 收录 42 条具名声明或方法，列出定义起止位置、跨区终点和同名调用行。调用位置按 JS 语法树中的直接调用名匹配，存在同名作用域和动态绑定的限制。

下方列出各分区的前几个入口。点分区名打开原始片段。分区可处在同一函数内部，按清单顺序拼合后运行。


## PAGE 探针界面

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [PAGE_01 · 文档头与样式](parts/01_PAGE_探针界面/PAGE_01_文档头与样式.txt) | 1–79 | — |
| [PAGE_02 · 设备判定与检测面板](parts/01_PAGE_探针界面/PAGE_02_设备判定与检测面板.txt) | 80–155 | — |
| [PAGE_03 · 负载面板与报告区域](parts/01_PAGE_探针界面/PAGE_03_负载面板与报告区域.txt) | 156–201 | — |

## CHECK 环境与设备

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [CHECK_01 · 工具函数与状态](parts/02_CHECK_环境与设备/CHECK_01_工具函数与状态.txt) | 202–237 | `$` 206、`kv` 207、`setVerdict` 213、`toast` 214 |
| [CHECK_02 · 设备环境与安全上下文](parts/02_CHECK_环境与设备/CHECK_02_设备环境与安全上下文.txt) | 238–282 | `collectEnv` 239、`schemeLabel` 261、`probeSecure` 268 |
| [CHECK_03 · 请求WebGPU适配器](parts/02_CHECK_环境与设备/CHECK_03_请求WebGPU适配器.txt) | 283–326 | `probeWebGPU` 284 |
| [CHECK_04 · 适配器信息与功能和限制](parts/02_CHECK_环境与设备/CHECK_04_适配器信息与功能和限制.txt) | 327–391 | `LIMIT_KEYS` 328、`probeAdapterInfo` 329、`FEAT_LIST` 373、`probeFeatures` 374 |
| [CHECK_05 · 创建设备与三角形及像素回读](parts/02_CHECK_环境与设备/CHECK_05_创建设备与三角形及像素回读.txt) | 392–525 | `WGPU_TRI` 393、`probeDeviceAndTriangle` 404 |
| [CHECK_06 · 浏览器与系统版本](parts/02_CHECK_环境与设备/CHECK_06_浏览器与系统版本.txt) | 526–566 | `probeUA` 527 |

## LOAD 图形负载

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [LOAD_01 · WebGL2基线与刷新率](parts/03_LOAD_图形负载/LOAD_01_WebGL2基线与刷新率.txt) | 567–606 | `probeGLite` 568、`measureHz` 591、`frame` 594 |
| [LOAD_02 · WebGL2负载](parts/03_LOAD_图形负载/LOAD_02_WebGL2负载.txt) | 607–690 | `VS` 608、`FS` 609、`stressGL` 627、`sh` 640 |
| [LOAD_03 · WebGPU负载](parts/03_LOAD_图形负载/LOAD_03_WebGPU负载.txt) | 691–806 | `WGPU_STRESS` 692、`stressGPU` 734、`cleanup` 746、`frame` 768 |
| [LOAD_04 · 双后端负载调度](parts/03_LOAD_图形负载/LOAD_04_双后端负载调度.txt) | 807–850 | `runLoads` 808 |

## REPORT 报告与启动

| 分区 | 原件行号 | 入口示例 |
|---|---|---|
| [REPORT_01 · 综合判定](parts/04_REPORT_报告与启动/REPORT_01_综合判定.txt) | 851–877 | `updateTop` 852 |
| [REPORT_02 · 生成报告与复制下载](parts/04_REPORT_报告与启动/REPORT_02_生成报告与复制下载.txt) | 878–1009 | `buildReport` 879、`line` 942、`copyReport` 983、`fallback` 985 |
| [REPORT_03 · 自动检测与事件绑定](parts/04_REPORT_报告与启动/REPORT_03_自动检测与事件绑定.txt) | 1010–1030 | — |
