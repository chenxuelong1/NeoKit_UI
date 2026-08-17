<script setup>
import { ref } from 'vue'

const value = ref('')
const options = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三', value: '3' },
]
</script>

<template>
  <Select v-model="value" :options="options" placeholder="请选择" style="width: 240px" />
</template>
