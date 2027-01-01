# Magic Tools for VS Code

[English](https://github.com/freewu/magic-tools-vscode/blob/main/README.md) | [简体中文](https://github.com/freewu/magic-tools-vscode/blob/main/README.zh-CN.md) | [繁體中文](https://github.com/freewu/magic-tools-vscode/blob/main/README.zh-TW.md) | 日本語 | [Español](https://github.com/freewu/magic-tools-vscode/blob/main/README.es.md)

[![CI](https://github.com/freewu/magic-tools-vscode/actions/workflows/ci.yml/badge.svg)](https://github.com/freewu/magic-tools-vscode/actions/workflows/ci.yml)
[![Release VSIX](https://github.com/freewu/magic-tools-vscode/actions/workflows/release.yml/badge.svg)](https://github.com/freewu/magic-tools-vscode/actions/workflows/release.yml)
[![Marketplace](https://img.shields.io/badge/marketplace-Magic%20Tools-0078d4)](https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode)
[![Website](https://img.shields.io/badge/website-freewu.github.io-3794ff)](https://freewu.github.io/magic-tools-vscode/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

開発者向けの「スイスアーミーナイフ」ツールボックスです。[magic-tools](https://github.com/freewu/magic-tools)（Tauri + React 版）の
**型変換 / エンコード・デコード / 暗号化・復号 / 値計算 / フォーマット / 画像 / ジェネレーター / ゲーム / ネットワークツール / 運用ツール / ウェブマスターツール / その他** という 12 カテゴリー、計 **227 個のツール** を VS Code に持ち込みました。

> VS Code Marketplace：<https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode>
>
> 公式サイト（ツール一覧の検索 / .vsix のダウンロード）：<https://freewu.github.io/magic-tools-vscode/>

- アクティビティバーに **Magic Tools** アイコンが追加され、クリックするとツール一覧が開きます（検索可能・カテゴリー別）
- ツールをクリックするとエディター領域に専用パネルが開きます（並べて表示・別タブへドラッグ可能）
- すべての処理は WebView 内のフロントエンドで完結します（Web Crypto / crypto-js / WebAssembly）。通信もデータ送信も行いません
- ホストのネットワーク機能を必要とする一部のツール（DNS / MTR / Whois / ページ取得）は、拡張機能ホスト側で Node の組み込みモジュールを使って実装しています

## スクリーンショット

| AES 暗号化・復号 | JSON フォーマッター |
| --- | --- |
| ![AES 暗号化・復号](assets/screenshots/02-aes-crypto.png) | ![JSON フォーマッター](assets/screenshots/03-json-formatter.png) |

| QR コードジェネレーター | タイムスタンプ変換 |
| --- | --- |
| ![QR コードジェネレーター](assets/screenshots/04-qrcode-generator.png) | ![タイムスタンプ変換](assets/screenshots/05-timestamp.png) |

| サブネット計算機 | Base64 エンコード・デコード |
| --- | --- |
| ![サブネット計算機](assets/screenshots/06-subnet-calculator.png) | ![Base64 エンコード・デコード](assets/screenshots/07-base64.png) |

| ハッシュ計算 | 基数変換 |
| --- | --- |
| ![ハッシュ計算](assets/screenshots/08-hash.png) | ![基数変換](assets/screenshots/09-number-convert.png) |

| Chmod パーミッション | Cron ルール生成 |
| --- | --- |
| ![Chmod パーミッション](assets/screenshots/10-chmod.png) | ![Cron ルール生成](assets/screenshots/11-cron-rules.png) |

| パスワード生成 | 正規表現テスター |
| --- | --- |
| ![パスワード生成](assets/screenshots/12-password-generator.png) | ![正規表現テスター](assets/screenshots/13-regex-tester.png) |

| SQL フォーマッター | Mermaid エディター |
| --- | --- |
| ![SQL フォーマッター](assets/screenshots/14-sql-formatter.png) | ![Mermaid エディター](assets/screenshots/15-mermaid.png) |

| User-Agent パーサー | バーコード生成 |
| --- | --- |
| ![User-Agent パーサー](assets/screenshots/16-user-agent.png) | ![バーコード生成](assets/screenshots/17-barcode.png) |

| SSH 鍵生成 | CSS カラーピッカー |
| --- | --- |
| ![SSH 鍵生成](assets/screenshots/18-ssh-keygen.png) | ![CSS カラーピッカー](assets/screenshots/19-color.png) |

| JWT コーデック | Markdown エディター |
| --- | --- |
| ![JWT コーデック](assets/screenshots/20-jwt-decoder.png) | ![Markdown エディター](assets/screenshots/21-markdown-editor.png) |

| HTML フォーマッター |
| --- |
| ![HTML フォーマッター](assets/screenshots/22-html-format.png) |


## ツール一覧

| カテゴリー | 数 | 例 |
| --- | --- | --- |
| 型変換 | 21 | 基数変換、タイムスタンプ、単位換算、緯度経度、ツリーパス… |
| エンコード・デコード | 13 | Base64 / Base58 / BaseX、URL、Unicode、Morse、UUencode、BCD、アーカイブ… |
| 暗号化・復号 | 23 | AES / DES / 3DES / RC2 / RC4 / SM2 / SM4 / SM9、ハッシュ、HMAC、bcrypt、JWT… |
| 値計算 | 15 | CRC / BCC / LRC、2 の補数、サブネット、PPI、バイト容量、圧縮率、ローン… |
| フォーマット | 12 | JSON / JSON5 / JS / XML / HTML / SQL / SVG フォーマッター、Markdown エディター、Mermaid、マインドマップ… |
| 画像 | 19 | App Icon / ICO / GIF 生成、GIF 分割、画像リサイズ / 分割 / 透かし、画像スポイト / テーマカラー、グレースケール、ネガ、シャープ、画像から SVG、Base64 画像、ASCII 画像、プレースホルダー画像、コードスクリーンショット、Shield Badge、ピクセルアート… |
| ジェネレーター | 16 | QR コード / バーコード、パスワード、OTP、Cron、モックデータ、Gitignore、数独、練習帳、賞状、シュルテグリッド… |
| ゲーム | 1 | 数独（4×4 / 6×6 / 9×9、メモ、ヒント、元に戻す、ベストタイム）|
| ネットワークツール | 30 | サブネット計算、VLSM、CIDR 可視化、VLAN 設計、ルート集約、ACL ヘルパー、パケットヘッダー… |
| 運用ツール | 37 | 設定ジェネレーター、Sysctl / Systemd / Fstab / sshd_config、SSH 鍵、Umask、LVM / クォータ / ディスク使用率予測、lsblk 解析、dmesg フィルター、バックアップウィンドウと RPO/RTO 計算、ディスク IOPS 計算、fail2ban / ファイアウォール / sudoers 設定ジェネレーター、K8s ノードと Pod のリソース設計、ログ容量と保持期間の見積もり、ss / netstat 出力解析、NIC Bond / Bridge / VLAN 設定ジェネレーター、netplan 静的 IP ジェネレーター、Prometheus ストレージ容量計算、auditd 監査ルールジェネレーター、Docker daemon.json ジェネレーター、Swap / ulimit プランナー、サーバー並列度と帯域計算、ポート計画表ジェネレーター、TLS セキュリティ設定ジェネレーター、Chmod / iptables / tc / nginx / htpasswd / BDP / NVR / RAID… |
| ウェブマスターツール | 13 | UA 解析、ブラウザーフィンガープリント、Cookie 分析、robots / sitemap、キーワード密度… |
| その他 | 27 | アプリストア、お気に入り、設定、ヘルプ、ファイル差分、BOM チェック、行数カウント、センシティブワード検出、QR デコード、ZIP 圧縮 / 解凍、WebSocket デバッグ、プロンプター、ポモドーロ、メトロノーム、ASCII テキストアート、キーボードキー情報、画面録画、正規表現、CIDR 計算機、カラーピッカー、方眼紙、ビットレート・容量計算、LLM VRAM 計算、メディアトラック情報、字幕タイムラインシフト、被写界深度計算機 |

## 使い方

1. 拡張機能をインストールしたら、アクティビティバーの **Magic Tools** アイコンをクリックします
2. 一覧からツールを選択します（上部の検索ボックスで名前や英語キーによる絞り込みが可能）
3. ツールがエディター領域で開き、入力すると即座に結果が表示されます
4. 結果を保存したい場合はツール内の「保存」ボタンを使用します（VS Code のシステム保存ダイアログが開きます）

コマンドパレットには次の 2 つのコマンドもあります：

- `Magic Tools: 打开工具箱` — サイドバーにフォーカス
- `Magic Tools: 重新加载工具面板` — フロントエンド再ビルド後に再読み込み（開発用）

## 開発

必要なもの：Node.js 20+、[just](https://github.com/casey/just)、`sh`（Windows では Git に同梱）、VS Code の `code` コマンド。

```bash
just install     # 依存関係をインストール
just build       # ビルド: WebView フロントエンド (vite) -> dist/webview/ + ホスト拡張 (tsc) -> out/
just dev         # ビルドして「拡張機能開発ホスト」ウィンドウを開く
just dev-web     # フロントエンドのみ実行, ブラウザーで http://localhost:1212/?app=AESCrypto を開く
```

その他のよく使うコマンド（`just --list` で全一覧）：

```bash
just test            # スモークテスト: jsdom で 227 個のツール + シェルをすべて描画
just check           # TypeScript 型チェック (ホスト + WebView の 2 つの tsconfig)
just verify          # check + test + build + docs-check
just package         # magic-tools-<version>.vsix をパッケージング
just install-local   # ローカルの VSIX をインストール (上書き)
just screenshots     # README / Marketplace 用スクリーンショットを再生成 (Chrome が必要)
just docs            # 公式サイトのデータ (ツール一覧 / バージョン) を再生成
just docs-check      # 公式サイトのスモークテスト
just docs-serve      # 公式サイトをローカルプレビュー http://localhost:1313
just clean           # out/ dist/ *.vsix を削除
```

バージョンは既定で `package.json` から読み込みます。一時的に上書きするには：`VERSION=2.33.0 just package`。

VS Code でのデバッグも可能です：`.vscode/launch.json` で **拡張機能を実行 (拡張機能開発ホスト)** を選ぶと、自動的に `npm run build` が実行されます。

## プロジェクト構成

```
├─ src/extension.ts          ホスト: サイドバー WebView ビュー + ツールパネル + ファイル保存/リンクを開く + ネットワークコマンドブリッジ
├─ src/net/                  ホストのネットワーク機能: DNS / 逆引き / Whois / MTR プローブ / ページ取得
├─ webview/                  WebView フロントエンド (React + antd, Vite ビルド)
│  ├─ src/shell/             シェル: ツール一覧 / パネルコンテナー / antd テーマ適応 / ツールレジストリー
│  ├─ src/App/               227 個のツール (magic-tools から移行, 1 ツール 1 ディレクトリー)
│  ├─ src/lib/               共通ライブラリー (バイト/エンコード/ファイル/bignumber/対称暗号)
│  ├─ src/hook/              locale / theme context (簡体・繁体・英語 / VSCode のライト・ダークに追従)
│  └─ src/lib/vscode.ts      WebView <-> ホストのメッセージブリッジ (ファイル保存 / リンクを開く / ネットワークコマンド / 状態)
├─ dist/webview/             フロントエンドのビルド成果物 (VSIX に同梱)
├─ out/                      ホスト拡張のビルド成果物
├─ docs/                     公式サイト (純粋な静的サイト, GitHub Pages へデプロイ)
├─ assets/                   アイコンと README 用スクリーンショット
├─ scripts/smoke.mjs         スモークテスト
├─ scripts/screenshots.mjs   README / Marketplace 用スクリーンショット生成 (ヘッドレス Chrome)
├─ scripts/gen-docs.mjs      ソースから公式サイトのツール一覧を生成 (docs/assets/tools-data.js)
├─ scripts/serve-docs.mjs    公式サイトのローカルプレビュー (依存なし静的サーバー)
├─ scripts/smoke-docs.mjs    公式サイトのスモークテスト (jsdom でページを読み込み)
├─ .github/workflows/        CI / Release VSIX / Deploy Docs
└─ justfile                  ビルド/デバッグ/パッケージングコマンド
```

## リリース（GitHub Actions）

`.github/workflows/release.yml` が `.vsix` のパッケージングと公開を行います：

```bash
git tag v2.33.0            # バージョンは package.json と一致している必要があります (一致しない場合は workflow が失敗)
git push origin v2.33.0
```

タグをプッシュする（または Actions で `Release VSIX` を手動実行してバージョンを入力する）と、自動的に：

1. `npm ci` → 型チェック → スモークテスト → ビルド
2. `vsce package` で `magic-tools-<version>.vsix` を生成し、`.sha256` を出力
3. GitHub Release を作成/更新（vsix + チェックサム + インストール手順）、Actions の成果物は 30 日間保持
4. リポジトリーにシークレット `VSCE_PAT`（Marketplace 権限を持つ Azure DevOps PAT）が設定されていれば、VS Code Marketplace にも公開

`ci.yml` は `main` へのプッシュ / PR ごとに型チェック + スモークテスト + ビルドを実行します。

## 公式サイト（GitHub Pages）

公式サイトのソースは `docs/` にあります（フレームワークなしの単一ページ静的サイト）：

```bash
just docs          # ソースからツール一覧 docs/assets/tools-data.js を再生成
just docs-check    # 公式サイトのスモークテスト (jsdom でページを読み込み, データ/フィルター/検索を検証)
just docs-serve    # ローカルプレビュー http://localhost:1313
```

ツール一覧は手書きではなく、`scripts/gen-docs.mjs` が `webview/src/App/*/define.tsx` と
`webview/src/shell/registry.ts` の `APP_TYPES` からデータを抽出して生成します。ツールの追加・改名後に一度実行すれば同期されます。

`pages.yml` は `docs/**` やツール一覧のソースファイルが変更されたときに GitHub Pages へ自動デプロイします。
初回のみリポジトリーの **Settings → Pages → Source** で **GitHub Actions** を選択してください。有効になっていない場合、
workflow はデプロイをスキップして warning を残します（失敗にはなりません）。
公開 URL：<https://freewu.github.io/magic-tools-vscode/>

### 上流との違い

- 移行時に Tauri 関連の機能を削除しました：`webview/src/lib/tauri.ts` は薄いシムになり、ファイル保存はホストの
  `showSaveDialog` を使用（利用できない場合はブラウザーのダウンロードにフォールバック）、リンクを開く処理は
  `vscode.env.openExternal` を使用します。
- `convert / codec / crypto / value-calc / formatter / image / generator / network / ops / webmaster / misc` の
  12 カテゴリー、計 227 個のツールを移行しました。上流の「ゲーム」カテゴリーは現時点で数独のみを移行しています（その他のゲームは未移行）。画像・ジェネレーター・運用・その他のカテゴリーはすべて移行済みです。その他カテゴリーの移行では、アプリストア / お気に入りのナビゲーションをホストの `openTool` メッセージに変更し、設定のシステムパネルを VS Code 版に適応させています。
- 上流で Tauri の Rust コマンドに依存していたネットワーク機能（生 DNS / ICMP / TCP Whois / CORS なしのページ取得）は、
  拡張機能のホスト側 `src/net/` で再実装しました。webview は `webview/src/lib/net-bridge.ts` を通して
  「コマンド名 + 引数」（Tauri コマンドと同名）を送るため、DNS クエリ、MTR、Whois、ページ TDK、Sitemap 検出が拡張機能でも動作します：
  - `dns_query` / `reverse_dns`：Node には TTL 付きの DNS 解決 API がないため、DNS パケットを自作して UDP 53（切り詰め時は TCP）で送信し、
    実際の TTL と否定応答の SOA を取得します。ステータスの意味（ok / nxdomain / nodata）はデスクトップ版と同じです；
  - `whois_query`：TCP 43 + `refer:` / `Registrar WHOIS Server:` によるリファラルを最大 3 ホップまで追跡し、上流の TLD テーブルを流用します；
  - `mtr_resolve` / `mtr_probe`：Node に raw ソケット機能がないため、システムの `ping` の TTL オプション（`-i` / `-t`）でホップごとに
    プローブし、出力を reply / ttlExpired / unreachable / timeout にマッピングします。そのため計測方法は実際の ICMP と若干異なります；
  - `fetch_url_body`：ホスト側で `http/https` により取得（CORS を回避、3MB 上限、20 秒タイムアウト）し、Base64 で返します。文字コードはフロントエンドで検出します。
  純粋なブラウザー環境（`just dev-web`）ではホスト機能がないため、これらのツールは「デスクトップ版のみ」の案内とダウンロードリンクを表示します。
- Vditor の実行時リソース（lute エンジン / KaTeX / ハイライトテーマなど、約 5MB）は `webview/vite.config.mts` の
  `vditorAssets` プラグインがビルド時に `dist/webview/vditor/` へコピーします。ホストは WebView に `<base href>` を注入し、
  相対パスのリソースが `asWebviewUri` でアクセス可能なディレクトリーに解決されるようにします（これらの大きなファイルはリポジトリーにコミットしません）。
- 型/互換性の微調整（動作は不変）：`ColorConvert` / `Color` の `color-convert` をデフォルトインポートに変更、
  `Hash/HmacHash/KeccakHash/SHA3Hash` の型を `export type` に変更、
  `ComplementCalc` の判別式を `r.ok === false` に変更、`Unicode` の配列に `string[]` を明示、
  `lib/index.ts` の `debounce` 内部タイムスタンプを `number | null` に変更（`strictNullChecks` の絞り込み要件）；画像カテゴリーの移行では `ImageColor` の `color-convert` をデフォルトインポートに変更し、`AppIconGenerator` / `ShieldBadgeGenerator` / `PlaceholderImage` に明示的な型を追加しました。

## ライセンス

MIT、[LICENSE](LICENSE) を参照してください。ツールのロジックは magic-tools（同一作者）由来です。
