// 生成 Marketplace / README 用的界面截图 (assets/screenshots/*.png)
//
// 做法: 起一个静态服务托管已构建的 WebView (dist/webview), 用无头 Chrome 打开
// 浏览器调试地址 (?app=<工具key>), 注入 VS Code 暗色主题 CSS 变量后用 CDP 截图。
// 依赖 Node 22+ (内置 WebSocket / fetch) 与本地已安装的 Chrome / Edge。
//
// 用法:
//   npm run build:webview   # 先生成最新产物
//   node scripts/screenshots.mjs
//   CHROME_PATH=/path/to/chrome node scripts/screenshots.mjs   # 手动指定浏览器

import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIST = join(ROOT, 'dist/webview');
const OUT_DIR = join(ROOT, 'assets/screenshots');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.ico': 'image/x-icon',
};

// VS Code Dark+ 主题变量 (与 WebView 里宿主注入的 --vscode-* 变量同名)
const VSCODE_DARK_CSS = `
:root {
  --vscode-editor-background: #1e1e1e;
  --vscode-editor-foreground: #d4d4d4;
  --vscode-sideBar-background: #252526;
  --vscode-panel-border: #3c3c3c;
  --vscode-button-background: #0078d4;
  --vscode-button-foreground: #ffffff;
  --vscode-input-foreground: #cccccc;
  --vscode-list-hoverBackground: #2a2d2e;
  --vscode-textLink-foreground: #3794ff;
  --vscode-focusBorder: #007fd4;
  --vscode-font-family: "Segoe UI", "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif;
  --vscode-font-size: 13px;
}
html, body { background: var(--vscode-editor-background); }
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-thumb { background: #424242; border-radius: 5px; }
::-webkit-scrollbar-track { background: transparent; }
`;

