<script setup>
import Basic from './demos/select/basic.vue'
import BasicCode from './demos/select/basic.vue?raw'
import Multiple from './demos/select/multiple.vue'
import MultipleCode from './demos/select/multiple.vue?raw'
import Filterable from './demos/select/filterable.vue'
import FilterableCode from './demos/select/filterable.vue?raw'
</script>

# Select 选择器

当选项过多时，使用下拉菜单展示并选择内容。

## 基础用法

<Demo :code="BasicCode">
  <Basic />
</Demo>

## 多选

<Demo :code="MultipleCode">
  <Multiple />
</Demo>

## 可搜索

<Demo :code="FilterableCode">
  <Filterable />
</Demo>

## API

### Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| modelValue | `string \| number \| (string \| number)[]` | — | 绑定值 |
| options | `SelectOption[]` | `[]` | 选项数据 |
| placeholder | `string` | 跟随 locale | 占位文本 |
| multiple | `boolean` | `false` | 是否多选 |
| filterable | `boolean` | `false` | 是否可搜索 |
| remote | `boolean` | `false` | 是否远程搜索 |
| remoteMethod | `(query: string) => Promise<SelectOption[]>` | — | 远程搜索方法 |
| clearable | `boolean` | `false` | 是否可清空 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 是否加载中 |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 | 尺寸 |
| placement | `'top' \| 'bottom'` | `bottom` | 弹出位置 |
| maxTagCount | `number` | `5` | 最多显示标签数 |
| valueKey | `string` | `value` | 选项 value 字段名 |
| labelKey | `string` | `label` | 选项 label 字段名 |
| searchPlaceholder | `string` | 跟随 locale | 搜索框占位文本 |
| noDataText | `string` | 跟随 locale | 空数据文案 |

### Events

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| update:modelValue | `(value)` | 值改变时触发 |
| change | `(value)` | 值改变时触发 |
| search | `(query: string)` | 搜索时触发 |
| focus | `(e: FocusEvent)` | 获得焦点时触发 |
| blur | `(e: FocusEvent)` | 失去焦点时触发 |
