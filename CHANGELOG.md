# Changelog

本文件记录 Magic Tools for VS Code 每个版本的更新内容。

- 发布时在顶部新增 `## [x.y.z] - YYYY-MM-DD` 段落（版本号与 `package.json` 一致，遵循 SemVer）。
- `.github/workflows/release.yml` 会按版本号抽取对应段落作为 GitHub Release 正文；
  找不到对应段落时发布流程会失败，避免发布没有变更说明的版本。
- 详细协作/发布约定见 [AGENTS.md](AGENTS.md)。

## [2.34.0] - 2027-01-01

### 新增

- 迁移上游「运维工具」（`ops`）分类新增的 10 个工具，工具总数 217 → 227，运维分类 27 → 37：
  - ss / netstat 输出解析（`SsNetstatParser`）：解析 ss 与 netstat 输出，统计监听端口、连接状态分布、远端连接与进程占用，标出监听在通配地址的高危端口，支持按状态 / 端口 / IP / 进程筛选并导出 TSV；
  - 网卡 Bond / Bridge / VLAN 配置生成（`BondBridgeVlanGenerator`）：Linux bond 模式、bridge 端口与 VLAN 子接口配置，含冲突校验与 nmcli / netplan / ifcfg / systemd-networkd 四种格式输出；
  - netplan 静态 IP 配置生成（`NetplanStaticIpGenerator`）：多网卡 Netplan YAML，支持 IPv4 / IPv6 多地址、默认网关、DNS 与静态路由及校验；
  - Prometheus 存储容量估算（`PrometheusStorageCalc`）：按活跃序列数、采集间隔、每样本字节、保留天数与磁盘余量估算 TSDB 磁盘需求与写入速率，生成启动参数、记录 / 告警规则与分析命令；
  - auditd 审计规则生成（`AuditdRulesGenerator`）：文件 watch、syscall 与特权规则、全局控制项、风险检查与 augenrules / ausearch / aureport 命令；
  - Docker daemon.json 生成（`DockerDaemonJsonGenerator`）：数据目录、日志驱动与轮转、网桥地址池、镜像加速、资源限制与安全选项，附带 JSON 校验；
  - Swap / ulimit 规划（`SwapUlimitPlanner`）：按内存与场景规划 Swap 与 swappiness，按并发连接推算 nofile / nproc，输出 sysctl / limits.conf / systemd 限制并做风险检查；
  - 服务器并发与带宽估算（`ServerConcurrencyCalc`）：按日均 PV、单请求大小与峰值系数估算峰值 QPS、并发、带宽与服务器台数，附 Nginx / Tomcat 调优与压测命令；
  - 端口规划表生成（`PortPlanningGenerator`）：整理服务、协议、端口范围、节点与暴露范围，检测端口冲突与公网高危暴露，导出 Markdown / CSV；
  - TLS 安全配置生成（`TlsSecurityConfigGenerator`）：Nginx / Apache 现代 TLS 1.2 / 1.3 档案、加密套件、HSTS、OCSP Stapling、HTTP/2、mTLS 与校验命令。

### 变更

- 同步更新 5 份 README、官网文案与工具数据（227 个工具 / 12 个分类）、`justfile` 与截图脚本。

## [2.33.0] - 2026-12-28

### 新增

- 迁移上游「运维工具」（`ops`）分类新增的 7 个工具，工具总数 210 → 217，运维分类 20 → 27：
  - 备份窗口与 RPO/RTO 计算（`BackupWindowCalc`）：按数据量、压缩去重、备份策略与带宽估算备份窗口、实际 RPO / RTO、恢复链与保留容量，附 3-2-1 自查；
  - 磁盘 IOPS 性能估算（`DiskIopsCalc`）：HDD / SAS / SATA SSD / NVMe 基线、RAID 读写并行度与写惩罚、混合随机 IOPS、顺序带宽与重建时间；
  - fail2ban 配置生成（`Fail2banGenerator`）：sshd / Nginx jail 预设、封禁策略与累进封禁、ignoreip 白名单、风险检查与校验 / 部署 / 解封命令；
  - 防火墙规则生成（`FirewallGenerator`）：iptables 与 nftables 脚本，默认策略、SSH 限速、端口 / 范围 / 来源 / 协议规则、ICMP 与丢弃日志、风险检查与持久化命令；
  - K8s 节点与 Pod 资源规划（`K8sResourceCalc`）：节点规格、预留、DaemonSet、Pod requests / limits / 副本数、可调度 Pod、最少与建议节点数、利用率与风险建议、Deployment YAML；
  - 日志容量与保留估算（`LogCapacityCalc`）：每日日志量、节点、压缩、副本、开销、分片与保留天数，集群容量、节点数、Elasticsearch ILM / logrotate / Loki 配置与风险检查；
  - sudoers 配置生成（`SudoersGenerator`）：用户或用户组、生效主机、Runas、命令白名单或 ALL、NOPASSWD / NOEXEC / SETENV / LOG_INPUT 选项、风险检查、visudo 校验与部署命令。

