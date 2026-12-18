# 冷恢复核验｜原生 0.2.5

- 远端提交 c89abb3137157cc92a404967e85d0a804b49e9d0，树 41eb89514d574751ee2fe3232398a6f96d3d3dda。从 GitHub 私库按提交读取递归树及全部 46 个 blob 原字节，没用工作区的分片参照填补；终端未配置 GitHub 登录，本轮以已授权 GitHub 数据接口重拉取。各 blob 的 git SHA-1 实际匹配。将字节写到空目录重新构造 git tree，完全一致。
- 从这个下载目录调用 tools/restore_025.py，在另一空目录还原 231 项、18,565,531 字节，分片、ZIP CRC、路径、逐个 SHA-256 和写后读回均通过。独立复核另用 Library 原 ZIP 对远端 231 项路径、大小和 SHA-256 均逐字节核对。
- Godot 4.8 从这份远端还原树导入，无图形用原首页按钮及原触控入座/油门，暴雨到 82.4979138975435m，正常退出。此项保留原测试入口的无图形许可，未改发布安全门。两项已知 ObjectDB 退出告警仍出现；不升级为无泄漏、真机、Mobile 画面验收。
- 另一独立复制的 0.2.5 生成过 Linux PCK 数据包；本次远端复验不说成 Android APK 导出。当前未确认 Android 工具链及旧签名材料，不发布新版。历史 main 与 archive/independent-review 检查仍为 329cd7073dc26cb9bbd4ba06c45a1720ed29b467、5ea0ebb8dd3b2973e653545122d24b96ac3e1129。
- 重跑：先在空目录做 restore。Godot 4.8 运行 godot --headless --path <恢复目录>/project --editor --import；再将 LR_POSE 设为新输出 JSON 的绝对路径，运行 godot --headless --path <恢复目录>/project --rendering-method mobile --fixed-fps 60 --script <此分支>/tools/boot_smoke_82.gd -- --drive-proof。此脚本只用于内部跑通入口，非 Android 工具。
