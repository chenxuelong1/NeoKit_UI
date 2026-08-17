# 快速上手

## 安装

```bash
pnpm add @neokit/ui
```

## 完整引入

```ts
import { createApp } from 'vue'
import NeoKit from '@neokit/ui'
import '@neokit/ui/dist/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(NeoKit)
app.mount('#app')
```

## 按需引入

```vue
<template>
  <Button type="primary">Hello NeoKit</Button>
</template>

<script setup lang="ts">
import { Button } from '@neokit/ui'
import '@neokit/ui/style.css'
</script>
```

## 自动导入（推荐）

```bash
pnpm add -D @neokit/unplugin-neokit
```

```ts
// vite.config.ts
import NeoKitPlugin from '@neokit/unplugin-neokit/vite'

export default {
  plugins: [NeoKitPlugin()],
}
```

无需手动导入组件和样式，直接使用即可：

```vue
<template>
  <NkButton type="primary">Hello</NkButton>
  <NkInput v-model="text" />
</template>
```

## 主题切换

```vue
<script setup lang="ts">
import { useTheme } from '@neokit/ui'

const { theme, setTheme } = useTheme('light')
</script>

<template>
  <button @click="setTheme(theme === 'light' ? 'dark' : 'light')">
    切换主题
  </button>
</template>
```
