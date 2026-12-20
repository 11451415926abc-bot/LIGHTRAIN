# 灯雨 LIGHTRAIN · VAULT1 R7

在正式版或开发版中点击中控屏左下区域的「夜航仪表」切换新布局。全显仍为默认模式。中控屏左上可切换氛围灯和亮度。使用原来的阅读灯开关观察亮灭过渡。灯光在原有动画循环中更新，不增加灯具、场景渲染、阴影贴图或常驻定时器。

## 复现

在解压目录执行以下命令。构建需要 Python 3 和 Node.js，使用随包附带的 Acorn。脚本读取两份只读的 R6 基线，校验哈希后重新生成 R7 源码。若手动改过 R7，请先备份并在新目录复现。

```sh
sha256sum -c SHA256SUMS
python3 build/r7.py
```

测试依赖 Python Playwright、/usr/bin/chromium、SwiftShader 和中文字体。使用独立的浏览器上下文。面板检查通过游戏自己的 Canvas 函数绘制六组状态并比较像素，灯光检查使用引擎材质和手动推进的动画时钟。行驶检查使用软件 WebGPU，验证启动、油门和刹车。在开发版中额外导出一次短记录。软件测试不代表手机上的流畅度或实际亮度。

```sh
python3 checks/r7-panel.py
python3 checks/r7-drive.py R7
python3 checks/r7-drive.py R7_DEV
python3 checks/verify_trace_v2.py scratch/r7/drive.zip
```

## 回退

直接打开 release 目录中的 R6 正式版。保留原手机文件及浏览器数据，切换本地 HTML 文件可能无法共享存档。
