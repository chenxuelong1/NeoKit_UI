<script setup>
import { Button } from '@neokit/ui'
</script>

<template>
  <div class="row">
    <Button size="mini">Mini</Button>
    <Button size="small">Small</Button>
    <Button size="medium">Medium</Button>
    <Button size="large">Large</Button>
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
