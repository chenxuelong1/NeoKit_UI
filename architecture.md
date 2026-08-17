# 🏗️ NeoKit UI - 架构设计方案

> **版本**: v1.0.0-draft  
> **状态**: 规划阶段  
> **创建日期**: 2026-08-11

---

## 目录

1. [技术选型](#1-技术选型)
2. [项目结构](#2-项目结构)
3. [组件架构设计](#3-组件架构设计)
4. [构建系统](#4-构建系统)
5. [样式与主题系统](#5-样式与主题系统)
6. [测试策略](#6-测试策略)
7. [CI/CD 流程](#7-cicd-流程)
8. [包发布策略](#8-包发布策略)
9. [开发规范](#9-开发规范)

---

## 1. 技术选型

### 1.1 技术栈全景

```
┌─────────────────────────────────────────────────────────┐
│                      NeoKit UI                           │
├─────────────────────────────────────────────────────────┤
│  源码         Vue 3.5+  ·  TypeScript 5.5+              │
│  构建         Vite 6  ·  unbuild  ·  dts-bundle         │
│  样式         PostCSS  ·  CSS Custom Properties          │
│  测试         Vitest  ·  Playwright  ·  axe-core         │
│  文档         VitePress  ·  @nekodoc/playground          │
│  包管理        pnpm 9  ·  changesets                     │
│  CI/CD        GitHub Actions  ·  Vercel                  │
│  代码质量      ESLint  ·  Prettier  ·  commitlint        │
│  发布         npm  ·  GitHub Releases                    │
└─────────────────────────────────────────────────────────┘
```

### 1.2 选型理由

| 技术 | 选型理由 |
|------|---------|
| **Vue 3.5+** | Composition API、`<script setup>`、泛型组件、`defineSlots` 类型安全 |
| **TypeScript 5.5+** | 严格模式、模板字面量类型、更好的类型推导 |
| **pnpm** | 严格的依赖隔离、快速安装、原生 workspace 支持 |
| **Vite 6** | 极速 HMR、ESM 优先、插件生态丰富 |
| **unbuild** | 零配置库打包、自动 CJS/ESM 双输出、bundleless 模式 |
| **PostCSS** | 广泛的插件生态、与 Vite 内置集成、轻量 |
| **CSS Custom Properties** | 运行时主题切换、无 JS 开销、浏览器原生支持 |
| **Vitest** | 与 Vite 共享配置、极速启动、原生 ESM |
| **Playwright** | 跨浏览器 E2E、视觉回归、组件级测试 |
| **VitePress** | Vue 原生支持、SSG、Markdown + Vue SFC 混合 |
| **changesets** | 版本管理自动化、CHANGELOG 生成、发布流程规范化 |

---

## 2. 项目结构

### 2.1 Monorepo 布局

```
neokit-ui/
├── .github/
│   ├── workflows/                    # CI/CD 工作流
│   │   ├── ci.yml                    # 主 CI (lint + test + build)
│   │   ├── visual-test.yml           # 视觉回归测试
│   │   └── release.yml               # 自动发布
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── .vscode/
│   ├── settings.json                 # 工作区配置
│   └── extensions.json               # 推荐扩展
│
├── packages/
│   ├── neokit/                       # 🎯 核心组件库
│   │   ├── src/
│   │   │   ├── components/           # 组件源码
│   │   │   │   ├── button/
│   │   │   │   │   ├── src/
│   │   │   │   │   │   ├── Button.vue
│   │   │   │   │   │   ├── ButtonGroup.vue
│   │   │   │   │   │   ├── button.ts       # 组件逻辑 composable
│   │   │   │   │   │   ├── button.css      # 组件样式
│   │   │   │   │   │   └── button.test.ts  # 单元测试
│   │   │   │   │   ├── index.ts            # 组件入口
│   │   │   │   │   └── Button.stories.md   # 组件文档 (VitePress)
│   │   │   │   ├── input/
│   │   │   │   ├── modal/
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── composables/           # 共享逻辑
│   │   │   │   ├── useTheme.ts
│   │   │   │   ├── useId.ts
│   │   │   │   ├── useFocus.ts
│   │   │   │   ├── useKeyboard.ts
│   │   │   │   ├── useZIndex.ts
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── directives/            # 共享指令
│   │   │   │   ├── vClickOutside.ts
│   │   │   │   ├── vTooltip.ts
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── providers/             # Provide/Inject 上下文
│   │   │   │   ├── ConfigProvider.vue
│   │   │   │   ├── FormProvider.ts
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── styles/                # 全局样式
│   │   │   │   ├── tokens/            # 设计令牌
│   │   │   │   │   ├── colors.css     # 颜色系统
│   │   │   │   │   ├── typography.css # 字体系统
│   │   │   │   │   ├── spacing.css    # 间距系统
│   │   │   │   │   ├── shadows.css    # 阴影系统
│   │   │   │   │   └── radii.css      # 圆角系统
│   │   │   │   ├── themes/
│   │   │   │   │   ├── light.css      # 亮色主题
│   │   │   │   │   └── dark.css       # 暗色主题
│   │   │   │   ├── reset.css          # 浏览器重置
│   │   │   │   ├── base.css           # 基础样式
│   │   │   │   └── utils.css          # 工具类
│   │   │   │
│   │   │   ├── utils/                 # 工具函数
│   │   │   │   ├── dom.ts
│   │   │   │   ├── types.ts
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── locale/                # 国际化
│   │   │   │   ├── zh-CN.ts
│   │   │   │   ├── en-US.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── icon/                  # 图标系统
│   │   │   │   ├── icons/             # SVG 源文件
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   └── index.ts               # 组件库总入口
│   │   │
│   │   ├── build/                     # 构建配置
│   │   │   ├── vite.config.ts
│   │   │   ├── unbuild.config.ts
│   │   │   ├── postcss.config.js
│   │   │   └── plugins/               # 自定义插件
│   │   │
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── CHANGELOG.md
│   │
│   ├── docs/                          # 📖 文档站点
│   │   ├── .vitepress/
│   │   │   ├── config.ts
│   │   │   └── theme/
│   │   ├── guide/
│   │   ├── components/
│   │   ├── playground/
│   │   ├── index.md
│   │   └── package.json
│   │
│   ├── playground/                    # 🧪 本地开发 Playground
│   │   ├── src/
│   │   │   ├── App.vue
│   │   │   └── main.ts
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   └── unplugin-neokit/               # 🔌 自动导入插件
│       ├── src/
│       │   ├── index.ts
│       │   ├── vite.ts
│       │   ├── webpack.ts
│       │   └── rspack.ts
│       ├── package.json
│       └── tsconfig.json
│
├── scripts/                           # 项目脚本
│   ├── build-all.sh
│   ├── release.sh
│   └── new-component.js               # 组件脚手架脚本
│
├── .eslintrc.cjs
├── .prettierrc
├── .commitlintrc.cjs
├── pnpm-workspace.yaml
├── package.json                       # 根 package.json
├── tsconfig.base.json                 # 基础 TS 配置
├── vitest.workspace.ts                # Vitest workspace 配置
├── LICENSE
├── README.md
├── CHANGELOG.md
└── CONTRIBUTING.md
```

### 2.2 关键目录设计原则

| 目录 | 原则 |
|------|------|
| `packages/neokit/src/components/` | 每个组件一个文件夹，包含 `.vue`、`.css`、`.ts`、`.test.ts` 和 `index.ts` |
| `src/composables/` | 跨组件共享的状态逻辑，统一的 `useXxx` 命名 |
| `src/styles/tokens/` | 纯 CSS 变量文件，产品/设计可直接修改 |
| `src/providers/` | Vue `provide/inject` 上下文组件 |
| `packages/docs/` | VitePress 文档站点，组件文档以 `.md` 形式就近放入组件目录 |
| `packages/playground/` | 开发调试用独立 Vite 项目 |

---

## 3. 组件架构设计

### 3.1 组件分层

```
┌──────────────────────────────────┐
│         业务组件 (Project)         │  ← 用户项目
├──────────────────────────────────┤
│     NeoKit UI Components          │  ← 本组件库
│  ┌──────────┐ ┌──────────┐       │
│  │ Composite │ │ Feedback │  ...  │
│  │  (Table)  │ │  (Modal) │       │
│  ├──────────┴─┴──────────┤       │
│  │    原子组件 (Primitives)  │       │
│  │  Button Input Tag Icon   │       │
│  ├──────────────────────────┤       │
│  │  Composables / Directives│       │  ← 共享逻辑层
│  ├──────────────────────────┤       │
│  │  Design Tokens / Theme   │       │  ← 设计令牌层
│  └──────────────────────────┘       │
└──────────────────────────────────┘
```

### 3.2 组件设计模式

#### 模式一：组合模式 (Composition)

```vue
<!-- 优先通过组合而非配置 -->
<Button>
  <Icon name="search" />
  Search
</Button>

<!-- 也支持 props 快捷方式 -->
<Button icon="search" />
```

#### 模式二：受控/非受控

```vue
<!-- 非受控：组件内部管理状态 -->
<Checkbox v-model="checked" />

<!-- 受控：外部完全控制 -->
<Checkbox :model-value="checked" @update:model-value="handleChange" />
```

#### 模式三：Provider 模式

```vue
<!-- 全局配置跨层级传递 -->
<ConfigProvider :theme="theme" :locale="locale" :size="size">
  <App />
</ConfigProvider>
```

### 3.3 单个组件文件结构规范

```
button/
├── index.ts              # 导出入口：export { default as Button } from './src/Button.vue'
├── src/
│   ├── Button.vue        # 主组件 SFC
│   ├── ButtonGroup.vue   # 子组件（如有）
│   ├── button.ts         # composable 逻辑
│   ├── button.css        # 组件样式（CSS Modules 或 scoped 分析后决定）
│   ├── button.test.ts    # 单元测试
│   └── types.ts          # 组件类型定义
└── Button.stories.md     # 组件文档（VitePress 格式）
```

### 3.4 TypeScript 类型系统

```typescript
// 全局类型定义示例
declare namespace NeoKit {
  // 尺寸
  type Size = 'mini' | 'small' | 'medium' | 'large'

  // 组件通用 Props
  interface CommonProps {
    size?: Size
    disabled?: boolean
    loading?: boolean
    class?: string
    style?: CSSProperties | string
  }

  // 表单组件通用 Props
  interface FormComponentProps<T = any> extends CommonProps {
    modelValue?: T
    placeholder?: string
    readonly?: boolean
  }
}

// 组件 Props 继承示例
interface ButtonProps extends NeoKit.CommonProps {
  type?: 'primary' | 'secondary' | 'text' | 'link' | 'dashed'
  htmlType?: 'button' | 'submit' | 'reset'
  icon?: string
  iconPosition?: 'left' | 'right'
  round?: boolean
  circle?: boolean
  block?: boolean
  onClick?: (e: MouseEvent) => void
}
```

### 3.5 组件注册方式

```typescript
// 方式一：全量引入 (不推荐，但提供)
import { createApp } from 'vue'
import NeoKit from '@neokit/ui'
import '@neokit/ui/dist/style.css' // 全量样式

createApp(App).use(NeoKit).mount('#app')

// 方式二：按需引入 (推荐)
import { Button, Input, Modal } from '@neokit/ui'
import '@neokit/ui/es/button/style.css' // 按需样式

// 方式三：自动导入 (最推荐)
// unplugin-neokit 自动处理组件和样式导入
// vite.config.ts
import NeoKitPlugin from '@neokit/unplugin-neokit/vite'
export default { plugins: [NeoKitPlugin()] }
```

---

## 4. 构建系统

### 4.1 构建目标

```
源码 TypeScript + Vue SFC
          │
          ▼
┌─────────────────────┐
│    unbuild + Vite    │
├─────────────────────┤
│ ESM 输出  → dist/es/  │  ← 主入口，tree-shaking 友好
│ CJS 输出  → dist/lib/ │  ← 兼容旧项目
│ 类型声明  → dist/types/│  ← .d.ts 文件
│ 样式输出  → dist/es/   │  ← 组件级 CSS
│ 全量样式  → dist/style.css│
│ UMD 输出  → dist/umd/  │  ← CDN 引用
└─────────────────────┘
```

### 4.2 构建配置要点

```typescript
// unbuild.config.ts (示例)
export default defineBuildConfig({
  entries: ['src/index.ts'],
  declaration: true,            // 生成 .d.ts
  clean: true,
  rollup: {
    emitCJS: true,
    inlineDependencies: false,  // 外部化依赖
  },
  externals: ['vue'],
  hooks: {
    'build:done': async () => {
      // 复制 CSS 文件到 dist
      // 生成 package.json exports map
    }
  }
})
```

### 4.3 package.json exports 设计

```json
{
  "name": "@neokit/ui",
  "type": "module",
  "main": "./dist/lib/index.cjs",
  "module": "./dist/es/index.mjs",
  "types": "./dist/types/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/es/index.mjs",
      "require": "./dist/lib/index.cjs",
      "types": "./dist/types/index.d.ts"
    },
    "./es/*": "./dist/es/*",
    "./lib/*": "./dist/lib/*",
    "./dist/style.css": "./dist/style.css",
    "./package.json": "./package.json"
  },
  "sideEffects": ["**/*.css"]
}
```

---

## 5. 样式与主题系统

### 5.1 设计令牌（Design Tokens）三层架构

```
Layer 1: Primitive Tokens       --nk-color-blue-500: #1890ff
    │
    ▼
Layer 2: Semantic Tokens        --nk-color-primary: var(--nk-color-blue-500)
    │
    ▼
Layer 3: Component Tokens       --nk-button-primary-bg: var(--nk-color-primary)
```

```css
/* tokens/colors.css - Layer 1 */
:root {
  --nk-blue-50: #e6f7ff;
  --nk-blue-100: #bae7ff;
  --nk-blue-200: #91d5ff;
  --nk-blue-300: #69c0ff;
  --nk-blue-400: #40a9ff;
  --nk-blue-500: #1890ff;
  --nk-blue-600: #096dd9;
  --nk-blue-700: #0050b3;
  --nk-blue-800: #003a8c;
  --nk-blue-900: #002766;

  /* Neutral palette */
  --nk-gray-50: #fafafa;
  --nk-gray-100: #f5f5f5;
  /* ... */
  --nk-gray-900: #262626;

  /* Semantic aliases */
  --nk-color-primary: var(--nk-blue-500);
  --nk-color-success: var(--nk-green-500);
  --nk-color-warning: var(--nk-orange-500);
  --nk-color-danger: var(--nk-red-500);
  --nk-color-info: var(--nk-blue-400);

  --nk-text-primary: var(--nk-gray-900);
  --nk-text-secondary: var(--nk-gray-600);
  --nk-text-disabled: var(--nk-gray-400);

  --nk-bg-base: #ffffff;
  --nk-bg-container: var(--nk-gray-50);
  --nk-bg-elevated: #ffffff;

  --nk-border-color: var(--nk-gray-200);
  --nk-border-radius-sm: 4px;
  --nk-border-radius-md: 8px;
  --nk-border-radius-lg: 12px;
  --nk-border-radius-round: 999px;

  --nk-shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.06);
  --nk-shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);
  --nk-shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.10);

  --nk-font-size-xs: 10px;
  --nk-font-size-sm: 12px;
  --nk-font-size-md: 14px;
  --nk-font-size-lg: 16px;
  --nk-font-size-xl: 20px;
  --nk-font-size-xxl: 24px;

  --nk-spacing-xs: 4px;
  --nk-spacing-sm: 8px;
  --nk-spacing-md: 12px;
  --nk-spacing-lg: 16px;
  --nk-spacing-xl: 24px;
  --nk-spacing-xxl: 32px;

  --nk-transition-fast: 0.15s ease;
  --nk-transition-normal: 0.25s ease;
  --nk-transition-slow: 0.35s ease;
}
```

### 5.2 暗色主题

```css
/* themes/dark.css */
[data-nk-theme='dark'] {
  --nk-color-primary: var(--nk-blue-400);
  --nk-text-primary: rgba(255, 255, 255, 0.85);
  --nk-text-secondary: rgba(255, 255, 255, 0.65);
  --nk-text-disabled: rgba(255, 255, 255, 0.30);
  --nk-bg-base: #141414;
  --nk-bg-container: #1f1f1f;
  --nk-bg-elevated: #2a2a2a;
  --nk-border-color: #333333;
  --nk-shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.30);
  --nk-shadow-md: 0 4px 12px rgba(0, 0, 0, 0.35);
  --nk-shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.40);
}
```

### 5.3 组件样式隔离方案

```css
/* button/button.css - 使用 CSS 变量而非硬编码值 */
.nk-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--nk-spacing-sm) var(--nk-spacing-lg);
  font-size: var(--nk-font-size-md);
  border-radius: var(--nk-border-radius-md);
  border: 1px solid var(--nk-border-color);
  background: var(--nk-bg-base);
  color: var(--nk-text-primary);
  cursor: pointer;
  transition: all var(--nk-transition-fast);
  outline: none;

  &:focus-visible {
    box-shadow: 0 0 0 2px var(--nk-color-primary);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Variant: Primary */
  &.nk-button--primary {
    background: var(--nk-color-primary);
    border-color: var(--nk-color-primary);
    color: #fff;

    &:hover:not(:disabled) {
      background: var(--nk-blue-600);
    }
  }
}
```

### 5.4 CSS 命名规范

- 类名前缀：`.nk-` (neokit)
- BEM 变体：`.nk-button` → `.nk-button--primary` → `.nk-button--large` → `.nk-button__icon`
- 状态：`.nk-button--loading`、`.nk-button--disabled`

---

## 6. 测试策略

### 6.1 测试金字塔

```
                    ┌─────────┐
                    │   E2E    │   Playwright (关键流程)
                    │   5%     │
                  ┌─┴─────────┴─┐
                  │  集成测试    │   Vitest + @vue/test-utils
                  │    15%      │   (组件间交互、表单提交流程)
                ┌─┴─────────────┴─┐
                │    单元测试      │   Vitest (composables、utils、
                │      70%        │   组件渲染、事件、props)
              ┌─┴─────────────────┴─┐
              │  静态分析 / Lint    │   TypeScript + ESLint (类型安全、规范)
              │        10%          │
              └─────────────────────┘
```

### 6.2 测试工具矩阵

| 层级 | 工具 | 覆盖目标 |
|------|------|---------|
| 类型检查 | `tsc --noEmit` | 100% 类型覆盖，无 any 泄漏 |
| 代码规范 | ESLint + Prettier | 所有源码文件 |
| 组件单元测试 | Vitest + @vue/test-utils | Props、Events、Slots、状态、边界值 |
| Composable 测试 | Vitest | 所有共享 composable |
| 无障碍测试 | Vitest + axe-core | 所有组件渲染树 |
| 视觉回归 | Playwright + @playwright/test | 组件 Demo 截图对比 |
| E2E | Playwright | 关键用户流程（表单提交、导航跳转） |

### 6.3 组件测试清单

每个组件至少覆盖以下场景：

```typescript
// button.test.ts 示例结构
describe('Button', () => {
  // 1. 基础渲染
  it('renders correctly with default props')
  it('renders slot content')

  // 2. Props
  describe('Props', () => {
    it.each(['primary', 'secondary', 'text', 'link', 'dashed'])
      ('renders correct class for type=%s', (type) => {})
    it('applies disabled state correctly')
    it('shows loading spinner when loading=true')
    it('renders icon when icon prop is set')
  })

  // 3. Events
  describe('Events', () => {
    it('emits click event')
    it('does not emit click when disabled')
    it('does not emit click when loading')
  })

  // 4. Accessibility
  describe('a11y', () => {
    it('has button role')
    it('is focusable via keyboard')
    it('supports Enter/Space key press')
    it('has no axe violations')
  })

  // 5. 边界情况
  describe('Edge Cases', () => {
    it('handles very long text gracefully')
    it('renders correctly with empty slot')
  })
})
```

---

## 7. CI/CD 流程

### 7.1 工作流设计

```
Push / PR 提交
     │
     ▼
┌─────────────┐
│  ci.yml      │  每个 PR / push 触发
│  ├── lint    │  ESLint + Prettier + TypeScript 检查
│  ├── test    │  Vitest 单元测试 + 覆盖率报告
│  ├── build   │  构建验证 + BundleMon 体积分析
│  └── a11y    │  axe-core 自动化检测
└──────┬───────┘
       │ (合并到 main 分支后)
       ▼
┌─────────────┐
│visual-test   │  视觉回归测试（仅 main 分支）
│  └── playwright│  组件 Demo 截图对比
└──────┬───────┘
       │ (手动触发或定时)
       ▼
┌─────────────┐
│ release.yml  │  发布流程
│  ├── version │  changesets 计算版本
│  ├── publish │  npm publish
│  └── docs    │  Vercel 部署文档站点
└──────────────┘
```

### 7.2 主要 CI 配置（GitHub Actions）

```yaml
# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - run: pnpm lint        # ESLint + Prettier
      - run: pnpm type-check  # tsc --noEmit

  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [18, 20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - run: pnpm test --coverage
      - uses: codecov/codecov-action@v4

  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - run: pnpm build
      - run: pnpm bundlesize   # BundleMon
```

---

## 8. 包发布策略

### 8.1 版本管理

- **规范**：[Semantic Versioning](https://semver.org/) (SemVer)
- **工具**：changesets + GitHub Actions
- **流程**：
  1. 开发者在 PR 中添加 changeset（`pnpm changeset`）
  2. 合并后 CI 自动创建 "Version Packages" PR
  3. 审查后合并，CI 自动发布到 npm

### 8.2 npm 发布项

| 包名 | 说明 | 发布方式 |
|------|------|---------|
| `@neokit/ui` | 核心组件库 | 正式发布 |
| `@neokit/unplugin-neokit` | 自动导入插件 | 正式发布 |
| `@neokit/icons` | 图标包（可选拆分）| 后续发布 |

### 8.3 发布前检查清单

- [ ] 所有单元测试通过
- [ ] 类型检查通过（`tsc --noEmit`）
- [ ] 构建产物验证
- [ ] 视觉回归测试无意外变化
- [ ] CHANGELOG 更新
- [ ] 文档站点预览通过
- [ ] BundleMon 体积在阈值内
- [ ] a11y 检测无新增违规
- [ ] 在 Demo App 中手动验证

---

## 9. 开发规范

### 9.1 编码规范

| 规范 | 工具 | 说明 |
|------|------|------|
| 代码格式 | Prettier | 统一格式化 |
| 代码规范 | ESLint + @typescript-eslint + eslint-plugin-vue | 语法+最佳实践 |
| 提交信息 | commitlint + conventional commits | `feat(button): add loading state` |
| 文件命名 | 约定 | 组件：PascalCase；工具：camelCase；样式：kebab-case |

### 9.2 组件开发 Checklist

```markdown
## 新组件开发 Checklist

- [ ] 组件 SFC 编写（`<script setup lang="ts">`）
- [ ] TypeScript Props / Events / Slots 类型定义
- [ ] 组件样式（CSS 变量驱动）
- [ ] 单元测试（覆盖 Props、Events、a11y）
- [ ] 组件文档（Demo + API 表 + 使用指南）
- [ ] 注册到 `src/index.ts`
- [ ] a11y 检查通过
- [ ] 在 Playground 中验证
- [ ] Changeset 记录
```

### 9.3 组件命名规范

```typescript
// 组件名：Nk + PascalCase
// 注册后使用：<NkButton />
const componentName = 'Nk' + 'Button'  // → NkButton

// 源文件命名
Button.vue        // ← 单文件组件
ButtonGroup.vue   // ← 子组件
button.ts         // ← composable
types.ts          // ← 类型定义
```

### 9.4 Git 分支策略

```
main         ← 正式发布分支
  └─ develop ← 开发分支
       ├─ feat/button   ← 功能分支
       ├─ fix/table-sort ← 修复分支
       └─ docs/api      ← 文档分支
```

### 9.5 Commit 规范

```
feat(button): add loading state support
fix(table): correct sorting behavior for null values
docs(modal): add Nesting usage example
style(input): adjust border-radius tokens
refactor(select): extract virtual scroll composable
test(form): add form validation edge cases
chore(deps): bump vite to v6
```

---

## 附录

### A. 关键依赖清单

```json
{
  "dependencies": {
    "vue": "^3.5.0"
  },
  "devDependencies": {
    "typescript": "^5.5.0",
    "vite": "^6.0.0",
    "unbuild": "^3.0.0",
    "@vitejs/plugin-vue": "^5.0.0",
    "vitest": "^2.0.0",
    "@vue/test-utils": "^2.4.0",
    "playwright": "^1.45.0",
    "postcss": "^8.4.0",
    "postcss-nesting": "^13.0.0",
    "vitepress": "^1.3.0",
    "@changesets/cli": "^2.27.0",
    "eslint": "^9.0.0",
    "prettier": "^3.3.0",
    "commitlint": "^19.0.0",
    "simple-git-hooks": "^2.11.0",
    "axe-core": "^4.9.0"
  }
}
```

### B. 决策记录

| ID | 决策 | 原因 | 日期 |
|----|------|------|------|
| D1 | 使用 unbuild 而非纯 Vite Library Mode | 更好的 CJS/ESM 双输出 + dts 生成 | 2026-08 |
| D2 | CSS 变量方案而非 CSS-in-JS | 零运行时开销、运行时主题切换、无 JS 依赖 | 2026-08 |
| D3 | Monorepo (pnpm workspace) | 独立版本控制、清晰边界、按需发布 | 2026-08 |
| D4 | 组件文档用 .md 而非 .stories.ts | VitePress 生态、Markdown 友好、降低维护成本 | 2026-08 |
| D5 | 不采用 Headless 模式 | Headless 提高门槛；内置高质量样式更具竞争力 | 2026-08 |

---

> 📌 **本文档为 v1.0.0-draft，随项目迭代持续更新。**
