# Changelog

本文件记录 Magic Tools for VS Code 每个版本的更新内容。

- 发布时在顶部新增 `## [x.y.z] - YYYY-MM-DD` 段落（版本号与 `package.json` 一致，遵循 SemVer）。
- `.github/workflows/release.yml` 会按版本号抽取对应段落作为 GitHub Release 正文；
  找不到对应段落时发布流程会失败，避免发布没有变更说明的版本。
- 详细协作/发布约定见 [AGENTS.md](AGENTS.md)。

## [1.7.0] - 2026-12-21

### 新增

- 迁移上游「运维工具」分类（`ops`，第 11 个分类，位于「网络工具」与「站长工具」之间），工具总数 154 → 166，分类数 10 → 11。
- 新增 12 个运维工具：配置生成器、磁盘水位预估、dmesg 关键字过滤、Fstab 生成与校验、LVM 规划计算器、lsblk 解析器、文件系统配额估算、SSH 密钥生成器、sshd_config 生成器、Sysctl 参数生成、Systemd Unit 生成器、Umask 权限计算；均为即时计算，支持简体中文 / 繁體中文 / English，附可复制命令。

### 变更

- 将原有 8 个工具迁入「运维工具」分类：站长工具中的 BDP / NVR / RAID / iptables / tc / nginx 配置，生成器中的 htpasswd 生成，其它中的 Chmod 权限；各分类数量同步为：站长工具 19 → 13、生成器 15 → 14、其它 5 → 4，「运维工具」共 20 个。
- 同步更新 5 份 README、官网工具数据与文案（`docs/assets/tools-data.js` 等）、界面截图与示例数据。

### 修复

- 官网安装命令中的扩展 ID 从 `freewu.magic-tools-vscode` 修正为 `bluefrog.magic-tools-vscode`。

## [1.6.0] - 2026-12-21

### 新增

- Marketplace 插件图标：`assets/icon.png`（128×128），`package.json` 增加 `icon` 与 `galleryBanner`。
- README 界面截图 6 张（`assets/screenshots/`）及自动生成脚本 `scripts/screenshots.mjs`（`npm run screenshots` / `just screenshots`）。
- 多语言 README：默认英文 `README.md`，另提供简体中文、繁體中文、日本語、Español 四份翻译，顶部可切换语言。
- `CHANGELOG.md` 与发布流程集成：GitHub Release 正文取本次版本更新内容。
- `AGENTS.md`：记录开发完成后提交/推送、版本号、更新日志、GitHub Actions 发布与 Marketplace 更新的固定流程。

### 变更

- `publisher` 改为 `bluefrog`（Marketplace 扩展 ID：`bluefrog.magic-tools-vscode`），官网数据同步更新。
- `README.md` 默认语言改为英文，中文说明移至 `README.zh-CN.md`。
- Release workflow 增加 `VSCE_PAT` 未配置时的明确告警，并支持用 `gh workflow run` 重跑同版本发布以补发 Marketplace。

## [1.5.0] - 2026-12-19

### 新增

- 迁移网络工具 30 个（子网 / VLSM / CIDR / VLAN / 路由 / ACL / 报文等），共 154 个工具、10 个分类。
- 宿主侧网络能力（DNS / 反向解析 / Whois / MTR / 网页抓取）与 GitHub Release / Pages 发布流程。

## [1.4.0] - 2026-11-05

### 新增

- 初始 VS Code 扩展版本：WebView 工具面板、侧边栏工具浏览器与桌面版工具迁移。
