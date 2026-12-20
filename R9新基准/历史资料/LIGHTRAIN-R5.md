# 灯雨 LIGHTRAIN · VAULT1 R5 立面预热试用版

直接打开 release/LIGHTRAIN_VAULT1_R5.html。稳定基线是 release/LIGHTRAIN_VAULT1_R4.html，回退时直接打开它，不必清理存档。保留 R4 的车辆预热和真实中央镜。没有改变渲染器、物理、建筑数量、模型、雨水、分辨率和镜面刷新策略。新增诊断与可选预热会占用一些 CPU 时间，提前驻留的资源可能增加显存占用。

## 这次改动

1. 在已有主视图预热队列中补充店面、办公楼、墙体的其他材质组合。使用既有材质池、贴图版本及几何布局去重，无新增场景模型。遵守空闲时间、单项派发、队列完成通知及洞口暂停逻辑。进入关键区域前没有完成的任务可以推迟，行驶不等待它。
2. 引擎 r187 默认克隆会丢失实例覆盖的光照函数。为具有指定名称的标准节点材质保留原有工厂方法，仅用于预热副本。物理材质被排除。已有玻璃拱顶处理保持不变。
3. 在原有 DIAG 中加入 r5-building-visible 和 r5-first-use。前者在出口前后 300 米记录建筑从不可见到可见时的贴图状态。后者记录实际提交阶段观察到的管线创建调用和此前未见的贴图更新。两类共享 200 条上限，超出量见 metadata.gameAtExport.warm.facades.excluded。mainFirst、centerFirst 对所有贴图计数。completed 指完成的额外任务，不等同于创建了多少新 GPU 管线。uploadObserved 只表示同版本曾更新，不能证明 GPU 已完成或持续驻留。
4. 支持 URL 参数 ?cityWarm=0 关闭立面预热改动，新增观察仍保留。R4 的 ?rearWarm=0 也继续生效。普通试驾使用默认值。

## 手机对照

沿用同一浏览器、刷新率、暴雨和车载 18 Pro Max 设置。路段仍按原规则随机。只需关注起步和第一条隧道出口前后，在发生明显顿挫时使用「记一下」。出洞后行驶约 150 米以上，停稳、解除巡航、松开油门，在 DIAG 结束记录并下载 ZIP。无需满十分钟。分析时按实际出口位置对齐，玻璃隧道和混凝土隧道分开看。

## 复核

Python 3.10 以上，Node.js 18 以上。解压后在根目录执行。压缩脚本会写入指定目标，建议先构建到新文件。

```sh
python checks/r5-build.py
node build/pack.cjs source/LIGHTRAIN_VAULT1_R5.html scratch/check-R5.html
cmp scratch/check-R5.html release/LIGHTRAIN_VAULT1_R5.html
node checks/r5-engine.mjs
node checks/r5-queue.cjs
node checks/r5-cadence.cjs scratch/r5/synthetic-test/synthetic
python checks/r5-acceptance.py
python checks/r5-read.py LIGHTRAIN_VAULT1_R5.zip
```

复核旧记录时使用 python checks/r5-slots.py LIGHTRAIN_VAULT1_R3.zip LIGHTRAIN_VAULT1_R4.zip。输出筛选后的主视图提交，不代表 GPU 帧时间。回放脚本 checks/r5-replay.cjs 读取包含 cadence.bin 和 report.json 的解压目录，在其中写入模拟回放归档。手机原始记录未放入开发包。

浏览器测试使用 Chromium、Playwright 和 SwiftShader。checks/r5-route.py R4 仅用于还原资源路径，停用正常帧循环及空闲派发，推进模拟至采样位置，再提交两种视角。此次执行限时 420 秒，在 2299 米后截断，见 scratch/r5/a.log。先前断言的 255 米阈值是分析假设，图表见 LIGHTRAIN-R5.html。checks/r5-drive.py 在 PROBE=1 时只改内存中的测试页面，额外暴露私有接口并停用自动派发，逐类直接触发材质任务。普通模式走打包文件的默认调度。软件测试只能证明执行路径，不能代表天玑 9500 的实际性能。

## 本轮验证结果

- checks/r5-queue.cjs 验证任务排序、依赖、去重、禁用开关及与 R4 源码相同的驾驶、雨效、镜面、建筑建模和采样段。checks/r5-engine.mjs 使用内嵌 r187 验证三类立面及玻璃光照函数。
- 未修改的打包版通过启动、约 0.2 米低速加速、刹停及导出，浏览器 0 错误。26 条回调、19 行详细选段复算通过。新增 8 项贴图与 9 项管线计划，在该短时间内尚未执行。记录见 scratch/r5-drive/drive.zip，仅为软件测试。
- PROBE=1 的人工调用试验在持续渲染封面时达到 600 秒测试时限，未获得结果，见 scratch/r5/test.log。该测试未在实际空闲调度下执行，超时原因未确定。另用 checks/r5-isolated.py 在测试页面停用主循环和空闲调度，等待启动队列完成，再按三种材质各抽一个真实任务，均完成，所需贴图版本均观察到上传，无编译错误或设备失效。办公楼样本有新管线保留，另两种没有新增保留项。见 scratch/r5/isolated.log。直接调用没有走计数所在的调度提交函数，completed 为零。
- 以上验证没有覆盖默认调度下的整条隧道。后续重点核对实际完成量、显示点、第一帧资源事件、手动标记、相同距离的主视图长间隔和中央镜阶段。若有明显倒退可直接回退 R4。
