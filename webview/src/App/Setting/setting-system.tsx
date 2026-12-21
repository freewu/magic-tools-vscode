import { useState } from "react";
import { Divider, Form, Radio, Typography } from "antd";
import { AppStoreSetting } from "../AppStore/setting";
import { FavoritesSetting } from "../Favorites/setting";
import { useLocale, LOCALE_IDS, LOCALE_LABELS } from "../../hook/locale-context";
import type { LocaleId } from "../../i18n/lang";
import { tr } from "../../i18n/lang";
import settingLang from "./lang";

// 设置中心 -> 系统设置 (VSCode 版)
// 显示模式由 VSCode 主题决定, 侧边栏展开/宽度由 VSCode 面板布局决定, 这里只保留界面语言与扩展设置。
export const SettingSystem = () => {
  // 界面语言 (简/繁/EN)
  const { locale, setLocale } = useLocale();

  return (
    <Form
      labelCol={{ span: 5 }}
      wrapperCol={{ span: 18 }}
      layout="horizontal"
      style={{ maxWidth: 800 }}
    >
      <Form.Item label={ tr(settingLang, locale, 'lang', '界面语言') }>
        <Radio.Group
          value={ locale }
          onChange={ (e) => setLocale(e.target.value as LocaleId) }
        >
          { LOCALE_IDS.map((id) => (
            <Radio key={ id } value={ id }>{ LOCALE_LABELS[id] }</Radio>
          )) }
        </Radio.Group>
      </Form.Item>
      <Form.Item label={ tr(settingLang, locale, 'mode', '显示模式') }>
        <Typography.Text type="secondary">
          { tr(settingLang, locale, 'modeTip', '显示模式跟随 VS Code 主题自动切换') }
        </Typography.Text>
      </Form.Item>
      <Divider orientation="left" plain>{ tr(settingLang, locale, 'sider', '侧边栏') }</Divider>
      <Typography.Paragraph type="secondary" style={{ marginBottom: 12 }}>
        { tr(settingLang, locale, 'siderTip', '侧边栏布局由 VS Code 面板控制') }
      </Typography.Paragraph>
      <AppStoreSetting />
      <FavoritesSetting />
    </Form>
  )
}
