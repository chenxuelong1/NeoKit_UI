<script setup>
import Basic from './demos/menu/basic.vue'
import BasicCode from './demos/menu/basic.vue?raw'
</script>

# Menu 导航菜单

为页面和功能提供导航的菜单列表。

## 基础用法

<Demo :code="BasicCode">
  <Basic />
</Demo>

## 水平模式

```vue
<Menu :items="items" mode="horizontal" />
```

## 收起状态

```vue
<Menu :items="items" collapsed />
```

## API

### Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| items | `MenuItemData[]` | `[]` | 菜单项数据 |
| mode | `'vertical' \| 'horizontal' \| 'inline'` | `vertical` | 菜单模式 |
| selectedKeys | `string[]` | `[]` | 当前选中的菜单项 key |
| openKeys | `string[]` | `[]` | 当前展开的子菜单 key |
| collapsed | `boolean` | `false` | 是否收起 |
| accordion | `boolean` | `false` | 是否手风琴模式 |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 | 尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |

### Events

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| update:selectedKeys | `(keys: string[])` | 选中菜单变化 |
| update:openKeys | `(keys: string[])` | 展开子菜单变化 |
| select | `(key, item)` | 选择菜单项时触发 |
| submenu-change | `(key, open)` | 子菜单展开/收起 |

### Slots

| 名称 | 说明 |
| --- | --- |
| default | 自定义菜单内容 |
| `icon-{key}` | 自定义菜单项图标 |
| `label-{key}` | 自定义菜单项文本 |
