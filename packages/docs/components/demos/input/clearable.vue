<script setup>
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <Input
    v-model="value"
    clearable
    show-word-limit
    :maxlength="20"
    placeholder="可清空的输入框"
    style="width: 240px"
  />
</template>
