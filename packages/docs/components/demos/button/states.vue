<script setup>
import { Button } from '@neokit/ui'
</script>

<template>
  <div class="row">
    <Button type="primary" loading>加载中</Button>
    <Button disabled>禁用</Button>
    <Button type="primary" danger>危险</Button>
    <Button round>圆角</Button>
    <Button circle>×</Button>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
