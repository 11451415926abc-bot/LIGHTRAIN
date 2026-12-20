# 灯雨 LIGHTRAIN · R8 座舱光影

R7 手机录屏中，转向副驾驶后门板几乎黑成一片。亮度切换时灯条明显，周围材料的响应不明显。固定机位下，软件 WebGPU 渲染的 R7 在冰川蓝状态开关阅读灯，两张副驾截图完全相同。第一轮只改反光公式的测试也有同样问题。

## 修改范围

内置 r187 的 NodeMaterialObserver.containsNode 检查材质上直接可见的节点。原有车内灯光通过自定义 LightingModel 闭包注入，静止时可能跳过对象级参数刷新。R8 在座舱节点材质上显式保留光照节点引用，使用引擎现成刷新机制。增加的材质参数刷新有 CPU 成本，手机开销未测。继续使用现有车外光源、曝光、环境色和阴影调度。没有改变建筑、雨效、游戏规则或驾驶物理。

灯槽使用局部距离衰减，车外掠光与仪表屏反光增加了暗色内饰的漫反射。前后阅读灯按表面朝向和距离近似，沿用同一个开关，没有新增逐灯阴影或全局光线追踪。方向盘在原网格上调整握位，门板新增软包和压边。减弱了饰板的亮漆高光。制动氛围灯恢复时重新计算目标色。

## 验证与复现

在全新解压目录中使用 Python 3 和 Node.js。构建脚本以 R7 源文件为基线，会重写 R8 源码，请先保存自行修改的内容。测试脚本依赖 Python Playwright、/usr/bin/chromium 和 SwiftShader。固定视角脚本暂停动画时钟并直接渲染设定状态。原 R7 对照采样没有额外的 32 毫秒场景步进，R8 加入一次以确保玻璃和灯光已初始化。车外雨刷、交通和灯光时间有差异，优先比较同版本同机位切换前后。该测试无法代替真机帧率和长途驾驶测试。

```sh
sha256sum -c SHA256SUMS
python3 build/r8.py
python3 checks/r8-view.py R7
python3 checks/r8-view.py R8
python3 checks/r8-drive.py R8_DEV
python3 checks/verify_trace_v2.py scratch/r8/drive.zip
python3 build/r8-archive.py
```

正式版直接打开 release 中的 R8 HTML，开发版带 _DEV。回退可打开 R7 原版。不同文件地址的浏览器存档可能独立，请保留旧文件。
