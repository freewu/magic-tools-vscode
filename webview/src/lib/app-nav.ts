// 打开另一个工具 (应用中心 / 我的收藏 的卡片点击)
// - VSCode WebView 内: 通知宿主在编辑器区打开对应的工具面板
// - 浏览器调试: 当前页切换 ?app=<key>
import { hasHost, postToHost } from './vscode';

export const openApp = (key: string, name?: string): void => {
  if (!key) return;
  if (hasHost()) {
    postToHost({ command: 'openTool', key, name: name ?? key });
    return;
  }
  const url = new URL(window.location.href);
  url.searchParams.set('app', key);
  window.location.href = url.toString();
};
