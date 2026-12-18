# 灯雨 LIGHTRAIN｜原生 APK 开发线

本分支只用于原生 Android 工作。分支的当前文件树不包含 HTML、旧冻结工程或顾问归档；历史分支和快照不改。没有在这里签发 APK。

## 恢复 0.2.5

运行：python3 tools/restore_025.py /已有父目录/一个全新子目录

脚本核对每分片、拼接包 SHA-256、ZIP CRC、231 项工程文件的路径/字节数/SHA-256，然后写入空目录并逐文件读回。仓库只保存审核过的 project/ 成员（代码、素材、字体及随附许可原样），使用分片保留完整 15.66MB 座舱资源；开发时在恢复出的 project/ 中编辑，变更以小补丁或后续冻结源码进入本分支。原完整 ZIP（含发行说明、构建帮助和独立记录）继续保存在用户私有 Library。不能把仓库重新打成的 project-only ZIP 与原 ZIP 混称同一包。

- 基线：原 0.2.5 ZIP SHA-256 7c23c25a8e28a5d6df83935ea9c96c1c1242c22b43badfc3bf637fa547511d4c；项目分片合并 ZIP SHA-256 26572fbcff7143964a1e93e346862b2b4de710137a72612b3dc3eb6cfd04f239。
- 对应历史签包只在 Library 保留；X9 Pro 仅确认过 0.2.5 入座、驾驶、转向。Android 工具链和旧签名材料尚未确认可用，不能据此给覆盖更新。

## 工作入口

- docs/PROJECT_HANDOVER_V2.md：项目授权，含 04:22 主动衔接规则。
- docs/RECOVERY.md：能恢复、未找回、需要重建，区别原件与新试件。
- docs/CHECKPOINTS.md：每轮持久化和独立恢复门。
- checkpoints/：必要日志、实验补丁和核验索引。隔离实验不自动套进稳定版。
