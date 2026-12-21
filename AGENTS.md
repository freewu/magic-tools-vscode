# AGENTS.md

本文件是本仓库（Magic Tools for VS Code）的协作与发布约定。

- **日常开发**：完成文档/资源同步与本地校验后，直接 `git commit` 并 push 到 `main`。**不要自动修改版本号，也不要打 tag、创建 GitHub Release 或发布 Marketplace。**
- **版本发布**：仅在收到用户明确的「修改版本号 / 发布新版本」指令后，才执行递增版本号、写入 CHANGELOG、打 tag、GitHub Release 与 Marketplace 发布流程。

## 仓库信息

- 远程：`origin` = `https://github.com/freewu/magic-tools-vscode.git`，主分支 `main`
- 扩展 ID：`bluefrog.magic-tools-vscode`（`package.json` 的 `publisher` = `bluefrog`）
- 发布入口：GitHub Actions 工作流 `.github/workflows/release.yml`（推送 `v*` 标签或手动触发）
- Marketplace 页面：<https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode>

## 一、日常开发流程（每次开发完成）

### 1. 同步文档与资源

- **修改工具 / 界面 / 命令 / 数量**：同步更新 5 份 README（`README.md` 为英文默认版，另有
  `README.zh-CN.md`、`README.zh-TW.md`、`README.ja.md`、`README.es.md`），保持内容互相对应。
- **界面有可见变化**：重新生成截图并提交：
  ```bash
  npm run build:webview
  npm run screenshots      # 或 just screenshots；写入 assets/screenshots/*.png，需要本地 Chrome/Edge
  ```
- **工具数量 / 名称 / 分类 / 版本 / publisher 变化**：重新生成官网数据：
  ```bash
  npm run docs:gen         # 或 just docs；更新 docs/assets/tools-data.js
  ```
- 其它约定：
  - `package.json` 的 `publisher` 必须是 `bluefrog`，`icon` 指向 `assets/icon.png`（128×128 PNG）。
  - 侧边栏图标 `assets/icon.svg`（单色）与 Marketplace 图标 `assets/icon.png` 用途不同，不要混用。

### 2. 本地校验

提交前必须全绿：

```bash
just verify              # = typecheck + smoke test + build + docs-check
# 或分步：
npm run typecheck
npm test
npm run build
npm run docs:test        # 官网冒烟测试（just docs-check 会先 docs:gen）
```

### 3. 提交并推送到远程

```bash
git add -A
git commit -m "feat: 简要说明本次改动"
git push origin main
```

> 日常提交不修改 `package.json` 的 `version`，不写 `CHANGELOG.md` 的新版本段落，不打 tag，不创建 Release，不发布 Marketplace。

## 二、版本发布流程（仅收到明确修改版本号的指令后执行）

### 1. 递增版本号 + 写入本次更新内容

收到用户明确的版本发布指令后，**递增 `package.json` 的 `version`**（SemVer）：

- 修复 → patch（`1.6.0` → `1.6.1`）
- 新功能 / 非破坏性改进 → minor（`1.5.0` → `1.6.0`）
- 不兼容变更 → major

同一次提交里在 `CHANGELOG.md` **顶部**新增对应段落，写明本次版本更新内容：

```markdown
## [x.y.z] - YYYY-MM-DD

### 新增
- ...

### 变更
- ...

### 修复
- ...
```

> `.github/workflows/release.yml` 会按版本号抽取 `CHANGELOG.md` 里的 `## [x.y.z]` 段落作为
> GitHub Release 正文（并附安装命令与校验和）。**缺少该段落时发布流程会直接失败**，
> 不要跳过这一步，也不要用已存在的旧版本号重复发布（版本号必须与 `git tag vX.Y.Z` 一致）。

### 2. 提交版本改动并推送到远程

```bash
git add -A
git commit -m "chore(release): vX.Y.Z"
git push origin main
```

### 3. 打标签触发 GitHub Actions 发布

推送 `v*` 标签后，`release.yml` 自动执行：安装依赖 → 类型检查 + 冒烟测试 → 构建 →
`vsce package` 生成 `magic-tools-<version>.vsix` + `.sha256` → 按 `CHANGELOG.md` 创建/更新
GitHub Release → 配置了 `VSCE_PAT` 时发布到 VS Code Marketplace。

```bash
git tag vX.Y.Z           # 必须与 package.json 的 version 完全一致，否则 workflow 报错退出
git push origin vX.Y.Z
```

查看发布进度：

```bash
gh run list -R freewu/magic-tools-vscode -L 5
gh run watch -R freewu/magic-tools-vscode
gh release view vX.Y.Z -R freewu/magic-tools-vscode
```

也可以手动触发（不推标签时）：

```bash
gh workflow run release.yml -R freewu/magic-tools-vscode -f version=X.Y.Z
```

### 4. 更新 Marketplace（必需）

Marketplace 发布依赖仓库 Secrets 中的 `VSCE_PAT`：

- 在仓库 **Settings → Secrets and variables → Actions** 配置 `VSCE_PAT`。
- `VSCE_PAT` 是 Azure DevOps Personal Access Token，必须有
  **Marketplace → Manage** 权限，且所属账号对 `bluefrog` publisher 有权限。
- 未配置 `VSCE_PAT` 时，workflow 会跳过 Marketplace 步骤并给出 warning（发布仍会生成 GitHub Release）。
  配置好密钥后，**用同版本号重跑 workflow 即可补发 Marketplace**：
  ```bash
  gh workflow run release.yml -R freewu/magic-tools-vscode -f version=X.Y.Z
  ```
- 发布完成后检查：
  - GitHub Release 页面正文是 `CHANGELOG.md` 对应版本的更新内容
  - <https://marketplace.visualstudio.com/items?itemName=bluefrog.magic-tools-vscode> 版本号已更新
  - 官网 <https://freewu.github.io/magic-tools-vscode/> 已同步（`pages.yml` 自动部署）

## 速查清单

### 日常开发提交

- [ ] 功能/文档/截图/官网数据已同步，5 份 README 内容一致
- [ ] `just verify` 通过（typecheck + smoke test + build + docs-check）
- [ ] `git add -A && git commit && git push origin main`
- [ ] **未修改版本号，未打 tag，未创建 GitHub Release，未发布 Marketplace**

### 版本发布（收到明确修改版本号的指令后）

- [ ] 已收到用户明确的修改版本号 / 发布指令
- [ ] `package.json` 版本号已递增
- [ ] `CHANGELOG.md` 顶部已写入 `## [x.y.z] - YYYY-MM-DD` 更新内容
- [ ] 版本改动已提交并推送 `main`
- [ ] `git tag vX.Y.Z && git push origin vX.Y.Z`
- [ ] GitHub Actions `Release VSIX` 成功，GitHub Release 正文为本次更新内容
- [ ] `VSCE_PAT` 已配置，Marketplace 版本已更新

## 不要做

- 不要在日常开发提交时自动修改版本号、打 tag、创建 Release 或发布 Marketplace
- 不要在未收到明确修改版本号指令时发布新版本
- 不要提交 `out/`、`dist/`、`node_modules/`、`*.vsix`（已在 `.gitignore`）
- 不要手改 `docs/assets/tools-data.js`（由 `scripts/gen-docs.mjs` 生成）
- 不要把 `VSCE_PAT` 等密钥写进仓库或提交到 git
- 不要发布与 `package.json` 版本不一致的标签
- 不要跳过 `CHANGELOG.md` 更新后打标签发布
