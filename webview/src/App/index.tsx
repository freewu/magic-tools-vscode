// 应用列表与菜单分组 (应用中心 / 我的收藏使用)
import { SwapOutlined, CodeOutlined, LockOutlined, CalculatorOutlined, GlobalOutlined, EllipsisOutlined, FormatPainterOutlined, PictureOutlined, AppstoreAddOutlined, TrophyOutlined, ClusterOutlined, ToolOutlined } from '@ant-design/icons';
import { Badge } from 'antd';
import type { ReactNode } from 'react';
import { APP_LIST, APP_TYPES } from '../shell/registry';

export type AppItem = {
  key: string;
  icon: string;
  label: string;
  type: string;
  desktop: boolean;
  web: boolean;
  isNew: boolean;
};

/** 全部已注册工具 (与侧边栏同源) */
export const appList: Array<AppItem> = APP_LIST.map((app) => ({
  key: app.key,
  icon: app.icon,
  label: app.name,
  type: app.type,
  desktop: app.desktop,
  web: app.web,
  isNew: app.isNew,
}));

// 生成 menu
export const genMenuList = (list: Array<AppItem>) => {
  type MenuGroup = { key: string; label: ReactNode; icon: ReactNode; children: AppItem[]; name: string };
  const MENU_ICONS: Record<string, ReactNode> = {
    convert: <SwapOutlined />,
    codec: <CodeOutlined />,
    crypto: <LockOutlined />,
    'value-calc': <CalculatorOutlined />,
    formatter: <FormatPainterOutlined />,
    image: <PictureOutlined />,
    generator: <AppstoreAddOutlined />,
    game: <TrophyOutlined />,
    network: <ClusterOutlined />,
    ops: <ToolOutlined />,
    webmaster: <GlobalOutlined />,
    misc: <EllipsisOutlined />,
  };
  const menuList = new Map<string, MenuGroup>(
    APP_TYPES.map(({ key, name }) => [key, { key, label: name, name, icon: MENU_ICONS[key], children: [] as AppItem[] }]),
  );
  for (const item of list) {
    if (menuList.has(item.type)) {
      menuList.get(item.type)?.children.push(item);
    }
  }
  for (const g of menuList.values()) {
    const count = g.children.length;
    g.label = (
      <span className="menu-group-label">
        <span>{g.label}</span>
        {count > 0 && <Badge count={count} size="small" overflowCount={999} style={{ backgroundColor: '#1677ff' }} />}
      </span>
    );
  }
  return Array.from(menuList.values());
};
