<script setup>
import { ref } from 'vue'

const password = ref('')
</script>

<template>
  <Input v-model="password" type="password" show-password placeholder="请输入密码" style="width: 240px" />
</template>
