import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'NeoKit UI',
  description: 'A modern Vue 3 component library',
  lang: 'zh-CN',

  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: '组件', link: '/components/button' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始',
          items: [
            { text: '快速上手', link: '/guide/getting-started' },
            { text: '安装', link: '/guide/installation' },
            { text: '按需引入', link: '/guide/import-on-demand' },
          ],
        },
        {
          text: '进阶',
          items: [
            { text: '主题定制', link: '/guide/theming' },
            { text: '国际化', link: '/guide/i18n' },
            { text: '贡献指南', link: '/guide/contributing' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'Link 链接', link: '/components/link' },
            { text: 'Typography 排版', link: '/components/typography' },
          ],
        },
        {
          text: '表单组件',
          items: [
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'InputNumber 数字输入框', link: '/components/input-number' },
            { text: 'Select 选择器', link: '/components/select' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'Radio 单选框', link: '/components/radio' },
            { text: 'Switch 开关', link: '/components/switch' },
            { text: 'Form 表单', link: '/components/form' },
          ],
        },
        {
          text: '布局组件',
          items: [
            { text: 'Grid 栅格', link: '/components/grid' },
            { text: 'Layout 布局', link: '/components/layout' },
            { text: 'Container 布局容器', link: '/components/container' },
            { text: 'Space 间距', link: '/components/space' },
            { text: 'Divider 分割线', link: '/components/divider' },
          ],
        },
        {
          text: '数据展示',
          items: [
            { text: 'Table 表格', link: '/components/table' },
            { text: 'Tag 标签', link: '/components/tag' },
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Avatar 头像', link: '/components/avatar' },
            { text: 'Badge 徽标', link: '/components/badge' },
            { text: 'Collapse 折叠面板', link: '/components/collapse' },
            { text: 'Tabs 标签页', link: '/components/tabs' },
            { text: 'Empty 空状态', link: '/components/empty' },
          ],
        },
        {
          text: '反馈组件',
          items: [
            { text: 'Modal 对话框', link: '/components/modal' },
            { text: 'Drawer 抽屉', link: '/components/drawer' },
            { text: 'Message 消息', link: '/components/message' },
            { text: 'Notification 通知', link: '/components/notification' },
            { text: 'Popover 气泡卡片', link: '/components/popover' },
            { text: 'Tooltip 文字提示', link: '/components/tooltip' },
            { text: 'Alert 警告', link: '/components/alert' },
            { text: 'Spin 加载中', link: '/components/spin' },
          ],
        },
        {
          text: '导航组件',
          items: [
            { text: 'Menu 导航菜单', link: '/components/menu' },
            { text: 'Breadcrumb 面包屑', link: '/components/breadcrumb' },
            { text: 'Pagination 分页', link: '/components/pagination' },
            { text: 'Steps 步骤条', link: '/components/steps' },
            { text: 'Dropdown 下拉菜单', link: '/components/dropdown' },
          ],
        },
        {
          text: '工具组件',
          items: [
            { text: 'ConfigProvider 全局配置', link: '/components/config-provider' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/neokit/ui' },
    ],
    search: {
      provider: 'local',
    },
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 NeoKit Team',
    },
  },
})
