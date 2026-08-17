<script setup>
import Basic from './demos/input-number/basic.vue'
import BasicCode from './demos/input-number/basic.vue?raw'
</script>

# InputNumber 数字输入框

用于输入数字，可控制步进增减。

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

::: tip 开发中
InputNumber 组件目前为早期版本，仅支持通用属性；`modelValue`、`min`/`max`、`step` 等数字输入专属能力正在开发中。
:::
