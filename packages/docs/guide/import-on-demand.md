# 按需引入

## 手动按需引入

```vue
<template>
  <Button type="primary">提交</Button>
</template>

<script setup lang="ts">
import { Button } from '@neokit/ui'
import '@neokit/ui/style.css'
</script>
```

## 自动导入（推荐）

使用 `@neokit/unplugin-neokit` 插件：

```bash
pnpm add -D @neokit/unplugin-neokit
```

```ts
// vite.config.ts
import NeoKitPlugin from '@neokit/unplugin-neokit/vite'

export default {
  plugins: [
    NeoKitPlugin(),
  ],
}
```

配置后即可直接使用组件，无需手动导入：

```vue
<template>
  <NkButton type="primary">按钮</NkButton>
  <NkInput v-model="text" placeholder="请输入" />
</template>
```

## Tree Shaking

NeoKit UI 完全支持 tree shaking，未使用的组件不会打包进最终产物。
