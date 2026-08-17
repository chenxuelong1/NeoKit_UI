# 安装

## 环境要求

- **Node.js** ≥ 18
- **Vue** ≥ 3.3
- **TypeScript** ≥ 5.0 (推荐)

## 使用包管理器安装

::: code-group
```bash [pnpm]
pnpm add @neokit/ui
```

```bash [npm]
npm install @neokit/ui
```

```bash [yarn]
yarn add @neokit/ui
```
:::

## 自动导入插件（推荐）

```bash
pnpm add -D @neokit/unplugin-neokit
```

配置 Vite：

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import NeoKitPlugin from '@neokit/unplugin-neokit/vite'

export default defineConfig({
  plugins: [
    vue(),
    NeoKitPlugin(),
  ],
})
```

## CDN 引入

```html
<link rel="stylesheet" href="https://unpkg.com/@neokit/ui/dist/style.css" />
<script src="https://unpkg.com/vue"></script>
<script src="https://unpkg.com/@neokit/ui"></script>
```
