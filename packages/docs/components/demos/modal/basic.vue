<script setup>
import { ref } from 'vue'
import { Button } from '@neokit/ui'

const visible = ref(false)
</script>

<template>
  <Button type="primary" @click="visible = true">打开对话框</Button>
  <Modal v-model:visible="visible" title="提示" @ok="visible = false">
    <p>这是对话框的内容。</p>
  </Modal>
</template>
