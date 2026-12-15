# 仅能逐文件读取 GitHub 时的源码恢复

完整克隆可直接用根目录的 build.py。此目录供逐文件读取受限的开发环境使用，保存了 [C20 M1 归档时点](https://github.com/11451415926abc-bot/LIGHTRAIN/commit/1fa78eafbd529f60b905f16b722a97fed0fa8872) 的全部 16 套分区、生成脚本和内置引擎。后续提交以目标版本的 `parts/` 为准，快照不会自动变化。

把此目录下的 unpack.py 和 V51-01.b64 到 V51-05.b64 六个文件按原名放到同一目录。若通过接口读取，保存各文件原文即可，无需手动解码。运行以下命令。

```sh
python unpack.py
cd LIGHTRAIN-V51-source
python build.py all --check
python build.py C20
```

还原器先验证每片及合并文件的 SHA-256，再把 Base64 和 XZ 压缩的 tar 内容还原到新目录。不会覆盖已有目录，不会自动运行游戏或下载外部内容。源码中共 2,119 个文件，含 2,012 个分区，不含后续增加的导航页及还原器。

该版本源码树的 Git 标识为 `edc5d342d9ff19c15a07be2c0ec40bd2c9de7ce8`。
