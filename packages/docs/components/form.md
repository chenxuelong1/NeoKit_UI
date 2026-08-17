<script setup>
import Basic from './demos/form/basic.vue'
import BasicCode from './demos/form/basic.vue?raw'
</script>

# Form 表单

由输入框、选择器、单选框、多选框等控件组成，用以收集、校验、提交数据。

## 基础用法

<Demo :code="BasicCode">
  <Basic />
</Demo>

## 布局模式

```vue
<Form layout="horizontal" label-width="80px">
  <!-- 水平布局 -->
</Form>

<Form layout="vertical">
  <!-- 垂直布局（默认） -->
</Form>
```

## API

### Form Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| model | `Record<string, any>` | — | 表单数据对象 |
| rules | `FormRules` | — | 验证规则 |
| layout | `'horizontal' \| 'vertical' \| 'inline'` | `vertical` | 布局模式 |
| labelWidth | `string \| number` | — | 标签宽度 |
| labelAlign | `'left' \| 'right' \| 'top'` | `right` | 标签对齐 |
| showMessage | `boolean` | `true` | 是否显示校验信息 |
| disabled | `boolean` | `false` | 是否禁用所有表单项 |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 | 尺寸 |

### Form Events

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| submit | `(model)` | 提交事件 |
| reset | — | 重置事件 |
| validate-fail | `(errors)` | 验证失败时触发 |

### Form Methods

| 名称 | 说明 |
| --- | --- |
| validate() | 验证所有表单项，返回 Promise\<boolean\> |
| resetFields() | 重置所有字段并清空验证 |
| clearValidate(fields?) | 清除指定字段的验证状态 |

### FormItem Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| label | `string` | — | 标签文本 |
| prop | `string` | — | 表单域 model 字段名 |
| required | `boolean` | `false` | 是否必填 |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 | 尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |

### FormItem Slots

| 名称 | 说明 |
| --- | --- |
| default | 表单控件 |
| label | 自定义标签内容 |