const SHOTS = [
  {
    file: '02-aes-crypto.png',
    url: '/?app=AESCrypto',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelector('input[maxlength="16"]'), '1234567890abcdef');
      setValue(document.querySelector('input[maxlength="32"]'), '1234567890abcdef');
      setValue(document.querySelectorAll('textarea')[0], 'Hello, Magic Tools! 你好，开发者工具箱 🧰');
      clickButton('加密');
    `,
  },
  {
    file: '03-json-formatter.png',
    url: '/?app=JsonFormatter',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelectorAll('textarea')[0], JSON.stringify({
        name: 'magic-tools-vscode',
        displayName: 'Magic Tools',
        version: '2.31.0',
        publisher: 'bluefrog',
        categories: ['类型转换', '编解码', '加解密', '格式化', '运维工具'],
        features: [
          { name: '纯前端运行', offline: true, tools: 210 },
          { name: 'WebView 面板', theme: 'auto', locale: ['zh-CN', 'zh-TW', 'en'] }
        ],
        repository: { type: 'git', url: 'https://github.com/freewu/magic-tools-vscode.git' }
      }, null, 2).replace(/\\n/g, ' '));
      clickButton('格式化');
    `,
  },
  {
    file: '04-qrcode-generator.png',
    url: '/?app=QRCodeGenerator',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelectorAll('textarea')[0], 'https://freewu.github.io/magic-tools-vscode/');
    `,
    waitFor: '#myqrcode canvas, #myqrcode svg',
  },
  {
    file: '05-timestamp.png',
    url: '/?app=Time',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelectorAll('textarea')[0], '1717245000');
    `,
  },
  {
    file: '06-subnet-calculator.png',
    url: '/?app=IpSubnetCalc',
    width: 1280,
    height: 800,
  },
  {
    file: '07-base64.png',
    url: '/?app=Base64',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelectorAll('textarea')[0], 'Hello, Magic Tools! 你好，开发者工具箱 🧰');
      clickButton('Base64 编码');
    `,
  },
  {
    file: '08-hash.png',
    url: '/?app=Hash',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelectorAll('textarea')[0], 'https://github.com/freewu/magic-tools-vscode');
    `,
  },
  {
    file: '09-number-convert.png',
    url: '/?app=NumberConvert',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelectorAll('textarea')[0], '2024');
    `,
  },
  {
    file: '10-chmod.png',
    url: '/?app=Chmod',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelector('input'), '4755');
      clickButton('解读');
    `,
  },
  {
    file: '11-cron-rules.png',
    url: '/?app=CronRules',
    width: 1280,
    height: 800,
    script: `
      clickButton('每周一 09:00');
    `,
  },
  {
    file: '12-password-generator.png',
    url: '/?app=PasswordGenerator',
    width: 1280,
    height: 800,
    script: `
      clickButton('生成密码');
    `,
  },
  {
    file: '13-regex-tester.png',
    url: '/?app=RegexTester',
    width: 1280,
    height: 800,
    script: `
      clickButton('填入示例');
      setValue(document.querySelector('input[placeholder^="输入正则表达式"]'), '^1[3-9]\\\\d{9}$');
    `,
    waitFor: '.ant-tag',
  },
  {
    file: '14-sql-formatter.png',
    url: '/?app=SQLFormatter',
    width: 1280,
    height: 800,
    script: `
      setValue(
        document.querySelectorAll('textarea')[0],
        'SELECT u.id, u.name, o.order_no, o.amount FROM users u INNER JOIN orders o ON u.id = o.user_id WHERE o.status = \\'paid\\' AND o.created_at >= \\'2026-01-01\\' ORDER BY o.created_at DESC LIMIT 20;'
      );
    `,
  },
  {
    file: '15-mermaid.png',
    url: '/?app=MermaidEditor',
    width: 1280,
    height: 800,
    waitFor: '.mmd-preview svg',
  },
  {
    file: '16-user-agent.png',
    url: '/?app=UserAgentParser',
    width: 1280,
    height: 800,
    script: `
      setValue(
        document.querySelector('textarea'),
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0'
      );
    `,
  },
  {
    file: '17-barcode.png',
    url: '/?app=BarcodeGenerator',
    width: 1280,
    height: 800,
    script: `
      setValue(document.querySelector('input[maxlength="200"]'), '6901028040479');
    `,
    waitFor: '#barcodebox canvas',
  },
  {
    file: '18-ssh-keygen.png',
    url: '/?app=SSHKeyGen',
    width: 1280,
    height: 800,
    script: `
      clickButton('生成密钥对');
    `,
    waitFor: 'textarea[readonly]',
  },
  {
    file: '19-color.png',
    url: '/?app=Color',
    width: 1280,
    height: 800,
  },
  {
    file: '20-jwt-decoder.png',
    url: '/?app=JWTDecoder',
    width: 1280,
    height: 800,
    waitBeforeScript: 'textarea',
    script: `
      setValue(
        document.querySelector('textarea'),
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ik1hZ2ljIFRvb2xzIiwicm9sZSI6ImRldmVsb3BlciIsImlhdCI6MTcxNzI0NTAwMCwiZXhwIjoxNzE3MjQ4NjAwfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'
      );
    `,
    waitFor: 'textarea[readonly]',
  },
  {
    file: '21-markdown-editor.png',
    url: '/?app=MarkdownEditor',
    width: 1280,
    height: 800,
    waitFor: '.md-preview',
  },
  {
    file: '22-html-format.png',
    url: '/?app=HtmlFormat',
    width: 1280,
    height: 800,
    script: `
      clickButton('载入示例');
    `,
    waitFor: 'textarea[readonly]',
  },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findChrome() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates =
    process.platform === 'win32'
      ? [
          'C:/Program Files/Google/Chrome/Application/chrome.exe',
          'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
          'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
          'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
          join(process.env.LOCALAPPDATA ?? '', 'Google/Chrome/Application/chrome.exe'),
        ]
      : process.platform === 'darwin'
        ? [
            '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
            '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
            '/Applications/Chromium.app/Contents/MacOS/Chromium',
          ]
        : [
            '/usr/bin/google-chrome',
            '/usr/bin/google-chrome-stable',
            '/usr/bin/chromium',
            '/usr/bin/chromium-browser',
            '/usr/bin/microsoft-edge',
          ];
  const found = candidates.find((p) => p && existsSync(p));
  if (!found) {
    throw new Error('找不到 Chrome / Edge, 请用 CHROME_PATH 环境变量指定浏览器可执行文件');
  }
  return found;
}

function startStaticServer() {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0]);
      let filePath = normalize(join(DIST, urlPath));
      if (!filePath.startsWith(DIST)) {
        res.writeHead(403).end('forbidden');
        return;
      }
      if (!existsSync(filePath) || urlPath === '/') filePath = join(DIST, 'index.html');
      const body = await readFile(filePath);
      res.writeHead(200, {
        'Content-Type': MIME[extname(filePath).toLowerCase()] ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(body);
    } catch (err) {
      res.writeHead(404).end(String(err));
    }
  });
  return new Promise((resolveP) => {
    server.listen(0, '127.0.0.1', () => resolveP({ server, port: server.address().port }));
  });
}

