<script setup>
import Basic from './demos/container/basic.vue'
import BasicCode from './demos/container/basic.vue?raw'
</script>

# Container 布局容器

用于页面布局的通用容器。

## 基础用法

<Demo :code="BasicCode">
  <Basic />
</Demo>

## Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 | 尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 是否加载中 |
| class | `string` | — | 自定义类名 |
| style | `string \| CSSProperties` | — | 自定义样式 |

## Slots

| 名称 | 说明 |
| --- | --- |
| default | 容器内容 |

::: tip 开发中
Container 组件目前为早期版本，仅支持通用属性与内容插槽；方向（direction）、嵌套布局等专属能力正在开发中。
:::
