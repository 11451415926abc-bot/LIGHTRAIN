# 本迁移当轮独立校验

原始四个ZIP已执行ZipFile.testzip()，无CRC错误。
HTML全量分区包已在临时目录执行原rebuild.py：退出0，38 partitions / 2375715 bytes / Original OK (byte-for-byte)；SHA-256 339f4e50f119b570b19c72eb72e33b9625862dd0bff4fb1a46fda68e15df780f。
冻结Godot SOURCE-SHA256.txt 227/227 匹配；P0 TREE-SHA256.txt 246/246 匹配；P0 baseline/SOURCE-SHA256.txt 对 work/project/ 的 227/227 匹配。
未实际运行Godot、WebGPU、APK或手机；未取得0.2.5和最新候选源码；未取得0.2.2 APK二进制；未独立检查星官的实时状态。

## 原始附件清单（全部11项）

- `1797589101337.png` — 98,402 bytes — SHA-256 `8a1af322cbfa3d991f06779f54a3180bd50b1fcbe815f6bf7e478fb9d7ea8428`
- `Record_2026-12-18-18-19-04_40deb401b9ffe8e1df2f1cc5ba480b12.mp4` — 124,192,192 bytes — SHA-256 `022d4585be6c59bdcfa3f2c3d825f14eddc16126f782307e2e663ec3e51e86af`
  - ffprobe: 76.375000 秒；H.264 1080×2354；AAC音频。
- `Record_2026-12-18-19-47-13_37a3075281dc2976cb3daffaa46fbf38.mp4` — 22,005,152 bytes — SHA-256 `cbc33ef45ebfa87ee2b54e972a8f03f1e1d1de0d380bf710cf799a0189127b00`
  - ffprobe: 14.856667 秒；H.264 1080×2354；AAC音频。
- `Screenshot_2026-12-18-18-20-51-78_96b26121e545231a3c569311a54cda96.jpg` — 60,252 bytes — SHA-256 `c93fc5814766bd9a88b80feb3fdb270a04e72eeb7c271c9b4ac56bbf14e6207d`
- `灯雨_APK停工版_35047c16_完整Godot源码.zip` — 5,595,169 bytes — SHA-256 `aa0ee198ca3fb512f266bfb2f20744ce3829d248e1840c01510df848bb4d7542`
- `灯雨_APK停工版_原设想与读取说明.md.txt` — 2,613 bytes — SHA-256 `a7954c5f832e3df60872b528cc84d9661d7fe91f4cb96a723b587192fce65c69`
- `灯雨_P0基准_0.2.2_完整源码与章程.zip` — 5,917,394 bytes — SHA-256 `b9fca04b94b1de77d953c781efc4a67adf429d27f6020dc2ea7cf8ffd1356094`
- `灯雨_P0基准_读取与验收.md.txt` — 1,127 bytes — SHA-256 `b81aec0c5d739066f2812ab33aad1311e8364e8ca4fe4e45233334a5cab51673`
- `灯雨_RAINSCENE1_HTML全量分区.zip` — 2,410,896 bytes — SHA-256 `50d8c0c3a2cfcdb4ccde84c01c5d635e9f2ccf4b8b3ec9c6c4718a5d7936ddb5`
- `灯雨_RAINSCENE1_建筑源码.zip` — 45,466 bytes — SHA-256 `348ac5a0530534b900b6a445c5833058325b6a74f20674a604abccc7d278bb54`
- `灯雨_RAINSCENE1_读取说明.md.txt` — 3,187 bytes — SHA-256 `3edd61aa7f405517bb1a1bb053ab099d81735818ebb9fa6746f801ce3660175d`
