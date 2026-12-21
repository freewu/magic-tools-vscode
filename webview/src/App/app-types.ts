// 应用分类 (与 shell/registry.ts 的 APP_TYPES 保持单一来源)
// 各语言下的分类名由 i18n shell 词典的 cat.<key> 提供。
import { APP_TYPES as REGISTRY_APP_TYPES } from '../shell/registry';

export type AppTypeDef = { key: string; name: string };

export const APP_TYPES: Array<AppTypeDef> = REGISTRY_APP_TYPES.map((t) => ({ key: t.key, name: t.name }));
