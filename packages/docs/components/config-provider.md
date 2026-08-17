# ConfigProvider 全局配置

为后代组件提供全局配置（尺寸、国际化、主题），也可以作为全局作用域包裹整棵组件树。

## 基础用法

```vue
<script setup lang="ts">
import { ConfigProvider, Button, Select } from '@neokit/ui'

const options = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
]
</script>

<template>
  <ConfigProvider size="large">
    <Button>大尺寸按钮</Button>
    <Select :options="options" />
  </ConfigProvider>
</template>
```

## 全局尺寸

`size` 会注入到所有未显式设置 `size` 的后代组件，优先级为：组件自身 `size` prop > ConfigProvider > 全局配置 > `medium`。

```vue
<template>
  <ConfigProvider size="small">
    <Button>继承 small</Button>
    <Button size="large">自身 large 覆盖</Button>
  </ConfigProvider>
</template>
```

## 国际化

传入语言包后，组件内置文案（如「请选择」「暂无数据」）会自动本地化。详见 [国际化指南](/guide/i18n)。

```vue
<script setup lang="ts">
import { ConfigProvider, zhCN, enUS } from '@neokit/ui'
import { ref } from 'vue'

const locale = ref(zhCN)
</script>

<template>
  <ConfigProvider :locale="locale">
    <Button @click="locale = locale === zhCN ? enUS : zhCN">切换语言</Button>
  </ConfigProvider>
</template>
```

## 主题

`theme` 会实时写入 `<html>` 的 `data-nk-theme` 属性以切换主题；设为 `auto` 时跟随系统偏好（`prefers-color-scheme`）。

```vue
<script setup lang="ts">
import { ConfigProvider } from '@neokit/ui'
import { ref } from 'vue'

const theme = ref<'light' | 'dark' | 'auto'>('light')
</script>

<template>
  <ConfigProvider :theme="theme">
    <button @click="theme = theme === 'light' ? 'dark' : 'light'">切换主题</button>
  </ConfigProvider>
</template>
```

## 通过插件全局配置

除了组件包裹，也可以在 `app.use` 时一次性配置全局默认值：

```ts
import { createApp } from 'vue'
import NeoKit, { zhCN } from '@neokit/ui'

const app = createApp(App)
app.use(NeoKit, {
  size: 'medium',
  locale: zhCN,
  theme: 'light',
})
```

## API

### Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | `'medium'` | 全局尺寸 |
| theme | `'light' \| 'dark' \| 'auto'` | `'light'` | 主题，`auto` 跟随系统 |
| locale | `Record<string, any>` | — | 语言包 |
| namespace | `string` | `'nk'` | 类名前缀 |

### Slots

| 名称 | 说明 |
| --- | --- |
| default | 需要接收全局配置的后代组件 |
