<script setup>
import Basic from './demos/button/basic.vue'
import BasicCode from './demos/button/basic.vue?raw'
import Size from './demos/button/size.vue'
import SizeCode from './demos/button/size.vue?raw'
import States from './demos/button/states.vue'
import StatesCode from './demos/button/states.vue?raw'
</script>

# Button 按钮

触发用户操作的交互元素。

## 基础用法

<Demo :code="BasicCode">
  <Basic />
</Demo>

## 不同尺寸

<Demo :code="SizeCode">
  <Size />
</Demo>

## 加载与状态

<Demo :code="StatesCode">
  <States />
</Demo>

## API

### Button Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| type | 按钮类型 | `'primary' \| 'secondary' \| 'text' \| 'link' \| 'dashed'` | `'secondary'` |
| size | 按钮尺寸 | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 |
| htmlType | 原生 type 属性 | `'button' \| 'submit' \| 'reset'` | `'button'` |
| icon | 图标名称 | `string` | - |
| iconPosition | 图标位置 | `'left' \| 'right'` | `'left'` |
| loading | 加载状态 | `boolean` | `false` |
| disabled | 禁用状态 | `boolean` | `false` |
| round | 圆角按钮 | `boolean` | `false` |
| circle | 圆形按钮 | `boolean` | `false` |
| block | 块级按钮 | `boolean` | `false` |
| ghost | 幽灵按钮 | `boolean` | `false` |
| danger | 危险按钮 | `boolean` | `false` |
| href | 链接地址，设置后渲染为 `<a>` | `string` | - |
| target | 链接打开方式 | `'_blank' \| '_self' \| '_parent' \| '_top'` | - |

### Button Events

| 事件 | 说明 | 类型 |
|------|------|------|
| click | 点击事件 | `(e: MouseEvent \| KeyboardEvent) => void` |

### Button Slots

| 插槽 | 说明 |
|------|------|
| default | 按钮文本 |
| icon | 图标内容 |
