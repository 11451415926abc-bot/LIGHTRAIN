# 灯雨 LIGHTRAIN · R6

## 版本和回退

日常驾驶直接打开 release/LIGHTRAIN_VAULT1_R6.html。此文件不包含逐帧驾驶记录器、驾驶标记或 ZIP 导出。游戏仍会保存原有的设置与进度，保留必要的报错提示。需要开发者模式时打开独立文件 release/LIGHTRAIN_VAULT1_R6_DEV.html。开发版在本页内存中采样，可在封面或停稳后通过 DIAG 下载本地 ZIP。开发版保留 R5 的诊断路径和历史测试工具，新增版本标识以便区分导出。

完整回退直接打开 release/LIGHTRAIN_VAULT1_R5.html，无需删除存档。三者沿用同一存档键与格式。浏览器可能按本地文件路径或来源隔离存储，换文件不保证能读到此前进度。原始 R5 文件请留在原位置。同一来源下设置和里程可共享，版本回退不会撤销已经保存的驾驶进度。

## 工程结构

- source 中是可读源码，release 中是可直接游玩的离线文件。build/r6.py 校验固定 R5 源码哈希后按经审核的原文范围生成两个分支。该脚本会重写 R6 源文件，后续如需手工编辑请先另存版本。
- build/pack.cjs 与内置 Acorn 负责打包，逐段验证词法标记和语法树，保留三份 r187 模块。LIGHTRAIN-R6-audit.csv 列出 R5 各源码模块的对照。R6 中有十个模块未修改。
- checks/r6-audit.py 在停止加载 3D 引擎的独立页面统计启动阶段创建的浮点数组，数值只覆盖指定固定缓冲区。checks/r6-lifetime.cjs 使用实际调度和纹理队列代码，在模拟时钟、模拟上传下重复切换 2,000 个区段。它不运行 GPU，也不估算帧率或整机内存。
- scratch/r6 中是测试日志及软件 WebGPU 短测导出，不含手机原始记录。新诊断包用 python checks/verify_trace_v2.py 文件名.zip 复核。

## 复现

Python 3.10+，Node.js 18+。浏览器检查另需 Python Playwright、系统 Chromium 和 SwiftShader。以下命令从开发包解压目录运行。

```sh
python build/r6.py
node build/pack.cjs source/LIGHTRAIN_VAULT1_R6.html scratch/check-R6.html
node build/pack.cjs source/LIGHTRAIN_VAULT1_R6_DEV.html scratch/check-DEV.html
cmp scratch/check-R6.html release/LIGHTRAIN_VAULT1_R6.html
cmp scratch/check-DEV.html release/LIGHTRAIN_VAULT1_R6_DEV.html
python checks/r6-modules.py
node checks/r6-lifetime.cjs
python checks/r6-audit.py
python checks/r6-layout.py
python checks/r6-pixels.py
python checks/r6-phones.py
python checks/r6-drive.py R6
python checks/r6-drive.py R6_DEV
python checks/verify_trace_v2.py scratch/r6/drive.zip
```

最后两项浏览器验收在独立浏览器上下文中使用本地拦截页面，模拟存档、真实按键及实际导出。重新执行开发版测试会覆盖解压目录下的测试 ZIP。
