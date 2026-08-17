# 主题定制

## 设计令牌系统

NeoKit UI 使用 CSS 自定义属性 (CSS Variables) 作为主题系统的核心，分为三层：

1. **原始令牌 (Primitive Tokens)** — 基础颜色、间距等
2. **语义令牌 (Semantic Tokens)** — 赋予业务含义
3. **组件令牌 (Component Tokens)** — 组件级变量

## 切换亮暗主题

```vue
<script setup lang="ts">
import { useTheme } from '@neokit/ui'

const { theme, setTheme } = useTheme('light')
</script>

<template>
  <button @click="setTheme(theme === 'light' ? 'dark' : 'light')">
    切换主题: {{ theme }}
  </button>
</template>
```

## 自定义主题

覆盖 CSS 变量即可：

```css
:root {
  --nk-color-primary: #7c3aed;
  --nk-radius-md: 6px;
}

[data-nk-theme='dark'] {
  --nk-color-primary: #a78bfa;
  --nk-bg-base: #0f0f0f;
}
```

## 交互状态与语义 tint 令牌

组件在 hover / selected / 禁用等状态下会使用以下令牌，主题间取值不同（亮色用浅灰/浅蓝，暗色用半透明叠加）：

| 令牌 | 亮色默认 | 暗色默认 | 用途 |
| --- | --- | --- | --- |
| `--nk-bg-container-hover` | `var(--nk-gray-100)` | `rgba(255,255,255,0.06)` | 容器/选项 hover 背景 |
| `--nk-color-primary-light` | `var(--nk-blue-50)` | `rgba(24,144,255,0.16)` | 主色浅色背景 |

语义 tint（作为背景/边框的浅色版本）：

| 令牌 | 亮色默认 | 暗色默认 |
| --- | --- | --- |
| `--nk-color-primary-bg` | `var(--nk-blue-50)` | `rgba(24,144,255,0.15)` |
| `--nk-color-primary-border` | `var(--nk-blue-200)` | `rgba(24,144,255,0.45)` |
| `--nk-color-success-bg` | `var(--nk-green-50)` | `rgba(82,196,26,0.15)` |
| `--nk-color-warning-bg` | `var(--nk-orange-50)` | `rgba(250,140,22,0.15)` |
| `--nk-color-danger-bg` | `var(--nk-red-50)` | `rgba(245,34,45,0.15)` |

自定义时覆盖对应令牌即可：

```css
:root {
  --nk-bg-container-hover: #f0f0f0;
  --nk-color-primary-light: #eef2ff;
}

[data-nk-theme='dark'] {
  --nk-color-primary-bg: rgba(124, 58, 237, 0.2);
}
```

## 主题生成器

即将推出在线主题编辑器，可从品牌色一键生成完整主题。
