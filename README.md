# Magic Tools for VS Code

English | [简体中文](https://github.com/freewu/magic-tools-vscode/blob/main/README.zh-CN.md) | [繁體中文](https://github.com/freewu/magic-tools-vscode/blob/main/README.zh-TW.md) | [日本語](https://github.com/freewu/magic-tools-vscode/blob/main/README.ja.md) | [Español](https://github.com/freewu/magic-tools-vscode/blob/main/README.es.md)

[![CI](https://github.com/freewu/magic-tools-vscode/actions/workflows/ci.yml/badge.svg)](https://github.com/freewu/magic-tools-vscode/actions/workflows/ci.yml)
[![Release VSIX](https://github.com/freewu/magic-tools-vscode/actions/workflows/release.yml/badge.svg)](https://github.com/freewu/magic-tools-vscode/actions/workflows/release.yml)
[![Marketplace](https://img.shields.io/badge/marketplace-Magic%20Tools-0078d4)](https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode)
[![Website](https://img.shields.io/badge/website-freewu.github.io-3794ff)](https://freewu.github.io/magic-tools-vscode/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A developer's "Swiss Army knife" toolbox: it brings **227 tools** across 12 categories from
[magic-tools](https://github.com/freewu/magic-tools) (the Tauri + React desktop app) —
**type conversion / encoding & decoding / cryptography / value calculation / formatting / image / generators / games / network tools / ops tools / webmaster tools / misc** — right into VS Code.

> VS Code Marketplace: <https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode>
>
> Website (searchable tool list / `.vsix` downloads): <https://freewu.github.io/magic-tools-vscode/>

- A **Magic Tools** icon in the activity bar opens the tool browser (searchable, grouped by category)
- Click a tool → it opens in an editor panel (side-by-side, draggable to another editor group)
- All tool logic runs locally in the WebView (Web Crypto / crypto-js / WebAssembly) — no network, no data leaves your machine
- A few tools that need host network capabilities (DNS / MTR / Whois / page fetching) are implemented in the extension host with Node built-ins

## Screenshots

| AES encryption | JSON formatter |
| --- | --- |
| ![AES encryption](assets/screenshots/02-aes-crypto.png) | ![JSON formatter](assets/screenshots/03-json-formatter.png) |

| QR code generator | Timestamp converter |
| --- | --- |
| ![QR code generator](assets/screenshots/04-qrcode-generator.png) | ![Timestamp converter](assets/screenshots/05-timestamp.png) |

| Subnet calculator | Base64 codec |
| --- | --- |
| ![Subnet calculator](assets/screenshots/06-subnet-calculator.png) | ![Base64 codec](assets/screenshots/07-base64.png) |

| Hash calculator | Number base converter |
| --- | --- |
| ![Hash calculator](assets/screenshots/08-hash.png) | ![Number base converter](assets/screenshots/09-number-convert.png) |

| Chmod permissions | Cron rule generator |
| --- | --- |
| ![Chmod permissions](assets/screenshots/10-chmod.png) | ![Cron rule generator](assets/screenshots/11-cron-rules.png) |

| Password generator | Regex tester |
| --- | --- |
| ![Password generator](assets/screenshots/12-password-generator.png) | ![Regex tester](assets/screenshots/13-regex-tester.png) |

| SQL formatter | Mermaid editor |
| --- | --- |
| ![SQL formatter](assets/screenshots/14-sql-formatter.png) | ![Mermaid editor](assets/screenshots/15-mermaid.png) |

| User-Agent parser | Barcode generator |
| --- | --- |
| ![User-Agent parser](assets/screenshots/16-user-agent.png) | ![Barcode generator](assets/screenshots/17-barcode.png) |

| SSH key generator | CSS color picker |
| --- | --- |
| ![SSH key generator](assets/screenshots/18-ssh-keygen.png) | ![CSS color picker](assets/screenshots/19-color.png) |

| JWT codec | Markdown editor |
| --- | --- |
| ![JWT codec](assets/screenshots/20-jwt-decoder.png) | ![Markdown editor](assets/screenshots/21-markdown-editor.png) |

| HTML formatter |
| --- |
| ![HTML formatter](assets/screenshots/22-html-format.png) |


## Tool overview

| Category | Count | Examples |
| --- | --- | --- |
| Type conversion | 21 | Base conversion, timestamp, unit conversion, coordinates, tree paths… |
| Encoding & decoding | 13 | Base64 / Base58 / BaseX, URL, Unicode, Morse, UUencode, BCD, archives… |
| Cryptography | 23 | AES / DES / 3DES / RC2 / RC4 / SM2 / SM4 / SM9, hashes, HMAC, bcrypt, JWT… |
| Value calculation | 15 | CRC / BCC / LRC, two's complement, subnets, PPI, byte sizes, compression ratio, loans… |
| Formatting | 12 | JSON / JSON5 / JS / XML / HTML / SQL / SVG formatters, Markdown editor, Mermaid, mind maps… |
| Image | 19 | App icon / ICO / GIF generator, GIF split, image resize / split / watermark, color picker / palette, grayscale, negative, sharpen, image to SVG, Base64 / ASCII image, placeholder image, code screenshot, shield badge, pixel art… |
| Generators | 16 | QR codes / barcodes, passwords, OTP, Cron, mock data, `.gitignore`, Sudoku, copybooks, certificates, Schulte grids… |
| Games | 1 | Sudoku (4×4 / 6×6 / 9×9, notes, hints, undo, best times) |
| Network tools | 30 | Subnet calculator, VLSM, CIDR visualization, VLAN planning, route summarization, ACL helper, packet headers… |
| Ops tools | 37 | Config generator, Sysctl / Systemd / Fstab / sshd_config, SSH keys, Umask, LVM / quota / disk watermark, lsblk parser, dmesg filter, backup window & RPO/RTO calculator, disk IOPS calculator, fail2ban / firewall / sudoers config generators, Kubernetes resource planner, log capacity & retention estimator, ss / netstat parser, Bond / Bridge / VLAN config generator, netplan static IP generator, Prometheus storage calculator, auditd rules generator, Docker daemon.json generator, swap / ulimit planner, server concurrency & bandwidth calculator, port planning table generator, TLS security config generator, Chmod / iptables / tc / nginx / htpasswd / BDP / NVR / RAID… |
| Webmaster tools | 13 | UA parser, browser fingerprint, cookie analysis, robots / sitemap, keyword density… |
| Misc | 27 | App store, favorites, settings, help, file diff, BOM check, line count, sensitive word detection, QR decode, ZIP compress / extract, WebSocket debug, teleprompter, pomodoro, metronome, ASCII text art, keyboard key info, screen recorder, regular expressions, CIDR calculator, color picker, grid paper, bitrate & size calculator, LLM VRAM calculator, media track info, subtitle timeline shift, depth of field calculator |

## Usage

1. After installing the extension, click the **Magic Tools** icon in the activity bar
2. Pick a tool from the list (use the search box to filter by name)
3. The tool opens in the editor area; results update as you type
4. Use the in-tool **Save** button to save results (VS Code opens the system save dialog)

Two commands are also available in the Command Palette:

- `Magic Tools: 打开工具箱` — focus the sidebar
- `Magic Tools: 重新加载工具面板` — reload the WebView (useful during development)

## Development

Requirements: Node.js 20+, [just](https://github.com/casey/just), `sh` (on Windows, shipped with Git), and the `code` command of VS Code.

```bash
just install     # install dependencies
just build       # build: WebView frontend (vite) -> dist/webview/ + host extension (tsc) -> out/
just dev         # build and open the Extension Development Host window
just dev-web     # frontend only, open http://localhost:1212/?app=AESCrypto in a browser
```

Other common commands (`just --list` shows all):

```bash
just test            # smoke test: render all 227 tools + shell in jsdom
just check           # TypeScript type check (host + WebView)
just verify          # check + test + build + docs-check
just package         # package magic-tools-<version>.vsix
just install-local   # install the local VSIX (overwrite)
just screenshots     # regenerate README / Marketplace screenshots (needs Chrome)
just docs            # regenerate website data (tool list / version)
just docs-check      # website smoke test
just docs-serve      # preview website at http://localhost:1313
just clean           # remove out/ dist/ *.vsix
```

The version defaults to `package.json`; override it with `VERSION=2.33.0 just package`.

You can also use the `.vscode/launch.json` configuration **Run Extension (Extension Development Host)**, which runs `npm run build` first.

## Project structure

```
├─ src/extension.ts          host: sidebar WebView view + tool panels + save/open link + network bridge
├─ src/net/                  host network: DNS / reverse DNS / Whois / MTR probe / page fetching
├─ webview/                  WebView frontend (React + antd, built by Vite)
│  ├─ src/shell/             shell: tool list / panel container / antd theme / tool registry
│  ├─ src/App/               227 tools (migrated from magic-tools, one directory per tool)
│  ├─ src/lib/               shared utilities (bytes / encoding / files / bignumber / symmetric crypto)
│  ├─ src/hook/              locale / theme contexts (zh-CN · zh-TW · en; follows VS Code light/dark)
│  └─ src/lib/vscode.ts      WebView <-> host message bridge (save file / open link / network / state)
├─ dist/webview/             frontend build output (packaged into the VSIX)
├─ out/                      host extension build output
├─ docs/                     website (pure static, deployed to GitHub Pages)
├─ assets/                   icons + README screenshots
├─ scripts/smoke.mjs         smoke test
├─ scripts/screenshots.mjs   README / Marketplace screenshot generator (headless Chrome)
├─ scripts/gen-docs.mjs      generate website tool list from source (docs/assets/tools-data.js)
├─ scripts/serve-docs.mjs    local website preview (dependency-free static server)
├─ scripts/smoke-docs.mjs    website smoke test (loads the page with jsdom)
├─ .github/workflows/        CI / Release VSIX / Deploy Docs
└─ justfile                  build / debug / package commands
```

## Release (GitHub Actions)

`.github/workflows/release.yml` packages and publishes the `.vsix`:

```bash
git tag v2.33.0            # the version must match package.json (the workflow fails otherwise)
git push origin v2.33.0
```

Pushing a tag (or manually running **Release VSIX** in Actions with a version) will:

1. `npm ci` → type check → smoke test → build
2. `vsce package` to produce `magic-tools-<version>.vsix` and a `.sha256` file
3. Create/update a GitHub Release (vsix + checksum + install notes), and keep the Actions artifact for 30 days
4. If the `VSCE_PAT` secret is configured (Azure DevOps PAT with Marketplace permissions), publish to the VS Code Marketplace as well

`ci.yml` runs type check + smoke test + build on every push to `main` / PR.

## Website (GitHub Pages)

The website source lives in `docs/` (a single-page static site, no framework):

```bash
just docs          # regenerate docs/assets/tools-data.js from source
just docs-check    # website smoke test (jsdom: data / filters / search)
just docs-serve    # local preview at http://localhost:1313
```

The tool list is generated, not hand-written: `scripts/gen-docs.mjs` extracts data from
`webview/src/App/*/define.tsx` and `APP_TYPES` in `webview/src/shell/registry.ts`.
Run it after adding or renaming tools.

`pages.yml` automatically deploys to GitHub Pages when `docs/**` or the tool-list sources change.
For the first deployment, enable **Settings → Pages → Source → GitHub Actions**; if Pages is not
enabled the workflow skips deployment with a warning instead of failing.
Live site: <https://freewu.github.io/magic-tools-vscode/>

### Differences from upstream

- Tauri-specific capabilities were removed during migration: `webview/src/lib/tauri.ts` is a thin shim,
  saving files uses the host `showSaveDialog` (falling back to browser download), and opening links uses
  `vscode.env.openExternal`.
- Ported 12 categories with 227 tools: `convert / codec / crypto / value-calc / formatter / image / generator / game / network / ops / webmaster / misc`.
  Of the upstream "games" category only Sudoku is ported so far (the other games are not migrated yet); the image, generator, ops and misc categories are fully ported. The misc-category port adapts App Store / Favorites navigation to the host `openTool` message and the Settings system panel to VS Code.
- Network capabilities that the upstream app implements with Tauri Rust commands (raw DNS / ICMP / TCP Whois /
  CORS-free page fetching) are re-implemented on the host side in `src/net/`; the webview dispatches
  "command name + arguments" through `webview/src/lib/net-bridge.ts` (same names as the Tauri commands), so DNS query,
  MTR, Whois, page TDK and sitemap detection work in the extension:
  - `dns_query` / `reverse_dns`: Node has no DNS API with TTLs, so the extension builds DNS packets over UDP 53
    (switching to TCP on truncation) to get real TTLs and negative-answer SOA records, keeping the same
    status semantics (ok / nxdomain / nodata) as the desktop app;
  - `whois_query`: TCP 43 with `refer:` / `Registrar WHOIS Server:` referral following, up to 3 hops,
    reusing the upstream TLD table;
  - `mtr_resolve` / `mtr_probe`: Node has no raw sockets, so it uses the system `ping` with TTL flags
    (`-i` / `-t`) hop by hop and maps the output to reply / ttlExpired / unreachable / timeout; timing
    semantics differ slightly from real ICMP;
  - `fetch_url_body`: the host fetches with `http/https` (bypassing CORS, 3 MB limit, 20 s timeout) and
    returns Base64; the frontend detects the charset.
  In the plain browser environment (`just dev-web`) these tools show a "desktop/host only" notice with a download link.
- Vditor runtime assets (lute engine / KaTeX / highlight themes, ~5 MB) are copied to `dist/webview/vditor/`
  at build time by the `vditorAssets` plugin in `webview/vite.config.mts`; the host injects `<base href>`
  so relative paths resolve to `asWebviewUri`-accessible files (these large files are not committed).
- Minor type/compatibility tweaks (no behavior change): default import for `color-convert` in `ColorConvert` / `Color`,
  `export type` for hash types in `Hash/HmacHash/KeccakHash/SHA3Hash`, `r.ok === false` discriminant in
  `ComplementCalc`, explicit `string[]` annotations in `Unicode`, and `number | null` for the debounce
  timestamp in `lib/index.ts` (required by `strictNullChecks`). The image-category migration also switches `ImageColor` to a default `color-convert` import and adds explicit array / `InputNumber` types in `AppIconGenerator`, `ShieldBadgeGenerator` and `PlaceholderImage`.

## License

MIT, see [LICENSE](LICENSE). Tool logic comes from magic-tools (same author).
