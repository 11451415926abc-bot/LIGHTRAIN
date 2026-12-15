# 灯雨 V51 A　GPU 探针

设备与浏览器能力检查页，不包含驾驶游戏。

[全部版本](../README.md)　·　[分区目录](parts/)　·　[拼合清单](manifest.json)　·　[原始分区索引](INDEX.md)　·　[符号索引](符号索引.csv)

在仓库根目录运行 `python build.py A`，输出 `dist/A/V51-A_灯雨LIGHTRAIN_GPU探针页.html`。

原始 HTML 的 SHA-256 为 `68e3f6235b44e590ee932314d50b289c32ae6d3bc13d23a8f84f0dd2ce819903`。

| 序号 | 分区 | 内容 | 行号 | 对照 |
| ---: | --- | --- | ---: | --- |
| 1 | [PAGE_01](parts/01_PAGE_探针界面/PAGE_01_文档头与样式.txt) | 文档头与样式 | 1–79 | 原件 |
| 2 | [PAGE_02](parts/01_PAGE_探针界面/PAGE_02_设备判定与检测面板.txt) | 设备判定与检测面板 | 80–155 | 原件 |
| 3 | [PAGE_03](parts/01_PAGE_探针界面/PAGE_03_负载面板与报告区域.txt) | 负载面板与报告区域 | 156–201 | 原件 |
| 4 | [CHECK_01](parts/02_CHECK_环境与设备/CHECK_01_工具函数与状态.txt) | 工具函数与状态 | 202–237 | 原件 |
| 5 | [CHECK_02](parts/02_CHECK_环境与设备/CHECK_02_设备环境与安全上下文.txt) | 设备环境与安全上下文 | 238–282 | 原件 |
| 6 | [CHECK_03](parts/02_CHECK_环境与设备/CHECK_03_请求WebGPU适配器.txt) | 请求WebGPU适配器 | 283–326 | 原件 |
| 7 | [CHECK_04](parts/02_CHECK_环境与设备/CHECK_04_适配器信息与功能和限制.txt) | 适配器信息与功能和限制 | 327–391 | 原件 |
| 8 | [CHECK_05](parts/02_CHECK_环境与设备/CHECK_05_创建设备与三角形及像素回读.txt) | 创建设备与三角形及像素回读 | 392–525 | 原件 |
| 9 | [CHECK_06](parts/02_CHECK_环境与设备/CHECK_06_浏览器与系统版本.txt) | 浏览器与系统版本 | 526–566 | 原件 |
| 10 | [LOAD_01](parts/03_LOAD_图形负载/LOAD_01_WebGL2基线与刷新率.txt) | WebGL2基线与刷新率 | 567–606 | 原件 |
| 11 | [LOAD_02](parts/03_LOAD_图形负载/LOAD_02_WebGL2负载.txt) | WebGL2负载 | 607–690 | 原件 |
| 12 | [LOAD_03](parts/03_LOAD_图形负载/LOAD_03_WebGPU负载.txt) | WebGPU负载 | 691–806 | 原件 |
| 13 | [LOAD_04](parts/03_LOAD_图形负载/LOAD_04_双后端负载调度.txt) | 双后端负载调度 | 807–850 | 原件 |
| 14 | [REPORT_01](parts/04_REPORT_报告与启动/REPORT_01_综合判定.txt) | 综合判定 | 851–877 | 原件 |
| 15 | [REPORT_02](parts/04_REPORT_报告与启动/REPORT_02_生成报告与复制下载.txt) | 生成报告与复制下载 | 878–1009 | 原件 |
| 16 | [REPORT_03](parts/04_REPORT_报告与启动/REPORT_03_自动检测与事件绑定.txt) | 自动检测与事件绑定 | 1010–1030 | 原件 |
