<script setup>
import { ref } from 'vue'

const value = ref('')
const options = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape' },
]
</script>

<template>
  <Select v-model="value" :options="options" filterable placeholder="搜索选项" style="width: 240px" />
</template>
