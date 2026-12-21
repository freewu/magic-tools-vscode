import { createRoot } from 'react-dom/client';
// Excalidraw (白板) 样式改为入口级引入: 懒加载 chunk 内的 CSS import 在构建后可能只抽出样式文件而缺少 JS 侧注入,
// 会导致白板页样式丢失、画布/工具栏无布局 (看起来像没渲染)。入口静态引入进全局 CSS 后加载最稳定。
import '@excalidraw/excalidraw/index.css';
import Shell from './shell/Shell';

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(<Shell />);
}
