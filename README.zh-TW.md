# Magic Tools for VS Code

[English](https://github.com/freewu/magic-tools-vscode/blob/main/README.md) | [简体中文](https://github.com/freewu/magic-tools-vscode/blob/main/README.zh-CN.md) | 繁體中文 | [日本語](https://github.com/freewu/magic-tools-vscode/blob/main/README.ja.md) | [Español](https://github.com/freewu/magic-tools-vscode/blob/main/README.es.md)

[![CI](https://github.com/freewu/magic-tools-vscode/actions/workflows/ci.yml/badge.svg)](https://github.com/freewu/magic-tools-vscode/actions/workflows/ci.yml)
[![Release VSIX](https://github.com/freewu/magic-tools-vscode/actions/workflows/release.yml/badge.svg)](https://github.com/freewu/magic-tools-vscode/actions/workflows/release.yml)
[![Marketplace](https://img.shields.io/badge/marketplace-Magic%20Tools-0078d4)](https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode)
[![官網](https://img.shields.io/badge/%E5%AE%98%E7%B6%B2-freewu.github.io-3794ff)](https://freewu.github.io/magic-tools-vscode/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

開發者的「瑞士刀」工具箱，將 [magic-tools](https://github.com/freewu/magic-tools)（Tauri + React 版）中的
**類型轉換 / 編解碼 / 加解密 / 值計算 / 格式化 / 圖片 / 產生器 / 遊戲 / 網路工具 / 運維工具 / 站長工具 / 其它** 等十二類共 **227 個工具** 帶進了 VS Code。

> VS Code Marketplace：<https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode>
>
> 官網（可搜尋工具清單 / 下載 .vsix）：<https://freewu.github.io/magic-tools-vscode/>

- 左側活動列新增 **Magic Tools** 圖示，點開就是工具清單（可搜尋、依分類分組）
- 點選某個工具 → 在編輯器區開啟獨立面板（可並排、可拖曳至第二個分頁）
- 全部邏輯純前端執行（Web Crypto / crypto-js / WebAssembly），不連網、不上傳資料
- 少數需要宿主網路能力的工具（DNS / MTR / Whois / 網頁擷取）由擴充功能宿主以 Node 內建模組實作，不需額外依賴

## 介面截圖

| AES 加解密 | JSON 格式化 |
| --- | --- |
| ![AES 加解密](assets/screenshots/02-aes-crypto.png) | ![JSON 格式化](assets/screenshots/03-json-formatter.png) |

| 二維碼產生器 | 時間戳轉換 |
| --- | --- |
| ![二維碼產生器](assets/screenshots/04-qrcode-generator.png) | ![時間戳轉換](assets/screenshots/05-timestamp.png) |

| IP 子網路計算器 | Base64 編解碼 |
| --- | --- |
| ![IP 子網路計算器](assets/screenshots/06-subnet-calculator.png) | ![Base64 編解碼](assets/screenshots/07-base64.png) |

| Hash 值計算 | 進位轉換 |
| --- | --- |
| ![Hash 值計算](assets/screenshots/08-hash.png) | ![進位轉換](assets/screenshots/09-number-convert.png) |

| Chmod 權限 | Cron 規則產生 |
| --- | --- |
| ![Chmod 權限](assets/screenshots/10-chmod.png) | ![Cron 規則產生](assets/screenshots/11-cron-rules.png) |

| 密碼產生 | 正規表示式測試 |
| --- | --- |
| ![密碼產生](assets/screenshots/12-password-generator.png) | ![正規表示式測試](assets/screenshots/13-regex-tester.png) |

| SQL 格式化 | Mermaid 編輯器 |
| --- | --- |
| ![SQL 格式化](assets/screenshots/14-sql-formatter.png) | ![Mermaid 編輯器](assets/screenshots/15-mermaid.png) |

| User-Agent 解析 | 條碼產生 |
| --- | --- |
| ![User-Agent 解析](assets/screenshots/16-user-agent.png) | ![條碼產生](assets/screenshots/17-barcode.png) |

| SSH 金鑰產生 | CSS 配色 |
| --- | --- |
| ![SSH 金鑰產生](assets/screenshots/18-ssh-keygen.png) | ![CSS 配色](assets/screenshots/19-color.png) |

| JWT 編解碼器 | Markdown 編輯器 |
| --- | --- |
| ![JWT 編解碼器](assets/screenshots/20-jwt-decoder.png) | ![Markdown 編輯器](assets/screenshots/21-markdown-editor.png) |

| HTML 格式化 |
| --- |
| ![HTML 格式化](assets/screenshots/22-html-format.png) |


## 工具一覽

| 分類 | 數量 | 範例 |
| --- | --- | --- |
| 類型轉換 | 21 | 進位轉換、時間戳、單位換算、經緯度、樹狀路徑… |
| 編解碼 | 13 | Base64 / Base58 / BaseX、URL、Unicode、Morse、UUencode、BCD、壓縮檔… |
| 加解密 | 23 | AES / DES / 3DES / RC2 / RC4 / SM2 / SM4 / SM9、雜湊、HMAC、bcrypt、JWT… |
| 值計算 | 15 | CRC / BCC / LRC、補數、子網路、PPI、位元組容量、壓縮比、貸款… |
| 格式化 | 12 | JSON / JSON5 / JS / XML / HTML / SQL / SVG 格式化、Markdown 編輯器、Mermaid、心智圖… |
| 圖片 | 19 | App Icon 產生、ICO 產生、GIF 產生 / 拆解、圖片調整 / 分割 / 浮水印、圖片取色 / 主題色、黑白化、負片、銳化、圖片轉 SVG、Base64 圖片、ASCII 圖片、佔位圖片、程式碼截圖、Shield Badge、像素畫… |
| 產生器 | 16 | 二維碼 / 條碼、密碼、OTP、Cron、Mock 資料、Gitignore、數獨、習字帖、獎狀、舒爾特方格… |
| 遊戲 | 1 | 數獨（4×4 / 6×6 / 9×9、候選標記、提示、復原、最佳用時）|
| 網路工具 | 30 | 子網路計算、VLSM、CIDR 視覺化、VLAN 規劃、路由彙總、ACL 助手、封包標頭… |
| 運維工具 | 37 | 設定產生器、Sysctl / Systemd / Fstab / sshd_config、SSH 金鑰、Umask、LVM / 配額 / 磁碟水位、lsblk 解析、dmesg 過濾、備份視窗與 RPO/RTO 計算、磁碟 IOPS 計算、fail2ban / 防火牆 / sudoers 設定產生、K8s 節點與 Pod 資源規劃、日誌容量與保留估算、ss / netstat 輸出解析、網卡 Bond / Bridge / VLAN 設定產生、netplan 靜態 IP 產生、Prometheus 儲存容量估算、auditd 審計規則產生、Docker daemon.json 產生、Swap / ulimit 規劃、伺服器並發與頻寬估算、連接埠規劃表產生、TLS 安全設定產生、Chmod / iptables / tc / nginx / htpasswd / BDP / NVR / RAID… |
| 站長工具 | 13 | UA 解析、Browser 指紋、Cookie 分析、robots / sitemap、關鍵字密度… |
| 其它 | 27 | 應用中心、我的最愛、設定、說明、檔案比對、BOM 檢查、行數統計、敏感詞偵測、二維碼解碼、ZIP 壓縮 / 解壓、WebSocket 偵錯、提詞器、番茄鐘、節拍器、ASCII 文字畫、按鍵資訊、螢幕錄製、正規表示式、CIDR 計算器、調色盤、網格紙、碼率體積計算、大模型顯存、媒體軌道資訊、字幕時間軸偏移、景深計算器 |

## 使用方式

1. 安裝擴充功能後，點選左側活動列的 **Magic Tools** 圖示
2. 在清單中點選工具（頂部搜尋框可依名稱或英文 key 篩選）
3. 工具會在編輯器區開啟，輸入內容即時得到結果
4. 需要儲存結果時使用工具內的「儲存」按鈕（VS Code 會顯示系統儲存對話框）

命令面板中也有兩個命令：

- `Magic Tools: 打开工具箱` — 聚焦側邊欄
- `Magic Tools: 重新加载工具面板` — 前端重新建置後重新整理（開發用）

## 開發

需求：Node.js 20+、[just](https://github.com/casey/just)、`sh`（Windows 隨 Git 提供）、VS Code 的 `code` 命令。

```bash
just install     # 安裝相依套件
just build       # 建置: WebView 前端 (vite) -> dist/webview/ + 宿主擴充功能 (tsc) -> out/
just dev         # 建置並開啟「擴充功能開發宿主」視窗
just dev-web     # 只執行前端, 瀏覽器開啟 http://localhost:1212/?app=AESCrypto
```

其他常用命令（`just --list` 查看全部）：

```bash
just test            # 冒煙測試: 在 jsdom 中渲染全部 227 個工具 + 外殼
just check           # TypeScript 類型檢查 (宿主 + WebView 兩套 tsconfig)
just verify          # check + test + build + docs-check
just package         # 封裝 magic-tools-<version>.vsix
just install-local   # 安裝本機 VSIX (覆蓋)
just screenshots     # 重新產生 README / Marketplace 截圖 (需要 Chrome)
just docs            # 重新產生官網資料 (工具清單 / 版本)
just docs-check      # 官網冒煙測試
just docs-serve      # 本機預覽官網 http://localhost:1313
just clean           # 清理 out/ dist/ *.vsix
```

版本號預設讀取 `package.json`，可暫時覆蓋：`VERSION=2.33.0 just package`。

也可以在 VS Code 中除錯：於 `.vscode/launch.json` 選擇 **執行擴充功能 (擴充功能開發宿主)**，會自動先執行 `npm run build`。

## 專案結構

```
├─ src/extension.ts          宿主: 側邊欄 WebView 檢視 + 工具面板 + 儲存檔案/開啟連結 + 網路命令橋接
├─ src/net/                  宿主網路能力: DNS / 反向解析 / Whois / MTR 探測 / 網頁擷取
├─ webview/                  WebView 前端 (React + antd, Vite 建置)
│  ├─ src/shell/             外殼: 工具清單 / 面板容器 / antd 主題適配 / 工具註冊表
│  ├─ src/App/               227 個工具 (遷移自 magic-tools, 每個目錄一個工具)
│  ├─ src/lib/               共用工具庫 (位元組/編碼/檔案/bignumber/對稱加密)
│  ├─ src/hook/              locale / theme context (簡體·繁體·英文 / 跟隨 VSCode 深淺色)
│  └─ src/lib/vscode.ts      WebView <-> 宿主的訊息橋 (儲存檔案 / 開啟連結 / 網路命令 / 狀態)
├─ dist/webview/             前端建置產物 (封裝進 VSIX)
├─ out/                      擴充功能宿主建置產物
├─ docs/                     官網 (純靜態, 部署到 GitHub Pages)
├─ assets/                   圖示與 README 截圖
├─ scripts/smoke.mjs         冒煙測試
├─ scripts/screenshots.mjs   README / Marketplace 截圖產生器 (無頭 Chrome)
├─ scripts/gen-docs.mjs      從原始碼產生官網工具清單 (docs/assets/tools-data.js)
├─ scripts/serve-docs.mjs    官網本機預覽 (無依賴靜態服務)
├─ scripts/smoke-docs.mjs    官網冒煙測試 (jsdom 載入頁面)
├─ .github/workflows/        CI / Release VSIX / Deploy Docs
└─ justfile                  建置/除錯/封裝命令
```

## 發布（GitHub Actions）

`.github/workflows/release.yml` 負責封裝並發布 `.vsix`：

```bash
git tag v2.33.0            # 版本號必須與 package.json 一致 (不一致則 workflow 直接報錯)
git push origin v2.33.0
```

推送標籤（或在 Actions 中手動觸發 `Release VSIX` 並填入版本號）後會自動：

1. `npm ci` → 類型檢查 → 冒煙測試 → 建置
2. `vsce package` 產生 `magic-tools-<version>.vsix`，並輸出 `.sha256`
3. 建立/更新 GitHub Release（附 vsix + 校驗檔 + 安裝說明），並在 Actions 產物中保留 30 天
4. 若倉庫設定了密鑰 `VSCE_PAT`（Azure DevOps PAT，Marketplace 權限），同時發布到 VS Code Marketplace

`ci.yml` 在每次推送到 `main` / PR 時執行類型檢查 + 冒煙測試 + 建置。

## 官網（GitHub Pages）

官網原始碼在 `docs/`（單頁靜態站，無框架）：

```bash
just docs          # 從原始碼重新產生工具清單 docs/assets/tools-data.js
just docs-check    # 官網冒煙測試 (jsdom 載入頁面, 驗證資料/篩選/搜尋)
just docs-serve    # 本機預覽 http://localhost:1313
```

工具清單並非手寫：`scripts/gen-docs.mjs` 會從 `webview/src/App/*/define.tsx` 與
`webview/src/shell/registry.ts` 的 `APP_TYPES` 擷取資料，新增或改名工具後執行一次即同步。

`pages.yml` 會在 `docs/**` 或工具清單來源檔案變更時自動部署到 GitHub Pages。
首次啟用需在倉庫 **Settings → Pages → Source** 選擇 **GitHub Actions**；未啟用時工作流程會略過部署
並留下一條 warning（不會變成紅燈）。
線上網址：<https://freewu.github.io/magic-tools-vscode/>

### 與上游的差異

- 遷移時移除了 Tauri 相關能力：`webview/src/lib/tauri.ts` 變成薄殼，儲存檔案走宿主
  `showSaveDialog`，不可用時降級為瀏覽器下載；開啟連結走 `vscode.env.openExternal`。
- 遷移了 `convert / codec / crypto / value-calc / formatter / image / generator / network / ops / webmaster / misc`
  十二類共 227 個工具；上游「遊戲」類目前只遷移了數獨（其餘遊戲暫未遷移），圖片類、產生器類、運維類與其它類已全部遷移；其它類遷移同時把應用中心 / 我的最愛的導覽改為宿主 `openTool` 訊息，並將設定中的系統面板適配為 VS Code 版本。
- 上游依賴 Tauri Rust 命令的網路能力（原始 DNS / ICMP / TCP Whois / 無 CORS 網頁擷取）在擴充功能中由宿主側
  `src/net/` 重新實作，webview 透過 `webview/src/lib/net-bridge.ts` 傳遞「命令名 + 參數」（與 Tauri 命令同名），
  因此 DNS 查詢、MTR、Whois、網頁 TDK、Sitemap 偵測在擴充功能中可正常使用：
  - `dns_query` / `reverse_dns`：Node 沒有「附 TTL 的解析 API」，改為自行組裝 DNS 封包透過 UDP 53（截斷時改 TCP），
    取得真實 TTL、否定回應 SOA，狀態語意（ok / nxdomain / nodata）與桌面版一致；
  - `whois_query`：TCP 43 + `refer:` / `Registrar WHOIS Server:` 逐級轉介，最多 3 跳，內建 TLD 表沿用上游；
  - `mtr_resolve` / `mtr_probe`：Node 沒有原始套接字能力，改用系統 `ping` 的 TTL 參數（`-i` / `-t`）逐跳探測，
    再解析輸出對應到 reply / ttlExpired / unreachable / timeout；因此計時方式與真實 ICMP 略有差異；
  - `fetch_url_body`：宿主側以 `http/https` 擷取（繞過 CORS，3MB 上限、20 秒逾時），回傳 Base64 由前端偵測字元集。
  純瀏覽器環境（`just dev-web`）沒有宿主能力，這些工具會顯示「僅桌上版可用」提示並提供下載入口。
- Vditor 的執行期資源（lute 引擎 / KaTeX / 高亮主題等，約 5MB）由 `webview/vite.config.mts` 的
  `vditorAssets` 外掛在建置時複製到 `dist/webview/vditor/`；宿主在 WebView 中注入 `<base href>`，
  讓這些相對路徑資源能對應到 `asWebviewUri` 可存取的目錄（倉庫不提交這批大檔案）。
- 少量類型/相容性微調（不改行為）：`ColorConvert` / `Color` 的 `color-convert` 改為預設匯入、
  `Hash/HmacHash/KeccakHash/SHA3Hash` 的類型改為 `export type`、
  `ComplementCalc` 的判別式改為 `r.ok === false`、`Unicode` 的陣列明確標註 `string[]`、
  `lib/index.ts` 的 `debounce` 內部時間戳標註為 `number | null`（`strictNullChecks` 下的收窄要求）；圖片類遷移同時把 `ImageColor` 的 `color-convert` 改為預設匯入，並為 `AppIconGenerator` / `ShieldBadgeGenerator` / `PlaceholderImage` 補充顯式類型。

## 授權

MIT，見 [LICENSE](LICENSE)。工具邏輯來自 magic-tools（同作者）。
