# 技术边界
以 35047c16 为冻结基线，恢复区只读约定，变更只在独立工作区。Godot 4.8.stable，Mobile / Vulkan，ARM64；不自动回退到 GL。保留 HTML、驾驶、路线续接、座舱、中央镜、存档与原生自由驾驶，不导回接单玩法。
P0 诊断默认关闭、低开销，数据本地导出，GPU/温控拿不到写不可用。P1 的资产和渲染实验在实验区，未经复核不进主线。P2 才比较同场景同画质的 Mobile 和 Forward+；[官方差异表](https://docs.godotengine.org/en/4.8/tutorials/rendering/renderers.html)不是 X9 Pro 测试。
接口原则：资产拥有明确定锚/材质/LOD，生成器仅组合与回收；灯光挂点同时驱动受光与倒影；座舱与后视镜不因环境变化被重写。
