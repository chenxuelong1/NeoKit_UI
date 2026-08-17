<script setup>
import Basic from './demos/link/basic.vue'
import BasicCode from './demos/link/basic.vue?raw'
</script>

# Link 链接

用于文字链接，可跳转到指定地址。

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
| default | 链接内容 |

::: tip 开发中
Link 组件目前为早期版本，仅支持通用属性与内容插槽；`href`、`type` 等链接专属能力正在开发中。
:::
