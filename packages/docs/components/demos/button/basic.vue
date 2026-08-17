<script setup>
import { Button } from '@neokit/ui'
</script>

<template>
  <div class="row">
    <Button type="primary">Primary</Button>
    <Button type="secondary">Secondary</Button>
    <Button type="text">Text</Button>
    <Button type="link">Link</Button>
    <Button type="dashed">Dashed</Button>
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