### 变更

- 同步更新 5 份 README、官网文案与工具数据（217 个工具 / 12 个分类）、`justfile`、截图脚本与界面截图。

## [2.32.0] - 2026-12-25

### 新增

- 迁移上游新增的 3 个应用，工具总数 207 → 210，分类数 11 → 12：
  - 数独（`Sudoku`，新分类「游戏」）：支持 4×4 / 6×6 / 9×9 棋盘、四档难度、候选标记、提示、撤销、最佳用时与全屏；
  - 奖状生成器（`CertificateGenerator`，生成器）：多套模板与配色、圆形印章、自定义底图上传，支持导出 PNG 与打印；
  - 舒尔特方格（`SchulteGrid`，生成器）：3×3~7×7、数字 / 字母、正序 / 倒序、计时与最佳成绩、A4 打印。

### 变更

- 新增「游戏」分类（`game`，位于「生成器」与「网络工具」之间），同步新增左侧菜单分类图标、设置中心「游戏」分区（数独默认棋盘规格 / 难度 / 高亮选项与清空最佳纪录）；生成器分类 14 → 16。
- 同步更新 5 份 README、官网文案与工具数据（210 个工具 / 12 个分类）、`justfile`、截图脚本与界面截图。

## [2.31.0] - 2026-12-24

### 新增

- 迁移上游「其它」（`misc`）分类新增的 5 个工具，工具总数 202 → 207，其它分类 22 → 27：码率体积计算、媒体轨道信息、字幕时间轴偏移、大模型显存、景深计算器。

### 变更

- 版本号对齐上游主项目 `magic-tools`，调整为 2.31.0。
- 同步更新 5 份 README、官网文案与工具数据（207 个工具 / 11 个分类）、`justfile`、截图脚本与界面截图；帮助页时间线同步至 V2.31.0。

## [1.8.0] - 2026-12-21

### 新增

- 迁移上游「图片」分类剩余的 18 个工具，工具总数 166 → 184，图片分类 1 → 19：App Icon 生成、ICO 生成、GIF 生成、GIF 拆分、图片调整大小、图片分割、图片水印、图片取色 / 主题色、灰度 / 黑白、负片、锐化、图片转 SVG、Base64 图片、ASCII 图片、占位图片、代码截图、Shield Badge 生成（连同既有像素画共 19 个）。
- 为图片工具新增 Shiki 语言按需加载与相关依赖（`gifuct-js`、`modern-gif`、`shiki`、`vtracer-wasm`），支持 GIF、SVG 矢量化与语法高亮截图。
- 迁移上游「其它」（`misc`）分类剩余的 18 个工具，工具总数 184 → 202，其它分类 4 → 22：应用中心、我的收藏、设置、帮助、文件对比、BOM 检测、行数统计、敏感词检测、二维码解码、ZIP 压缩、ZIP 解压、WebSocket 调试、提词器、番茄钟、节拍器、ASCII 文字画、按键信息、屏幕录制（连同既有的正则表达式、CIDR 计算器、取色板、网格纸共 22 个）。
- 「其它」分类新增工具设置面板与配置注册机制；敏感词检测内置扩展词库并按分类懒加载解码。

### 变更

- 应用中心 / 我的收藏的页面跳转改为宿主 `openTool` 消息（不再依赖 `react-router-dom`），点击工具在编辑器区打开面板；纯浏览器调试仍支持 `?app=<key>`。
- 设置中的「系统」面板适配 VS Code：语言切换、应用中心与收藏设置；显示模式 / 侧边栏宽度改为提示跟随 VS Code。
- 上游「游戏」分类仍未迁移，相关设置分组与图标引用已清理。
- 同步更新 5 份 README、官网文案与工具数据（202 个工具 / 11 个分类）、`justfile`、截图脚本与 6 张界面截图。

### 修复

- 修复「数独生成器」与「字帖生成器」整页背景变白的问题：拆分打印用与页面内预览用 CSS，预览不再注入 `html, body` 背景规则，避免覆盖 VS Code 深色主题背景。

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