async function launchChrome(chromePath, userDataDir) {
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--disable-background-networking',
    '--force-color-profile=srgb',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ];
  const proc = spawn(chromePath, args, { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((resolveP, reject) => {
    let buf = '';
    const timer = setTimeout(() => reject(new Error(`启动 Chrome 超时:\n${buf}`)), 15000);
    proc.stderr.on('data', (chunk) => {
      buf += chunk.toString();
      const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolveP(m[1]);
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome 提前退出 (${code}):\n${buf}`));
    });
  });
  return { proc, wsUrl };
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.sessionId = '';
    this.ready = new Promise((resolveP, reject) => {
      this.ws.onopen = resolveP;
      this.ws.onerror = (e) => reject(new Error(`CDP 连接失败: ${e.message ?? e}`));
    });
    this.ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve: res, reject: rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(`${msg.error.message} (${JSON.stringify(msg.error)})`));
        else res(msg.result);
      }
    };
  }

  async send(method, params = {}, sessionId = this.sessionId) {
    await this.ready;
    const id = ++this.id;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((res, rej) => {
      this.pending.set(id, { resolve: res, reject: rej });
      this.ws.send(JSON.stringify(payload));
    });
  }

  async attachPage() {
    const { targetId } = await this.send('Target.createTarget', { url: 'about:blank' }, '');
    const { sessionId } = await this.send('Target.attachToTarget', { targetId, flatten: true }, '');
    this.sessionId = sessionId;
    await this.send('Page.enable');
    await this.send('Runtime.enable');
    return sessionId;
  }

  async evaluate(expression) {
    const { result, exceptionDetails } = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (exceptionDetails) {
      throw new Error(`页面脚本执行失败: ${exceptionDetails.text} ${exceptionDetails.exception?.description ?? ''}`);
    }
    return result?.value;
  }

  async waitFor(selector, timeout = 15000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const ok = await this.evaluate(`!!document.querySelector(${JSON.stringify(selector)})`);
      if (ok) return true;
      await sleep(120);
    }
    throw new Error(`等待元素超时: ${selector}`);
  }

  close() {
    try {
      this.ws.close();
    } catch {
      /* ignore */
    }
  }
}

const PAGE_HELPERS = `
  window.setValue = (el, value) => {
    if (!el) throw new Error('找不到输入框');
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
    setter.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  window.clickButton = (text) => {
    const btn = [...document.querySelectorAll('button')].find((b) => (b.textContent || '').includes(text));
    if (!btn) throw new Error('找不到按钮: ' + text);
    btn.click();
    return true;
  };
`;

async function capture(cdp, port, shot) {
  const { file, url, width, height, script, extraCss, waitFor, waitBeforeScript } = shot;
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}${url}` });
  // 等新页面真正加载完 (避免匹配到上一张截图的 DOM)
  const start = Date.now();
  while (Date.now() - start < 15000) {
    const ready = await cdp.evaluate(
      `document.readyState === 'complete' && (location.pathname + location.search) === ${JSON.stringify(url)}`,
    );
    if (ready) break;
    await sleep(100);
  }
  await cdp.waitFor(url === '/' ? '.mt-browser' : '.mt-panel-body');
  // 等懒加载 chunk 渲染完成
  if (url !== '/') await cdp.waitFor('.mt-panel-body > *');
  await cdp.evaluate(`(() => {
    ${PAGE_HELPERS}
    let style = document.getElementById('__shot_theme__');
    if (!style) {
      style = document.createElement('style');
      style.id = '__shot_theme__';
      document.head.appendChild(style);
    }
    style.textContent = ${JSON.stringify(VSCODE_DARK_CSS + (extraCss ?? ''))};
    document.body.classList.add('vscode-dark');
  })()`);
  await sleep(400);
  // 脚本执行前重新注入 helpers (导航后上下文重置)
  await cdp.evaluate(`(() => { ${PAGE_HELPERS} })()`);
  if (shot.waitBeforeScript) await cdp.waitFor(shot.waitBeforeScript);
  if (script) {
    await cdp.evaluate(`(() => { ${script} })()`);
    await sleep(600);
  }
  if (waitFor) await cdp.waitFor(waitFor);
  await sleep(350);
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  const outPath = join(OUT_DIR, file);
  await writeFile(outPath, Buffer.from(data, 'base64'));
  console.log(`✓ ${file} (${width}x${height})`);
}

async function main() {
  if (!existsSync(join(DIST, 'index.html'))) {
    throw new Error('缺少 dist/webview/index.html, 请先执行 npm run build:webview');
  }
  await mkdir(OUT_DIR, { recursive: true });
  const chromePath = findChrome();
  const { server, port } = await startStaticServer();
  const userDataDir = await mkdtemp(join(tmpdir(), 'magic-tools-shots-'));
  const { proc, wsUrl } = await launchChrome(chromePath, userDataDir);
  const cdp = new CDP(wsUrl);
  try {
    await cdp.attachPage();
    for (const shot of SHOTS) {
      await capture(cdp, port, shot);
    }
  } finally {
    cdp.close();
    proc.kill();
    server.close();
    await rm(userDataDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
