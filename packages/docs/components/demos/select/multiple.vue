<script setup>
import { ref } from 'vue'

const values = ref([])
const options = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三', value: '3' },
  { label: '选项四', value: '4' },
]
</script>

<template>
  <Select v-model="values" :options="options" multiple placeholder="请选择" style="width: 320px" />
</template>
