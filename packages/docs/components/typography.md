<script setup>
import Basic from './demos/typography/basic.vue'
import BasicCode from './demos/typography/basic.vue?raw'
</script>

# Typography 排版

用于文本排版与段落布局。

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
| default | 文本内容 |

::: tip 开发中
Typography 组件目前为早期版本，仅支持通用属性与内容插槽；标题（Title）、段落（Paragraph）、文本省略等专属能力正在开发中。
:::
