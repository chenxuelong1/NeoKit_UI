<script setup>
import Basic from './demos/table/basic.vue'
import BasicCode from './demos/table/basic.vue?raw'
import Selectable from './demos/table/selectable.vue'
import SelectableCode from './demos/table/selectable.vue?raw'
</script>

# Table 表格

用于展示多条结构类似的数据，可对数据进行排序、筛选等操作。

## 基础用法

<Demo :code="BasicCode">
  <Basic />
</Demo>

## 可选择

<Demo :code="SelectableCode">
  <Selectable />
</Demo>

## API

### Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| columns | `TableColumn[]` | `[]` | 列配置 |
| data | `Record<string, any>[]` | `[]` | 表格数据 |
| rowKey | `string` | `id` | 行键名 |
| bordered | `boolean` | `false` | 是否显示边框 |
| striped | `boolean` | `true` | 是否显示斑马纹 |
| selectable | `boolean` | `false` | 是否可选择 |
| selectedKeys | `(string \| number)[]` | `[]` | 已选行键 |
| loading | `boolean` | `false` | 是否加载中 |
| sortKey | `string` | — | 排序字段 |
| sortOrder | `'asc' \| 'desc' \| ''` | `''` | 排序方向 |
| emptyText | `string` | 跟随 locale | 空数据文本 |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 | 尺寸 |

### Events

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| update:selectedKeys | `(keys)` | 选中行改变 |
| row-click | `(row, index)` | 点击行时触发 |
| sort-change | `(key, order)` | 排序改变时触发 |
