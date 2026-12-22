// 版式图片导出: 把 A4 版式的 HTML 页面 (数独 / 字帖等) 逐页渲染成 PNG 保存
//
// 做法: 把页面 HTML 放进离屏容器 (沿用页面里已注入的版式 CSS),
// 用 html-to-image 的 toPng 按 A4 尺寸光栅化, 再交给 savePngFile
// (VSCode WebView 走系统保存对话框, 纯浏览器调试走下载)。
// 页面尺寸取 210mm × 297mm, pixelRatio 2 导出约 1588 × 2246 像素。
import { toPng } from 'html-to-image';
import { A4_MM } from './print';
import { savePngFile } from './tauri';

export interface SavePagesOptions {
  /** 文件名主体 (不含 .png 与页码后缀); 非法字符会被替换为下划线 */
  fileName: string;
  /** 导出像素倍率 (默认 2) */
  pixelRatio?: number;
  /** 追加到离屏容器的版式 CSS (页面里已注入预览样式时可不传) */
  css?: string;
}

export interface SavePagesResult {
  /** 成功保存的张数 */
  saved: number;
  /** 用户取消了保存对话框 (剩余页不再继续导出) */
  canceled: boolean;
}

/** 文件名主体清理: 去掉路径分隔符等系统不允许的字符 */
const safeFileName = (name: string): string => {
  const cleaned = String(name ?? '').replace(/[\\/:*?"<>|]+/g, '_').trim();
  return cleaned === '' ? 'sheet' : cleaned;
};

/**
 * 把多页 A4 HTML 逐页保存为 PNG 图片
 * @param pages 每项一页的 HTML (根节点通常是 `.pg`)
 * @returns 实际保存张数与是否被用户取消
 */
export async function savePagesAsPng(pages: readonly string[], opts: SavePagesOptions): Promise<SavePagesResult> {
  const result: SavePagesResult = { saved: 0, canceled: false };
  if (typeof document === 'undefined' || pages.length === 0) return result;

  const ratio = opts.pixelRatio ?? 2;
  const base = safeFileName(opts.fileName);

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-sheet-export-style', '1');
  if (opts.css) styleEl.textContent = opts.css;

  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.setAttribute('data-sheet-export', '1');
  host.style.cssText = 'position:fixed;left:-10000px;top:0;width:0;height:0;overflow:visible;pointer-events:none;';
  if (opts.css) host.appendChild(styleEl);
  document.body.appendChild(host);

  try {
    for (let i = 0; i < pages.length; i += 1) {
      const page = document.createElement('div');
      page.style.cssText = `position:relative;width:${A4_MM.width}mm;height:${A4_MM.height}mm;background:#fff;overflow:hidden;`;
      page.innerHTML = pages[i];
      host.appendChild(page);

      // 字体未就绪时首张图会回退成默认字体, 先等 document.fonts 完成
      // eslint-disable-next-line no-await-in-loop
      if (document.fonts?.ready) await document.fonts.ready;

      let dataUrl: string;
      try {
        // eslint-disable-next-line no-await-in-loop
        dataUrl = await toPng(page, { pixelRatio: ratio, cacheBust: false });
      } finally {
        page.remove();
      }

      const name = pages.length > 1 ? `${base}-${i + 1}.png` : `${base}.png`;
      // eslint-disable-next-line no-await-in-loop
      const ok = await savePngFile(name, dataUrl);
      if (!ok) {
        result.canceled = true;
        break;
      }
      result.saved += 1;
    }
  } finally {
    host.remove();
    styleEl.remove();
  }
  return result;
}
