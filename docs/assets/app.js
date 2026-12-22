/* Magic Tools for VS Code — 官网脚本
 *
 * 数据来自 docs/assets/tools-data.js (由 scripts/gen-docs.mjs 从源码生成)，
 * 所以这里的工具清单永远不会和扩展里的实际工具漂移。
 */

(() => {
  'use strict';

  const data = window.MAGIC_TOOLS_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  // ------------------------------------------------------------ 版本 / 链接

  const setText = (selector, text) => {
    for (const node of $$(selector)) node.textContent = text;
  };

  const setHref = (id, href) => {
    const node = document.getElementById(id);
    if (node && href) node.href = href;
  };

  if (data) {
    setText('[data-version]', data.version);
    setText('[data-total]', String(data.total));

    const links = data.links || {};
    setHref('header-repo', links.repo);
    setHref('hero-marketplace', links.marketplace);
    setHref('hero-marketplace-url', links.marketplace);
    setHref('hero-vsix', links.releases);
    setHref('feat-upstream', links.upstream);
    setHref('install-marketplace', links.marketplace);
    setHref('install-marketplace-url', links.marketplace);
    setHref('install-openvsx', links.openVsx);
    setHref('install-releases', links.releases);
    setHref('dev-repo', links.repo);
    setHref('footer-marketplace', links.marketplace);
    setHref('footer-openvsx', links.openVsx);
    setHref('footer-releases', links.releases);
    setHref('footer-issues', links.issues);
    setHref('footer-upstream', links.upstream);
    setHref('footer-repo', links.repo);
    document.title = `${data.name} for VS Code — ${data.total} 个开发者工具，左侧活动栏一键进入`;
  }

  const buildYear = $('#build-year');
  if (buildYear) buildYear.textContent = String(new Date().getFullYear());

  // ---------------------------------------------------------------- 主题切换

  const THEME_KEY = 'magic-tools-docs-theme';
  const themeToggle = $('#theme-toggle');
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeToggle?.setAttribute('aria-label', theme === 'dark' ? '切换到浅色主题' : '切换到深色主题');
  };

  applyTheme(document.documentElement.dataset.theme || 'light');
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* 隐私模式下忽略 */
    }
  });

  // ---------------------------------------------------------------- 复制按钮

  const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // 非 https / 老浏览器回退
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
  };

  for (const button of $$('[data-copy]')) {
    button.addEventListener('click', async () => {
      const raw = button.dataset.copy || '';
      const text =
        button.hasAttribute('data-copy-version') && data
          ? raw.replace('{version}', data.version)
          : raw;
      const original = button.textContent;
      try {
        await copyText(text);
        button.textContent = '已复制';
        button.classList.add('is-done');
      } catch {
        button.textContent = '复制失败';
      }
      setTimeout(() => {
        button.textContent = original;
        button.classList.remove('is-done');
      }, 1600);
    });
  }

  // ---------------------------------------------------------- 截图 / 轮播

  // 截图清单: 1280x800 工具面板截图 (用于首页轮播 + 画廊)
  const SHOTS = [
    { file: '02-aes-crypto.png', title: 'AES 加解密', desc: '对称加密 / 解密，支持多种模式与填充' },
    { file: '03-json-formatter.png', title: 'JSON 格式化', desc: '格式化、压缩、校验与树形查看' },
    { file: '04-qrcode-generator.png', title: '二维码生成', desc: '文本 / 链接快速生成二维码并下载' },
    { file: '05-timestamp.png', title: '时间戳转换', desc: '秒 / 毫秒时间戳与日期互转' },
    { file: '06-subnet-calculator.png', title: 'IP 子网计算器', desc: 'CIDR 网段划分与可用地址计算' },
    { file: '07-base64.png', title: 'Base64 编解码', desc: '文本与文件 Base64 编码解码' },
    { file: '08-hash.png', title: 'Hash 值计算', desc: 'MD5 / SHA / HMAC 等摘要计算' },
    { file: '09-number-convert.png', title: '进制转换', desc: '二 / 八 / 十 / 十六进制互转' },
    { file: '10-chmod.png', title: 'Chmod 权限', desc: '八进制与符号权限互相转换' },
    { file: '11-cron-rules.png', title: 'Cron 规则生成', desc: '可视化配置 Cron 表达式与执行时间预览' },
    { file: '12-password-generator.png', title: '密码生成', desc: '可配置字符集与长度的随机密码' },
    { file: '13-regex-tester.png', title: '正则测试', desc: '实时匹配高亮与分组结果查看' },
    { file: '14-sql-formatter.png', title: 'SQL 格式化', desc: 'SQL 语句美化、压缩与方言切换' },
    { file: '15-mermaid.png', title: 'Mermaid 编辑器', desc: '流程图 / 时序图即时预览与导出' },
    { file: '16-user-agent.png', title: 'User-Agent 解析', desc: '解析浏览器 / 系统 / 设备信息' },
    { file: '17-barcode.png', title: '条形码生成', desc: '多格式条形码生成与下载' },
    { file: '18-ssh-keygen.png', title: 'SSH 密钥生成', desc: '本地生成 SSH 公钥 / 私钥对' },
    { file: '19-color.png', title: 'CSS 配色', desc: '颜色格式转换、取色与配色预览' },
    { file: '20-jwt-decoder.png', title: 'JWT 编解码器', desc: '解析 JWT Header / Payload 与签发' },
    { file: '21-markdown-editor.png', title: 'Markdown 编辑器', desc: 'Markdown 实时预览与 HTML 源码输出' },
    { file: '22-html-format.png', title: 'HTML 格式化', desc: 'HTML 美化、压缩与 DOM 树查看' },
  ];  const shotSrc = (file) => `assets/screenshots/${file}`;

  // 首页整屏轮播图
  const carousel = $('#home');
  const slidesHost = $('#carousel-slides');
  const dotsHost = $('#carousel-dots');

  if (carousel && slidesHost && dotsHost) {
    const slidesData = SHOTS.filter((shot) => !shot.portrait);
    const total = slidesData.length;
    const prefersReduced = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
    const INTERVAL = 5000;

    const slides = slidesData.map((shot, index) => {
      const slide = document.createElement('div');
      slide.className = 'carousel-slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', `${index + 1} / ${total}：${shot.title}${shot.desc ? ' — ' + shot.desc : ''}`);

      const img = document.createElement('img');
      img.src = shotSrc(shot.file);
      img.alt = `Magic Tools ${shot.title} 界面截图`;
      img.width = 1280;
      img.height = 800;
      if (index > 0) img.loading = 'lazy';
      slide.append(img);
      return slide;
    });
    slidesHost.replaceChildren(...slides);

    const captionIndex = $('#carousel-index');
    const captionTitle = $('#carousel-title');
    const captionDesc = $('#carousel-desc');
    const captionTotal = $('#carousel-total');
    if (captionTotal) captionTotal.textContent = String(total);

    let current = 0;
    let timer = 0;

    const go = (index) => {
      current = ((index % total) + total) % total;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
      if (captionIndex) captionIndex.textContent = String(current + 1).padStart(2, '0');
      if (captionTitle) captionTitle.textContent = slidesData[current].title;
      if (captionDesc) captionDesc.textContent = slidesData[current].desc ?? '';
    };

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = 0;
      }
    };

    const start = () => {
      stop();
      if (prefersReduced) return;
      timer = setInterval(() => go(current + 1), INTERVAL);
    };

    const dots = slidesData.map((shot, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `切换到第 ${index + 1} 张：${shot.title}`);
      dot.addEventListener('click', () => {
        go(index);
        start();
      });
      return dot;
    });
    dotsHost.replaceChildren(...dots);

    $('#carousel-prev')?.addEventListener('click', () => {
      go(current - 1);
      start();
    });
    $('#carousel-next')?.addEventListener('click', () => {
      go(current + 1);
      start();
    });

    carousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        go(current - 1);
        start();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        go(current + 1);
        start();
      }
    });

    // 触屏 / 鼠标拖拽切图
    let pointerStartX = null;
    carousel.addEventListener('pointerdown', (event) => {
      pointerStartX = event.clientX;
    });
    carousel.addEventListener('pointerup', (event) => {
      if (pointerStartX === null) return;
      const delta = event.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(delta) > 40) {
        go(current + (delta < 0 ? 1 : -1));
        start();
      }
    });
    carousel.addEventListener('pointercancel', () => {
      pointerStartX = null;
    });

    // 悬停 / 聚焦 / 标签页不可见时暂停轮播
    carousel.addEventListener('pointerenter', stop);
    carousel.addEventListener('pointerleave', start);
    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', (event) => {
      if (!carousel.contains(event.relatedTarget)) start();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    go(0);
    start();
  }

  // 全部截图画廊
  const galleryHost = $('#shots-grid');
  if (galleryHost) {
    const figures = SHOTS.map((shot) => {
      const figure = document.createElement('figure');
      figure.className = `shot${shot.portrait ? ' shot-sidebar' : ''}`;

      const link = document.createElement('a');
      link.href = shotSrc(shot.file);
      link.target = '_blank';
      link.rel = 'noopener';

      const img = document.createElement('img');
      img.src = shotSrc(shot.file);
      img.alt = `Magic Tools ${shot.title} 界面截图`;
      img.loading = 'lazy';
      img.width = shot.portrait ? 380 : 1280;
      img.height = shot.portrait ? 860 : 800;
      link.append(img);

      const caption = document.createElement('figcaption');
      caption.textContent = shot.title;

      figure.append(link, caption);
      return figure;
    });
    galleryHost.replaceChildren(...figures);

    const shotCount = $('#shots-count');
    if (shotCount) shotCount.textContent = String(SHOTS.length);
  }

  // ---------------------------------------------------------------- 工具列表

  const grid = $('#tools-grid');
  const chips = $('#type-chips');
  const search = $('#tools-search');
  const result = $('#tools-result');
  const empty = $('#tools-empty');
  const allTable = $('#tools-table');

  if (!data || !grid || !chips) return;

  const types = data.types.filter((type) => type.tools.length > 0);
  const monogramOf = (name) => name.trim().charAt(0).toUpperCase();

  /** 扁平化工具清单, 附带分类信息与搜索用的小写文本 */
  const tools = types.flatMap((type) =>
    type.tools.map((tool) => ({
      ...tool,
      typeKey: type.key,
      typeName: type.name,
      searchText: `${tool.name} ${tool.key} ${type.name}`.toLowerCase(),
    })),
  );

  let activeType = 'all';
  let keyword = '';

  const matches = (tool) =>
    (activeType === 'all' || tool.typeKey === activeType) &&
    (keyword === '' || tool.searchText.includes(keyword));

  const toolCard = (tool) => {
    const link = document.createElement('a');
    link.className = 'tool';
    link.href = data.links?.repo ? `${data.links.repo}/tree/main/webview/src/App/${tool.key}` : '#tools';
    if (link.href.startsWith('http')) {
      link.target = '_blank';
      link.rel = 'noopener';
      link.title = `${tool.name} — 查看源码 (${tool.typeName})`;
    } else {
      link.title = `${tool.name} — ${tool.typeName}`;
    }

    const monogram = document.createElement('span');
    monogram.className = 'tool-monogram';
    monogram.textContent = monogramOf(tool.name);
    monogram.setAttribute('aria-hidden', 'true');

    const body = document.createElement('span');
    body.className = 'tool-body';
    const name = document.createElement('span');
    name.className = 'tool-name';
    name.textContent = tool.name;
    const meta = document.createElement('span');
    meta.className = 'tool-meta';
    meta.textContent = `${tool.typeName} · ${tool.key}`;
    body.append(name, meta);

    link.append(monogram, body);
    return link;
  };

  const render = () => {
    const visible = tools.filter(matches);
    grid.replaceChildren(...visible.map(toolCard));
    if (empty) empty.hidden = visible.length > 0;

    if (result) {
      const scope = activeType === 'all' ? '' : `（${types.find((t) => t.key === activeType)?.name}）`;
      result.textContent =
        keyword === '' && activeType === 'all'
          ? `共 ${data.total} 个工具`
          : `找到 ${visible.length} 个工具${scope}`;
    }

    for (const chip of $$('.chip', chips)) {
      chip.setAttribute('aria-pressed', String(chip.dataset.type === activeType));
    }
  };

  const makeChip = (label, type, count) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.dataset.type = type;
    chip.setAttribute('aria-pressed', 'false');
    chip.textContent = label;
    if (count !== undefined) {
      const badge = document.createElement('span');
      badge.className = 'chip-count';
      badge.textContent = String(count);
      chip.append(badge);
    }
    chip.addEventListener('click', () => {
      activeType = type;
      render();
    });
    return chip;
  };

  chips.append(makeChip('全部', 'all', data.total));
  for (const type of types) {
    chips.append(makeChip(type.name, type.key, type.tools.length));
  }

  search?.addEventListener('input', () => {
    keyword = search.value.trim().toLowerCase();
    render();
  });

  // "/" 快速聚焦搜索框
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = (event.target instanceof HTMLElement ? event.target.tagName : '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    event.preventDefault();
    search?.focus();
  });

  // 折叠区里的完整清单
  if (allTable) {
    const blocks = types.map((type) => {
      const block = document.createElement('div');
      block.className = 'cat-block';

      const title = document.createElement('h4');
      title.textContent = `${type.name} · ${type.tools.length}`;

      const list = document.createElement('ul');
      list.className = 'cat-list';
      for (const tool of type.tools) {
        const item = document.createElement('li');
        item.textContent = tool.name;
        list.append(item);
      }

      block.append(title, list);
      return block;
    });
    allTable.replaceChildren(...blocks);
  }

  render();
})();
