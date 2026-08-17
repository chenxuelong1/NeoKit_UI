<script setup>
import Basic from './demos/input/basic.vue'
import BasicCode from './demos/input/basic.vue?raw'
import Textarea from './demos/input/textarea.vue'
import TextareaCode from './demos/input/textarea.vue?raw'
import Clearable from './demos/input/clearable.vue'
import ClearableCode from './demos/input/clearable.vue?raw'
import Password from './demos/input/password.vue'
import PasswordCode from './demos/input/password.vue?raw'
</script>

# Input 输入框

通过鼠标或键盘输入字符。

## 基础用法

<Demo :code="BasicCode">
  <Basic />
</Demo>

## 文本域

<Demo :code="TextareaCode">
  <Textarea />
</Demo>

## 可清空与字数统计

<Demo :code="ClearableCode">
  <Clearable />
</Demo>

## 密码框

<Demo :code="PasswordCode">
  <Password />
</Demo>

## API

### Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string \| number` | — | 绑定值 |
| type | `string` | `text` | 类型 |
| placeholder | `string` | — | 占位文本 |
| disabled | `boolean` | `false` | 是否禁用 |
| readonly | `boolean` | `false` | 是否只读 |
| autofocus | `boolean` | `false` | 是否自动聚焦 |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 | 尺寸 |
| clearable | `boolean` | `false` | 是否可清空 |
| showPassword | `boolean` | `false` | 是否显示密码切换 |
| showWordLimit | `boolean` | `false` | 是否显示字数统计 |
| maxlength | `number` | — | 最大输入长度 |
| minlength | `number` | — | 最小输入长度 |
| textarea | `boolean` | `false` | 是否为文本域 |
| rows | `number` | — | 文本域行数 |
| prefixIcon | `string` | — | 前缀图标 |
| suffixIcon | `string` | — | 后缀图标 |
| prefixText | `string` | — | 前缀文本 |
| suffixText | `string` | — | 后缀文本 |
| status | `'error' \| 'warning' \| 'success'` | — | 状态 |
| message | `string` | — | 提示信息 |
| autocomplete | `string` | — | 自动完成 |
| name | `string` | — | 原生 name 属性 |

### Events

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value: string \| number)` | 值改变时触发 |
| focus | `(e: FocusEvent)` | 获得焦点时触发 |
| blur | `(e: FocusEvent)` | 失去焦点时触发 |
| clear | — | 点击清空按钮时触发 |

### Methods

| 名称 | 说明 |
| --- | --- |
| focus() | 使输入框获取焦点 |
| blur() | 使输入框失去焦点 |
| select() | 选中输入框内容 |
