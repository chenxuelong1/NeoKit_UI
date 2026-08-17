<script setup>
import { ref } from 'vue'

const selectedKeys = ref([])

const columns = [
  { key: 'name', title: '姓名' },
  { key: 'age', title: '年龄' },
]

const data = [
  { id: 1, name: '张三', age: 25 },
  { id: 2, name: '李四', age: 30 },
  { id: 3, name: '王五', age: 28 },
]
</script>

<template>
  <Table :columns="columns" :data="data" selectable v-model:selected-keys="selectedKeys" />
</template>
