/// <reference types="vite/client" />
// 应用 lib.ts 模块收集器 (Vite 版)
// 通过 import.meta.glob 枚举 src/App/<app>/lib.ts, 供设置中心配置导入导出使用。
import type { ComponentType, LazyExoticComponent } from 'react';
import { lazy } from 'react';

// key: '/src/App/MorseCodec/index.tsx' -> () => Promise<模块>
const pageGlob = import.meta.glob('/src/App/*/index.tsx');
// key: '/src/App/MorseCodec/lib.ts' -> () => Promise<模块>
const libGlob = import.meta.glob<Record<string, unknown>>('/src/App/*/lib.ts');

const lazyCache = new Map<string, LazyExoticComponent<ComponentType<Record<string, never>>>>();

/** 懒加载页面组件 (src/App/<key>/index.tsx 默认导出) */
export function lazyPage(key: string): LazyExoticComponent<ComponentType<Record<string, never>>> {
  let comp = lazyCache.get(key);
  if (!comp) {
    const loader = pageGlob[`/src/App/${key}/index.tsx`];
    if (!loader) throw new Error('未知应用页面: ' + key);
    comp = lazy(loader as () => Promise<{ default: ComponentType<Record<string, never>> }>);
    lazyCache.set(key, comp);
  }
  return comp;
}

/** 应用 lib 模块加载器 (src/App/<app>/lib.ts, 含 getDefault<Item> / setDefault<Item> 配置读写函数) */
export function libLoader(app: string): (() => Promise<Record<string, unknown>>) | undefined {
  return libGlob[`/src/App/${app}/lib.ts`];
}

/** 全部含 lib.ts 的应用 key (目录名) */
export function appLibKeys(): string[] {
  return Object.keys(libGlob).map((path) => path.replace(/^\/src\/App\//, '').replace(/\/lib\.ts$/, ''));
}
