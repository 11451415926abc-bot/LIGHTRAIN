# 当前冻结源码

冻结版本：`35047c160997f7c9a6eb0f4da2d2ac9c065bdf3cc9e8756ea34e219ca927f936`。

1. 下载或克隆这份私有仓库，保留本目录与 `parts/`。
2. 运行 `python3 restore_source.py`。它合并 11 个分片，验证 ZIP 的 SHA-256 和完整性，生成 `LIGHTRAIN-native-35047c16-source.zip`。
3. 解压，在 Godot 4.8.stable 打开 `project/project.godot`。这是源码，不是 APK；无需签名即可在编辑器里检查。
4. [SOURCE-SHA256.txt](SOURCE-SHA256.txt) 记录冻结工程的 227 个源文件。要还原历史节点，先保留合成 ZIP，再看 [历史里程碑](../milestones/)。

本归档不修改 HTML，不包含 APK、签名密钥、SDK 或构建缓存。
