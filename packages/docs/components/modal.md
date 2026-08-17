<script setup>
import Basic from './demos/modal/basic.vue'
import BasicCode from './demos/modal/basic.vue?raw'
</script>

# Modal 对话框

在保留当前页面状态的情况下，告知用户并承载相关操作。

## 基础用法

<Demo :code="BasicCode">
  <Basic />
</Demo>

## 自定义按钮文字

通过 `ok-text` / `cancel-text` 覆盖按钮文案：

```vue
<Modal v-model:visible="visible" title="确认删除" ok-text="删除" cancel-text="取消">
  <p>确定要删除此项吗？此操作不可撤销。</p>
</Modal>
```

## API

### Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| visible | `boolean` | `false` | 是否显示 |
| title | `string` | — | 标题 |
| width | `string \| number` | `520px` | 宽度 |
| okText | `string` | 跟随 locale | 确认按钮文字 |
| cancelText | `string` | 跟随 locale | 取消按钮文字 |
| closable | `boolean` | `true` | 是否显示关闭按钮 |
| maskClosable | `boolean` | `true` | 点击遮罩是否关闭 |
| escClosable | `boolean` | `true` | 按 ESC 是否关闭 |
| mask | `boolean` | `true` | 是否显示遮罩 |
| centered | `boolean` | `false` | 是否居中显示 |
| showFooter | `boolean` | `true` | 是否显示底部 |
| confirmLoading | `boolean` | `false` | 确认按钮加载状态 |
| zIndex | `number` | `1050` | 层级 |
| size | `'mini' \| 'small' \| 'medium' \| 'large'` | 跟随全局配置 | 尺寸 |

### Events

| 名称 | 参数 | 说明 |
| --- | --- | --- |
| update:visible | `(value: boolean)` | 可见状态改变 |
| ok | — | 点击确认按钮 |
| cancel | — | 点击取消按钮 |
| close | — | 关闭时触发 |

### Slots

| 名称 | 说明 |
| --- | --- |
| default | 对话框内容 |
| footer | 自定义底部 |
