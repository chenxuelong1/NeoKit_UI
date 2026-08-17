<script setup>
import { ref } from 'vue'

const text = ref('')
</script>

<template>
  <Input v-model="text" textarea :rows="4" placeholder="请输入文本" style="width: 320px" />
</template>
