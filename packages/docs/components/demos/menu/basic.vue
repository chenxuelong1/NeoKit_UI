<script setup>
const items = [
  { key: 'home', label: '首页', icon: '🏠' },
  {
    key: 'products',
    label: '产品',
    icon: '📦',
    children: [
      { key: 'list', label: '产品列表' },
      { key: 'add', label: '添加产品' },
    ],
  },
  { key: 'about', label: '关于', icon: 'ℹ️' },
]
</script>

<template>
  <Menu :items="items" />
</template>
