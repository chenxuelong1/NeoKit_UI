<script setup>
import { reactive } from 'vue'
import { Button } from '@neokit/ui'

const model = reactive({
  username: '',
  password: '',
})

const rules = {
  username: [{ required: true, message: '请输入用户名' }],
  password: [
    { required: true, message: '请输入密码' },
    { min: 6, message: '密码至少6位' },
  ],
}
</script>

<template>
  <Form :model="model" :rules="rules">
    <FormItem label="用户名" prop="username">
      <Input v-model="model.username" placeholder="请输入用户名" style="width: 220px" />
    </FormItem>
    <FormItem label="密码" prop="password">
      <Input v-model="model.password" type="password" placeholder="请输入密码" style="width: 220px" />
    </FormItem>
    <FormItem>
      <Button type="primary" html-type="submit">提交</Button>
    </FormItem>
  </Form>
</template>
