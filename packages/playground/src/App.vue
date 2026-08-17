<template>
  <div class="playground">
    <header class="playground__header">
      <h1>NeoKit UI Playground</h1>
      <div class="playground__theme-switch">
        <button @click="toggleTheme">
          {{ theme === 'light' ? '🌙 Dark' : '☀️ Light' }}
        </button>
      </div>
    </header>

    <main class="playground__content">
      <!-- Button -->
      <section class="demo-section">
        <h2>Button 按钮</h2>
        <div class="demo-row">
          <Button type="primary">Primary</Button>
          <Button type="secondary">Secondary</Button>
          <Button type="text">Text</Button>
          <Button type="link">Link</Button>
          <Button type="dashed">Dashed</Button>
        </div>
        <div class="demo-row">
          <Button size="mini">Mini</Button>
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </div>
        <div class="demo-row">
          <Button type="primary" loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button type="primary" round>Round</Button>
          <Button type="primary" danger>Danger</Button>
        </div>
      </section>

      <!-- Input -->
      <section class="demo-section">
        <h2>Input 输入框</h2>
        <div class="demo-row">
          <Input v-model="inputValue" placeholder="请输入内容" style="width:300px" />
          <Input v-model="inputValue" clearable style="width:300px" />
        </div>
        <div class="demo-row">
          <Input v-model="inputValue" show-word-limit :maxlength="20" style="width:300px" />
          <Input v-model="inputValue" prefix-icon="🔍" placeholder="搜索..." style="width:300px" />
        </div>
      </section>

      <!-- Select -->
      <section class="demo-section">
        <h2>Select 选择器</h2>
        <div class="demo-row">
          <Select
            v-model="selectValue"
            :options="selectOptions"
            placeholder="请选择城市"
            style="width:240px"
          />
          <Select
            v-model="selectValues"
            :options="selectOptions"
            multiple
            placeholder="多选城市"
            style="width:300px"
          />
        </div>
      </section>

      <!-- Modal -->
      <section class="demo-section">
        <h2>Modal 对话框</h2>
        <div class="demo-row">
          <Button type="primary" @click="modalVisible = true">打开对话框</Button>
          <Modal
            v-model:visible="modalVisible"
            title="提示"
            @ok="modalVisible = false"
          >
            <p>这是对话框的内容。对话框使用 Teleport 渲染到 body。</p>
          </Modal>
        </div>
      </section>

      <!-- Table -->
      <section class="demo-section">
        <h2>Table 表格</h2>
        <Table :columns="tableColumns" :data="tableData" bordered />
      </section>

      <!-- Form -->
      <section class="demo-section">
        <h2>Form 表单</h2>
        <Form ref="formRef" :model="formModel" :rules="formRules" layout="horizontal" label-width="100px">
          <FormItem label="用户名" prop="username">
            <Input v-model="formModel.username" placeholder="请输入用户名" />
          </FormItem>
          <FormItem label="邮箱" prop="email">
            <Input v-model="formModel.email" placeholder="请输入邮箱" />
          </FormItem>
          <FormItem label="个人简介" prop="bio">
            <Input v-model="formModel.bio" textarea :rows="3" placeholder="请输入个人简介" />
          </FormItem>
          <FormItem label="性别" prop="gender">
            <Select
              v-model="formModel.gender"
              :options="genderOptions"
              placeholder="请选择性别"
              style="width:200px"
            />
          </FormItem>
          <FormItem label="所在城市" prop="city">
            <Select
              v-model="formModel.city"
              :options="selectOptions"
              placeholder="请选择城市"
              style="width:200px"
            />
          </FormItem>
          <FormItem>
            <Button type="primary" @click="handleFormSubmit">提交</Button>
            <Button style="margin-left:8px" @click="formRef?.resetFields()">重置</Button>
          </FormItem>
        </Form>
      </section>

      <!-- Menu -->
      <section class="demo-section">
        <h2>Menu 导航菜单</h2>
        <Menu :items="menuItems" style="width:240px" />
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import {
  Button,
  Input,
  Select,
  Modal,
  Table,
  Form,
  FormItem,
  Menu,
  useTheme,
} from '@neokit/ui'

const { theme, setTheme } = useTheme('light')

function toggleTheme() {
  setTheme(theme.value === 'light' ? 'dark' : 'light')
}

// Input
const inputValue = ref('Hello NeoKit')

// Select
const selectValue = ref('beijing')
const selectValues = ref<string[]>(['beijing', 'shanghai'])
const selectOptions = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '广州', value: 'guangzhou' },
  { label: '深圳', value: 'shenzhen' },
  { label: '杭州', value: 'hangzhou' },
  { label: '成都', value: 'chengdu' },
]

const genderOptions = [
  { label: '男', value: 'male' },
  { label: '女', value: 'female' },
  { label: '保密', value: 'other' },
]

// Modal
const modalVisible = ref(false)

// Table
const tableColumns = [
  { key: 'name', title: '姓名', width: '120px' },
  { key: 'age', title: '年龄', sortable: true, width: '80px' },
  { key: 'email', title: '邮箱', ellipsis: true },
  { key: 'city', title: '城市', width: '100px' },
  { key: 'role', title: '角色', width: '100px' },
]
const tableData = [
  { id: 1, name: '张三', age: 25, email: 'zhangsan@neokit.dev', city: '北京', role: '前端工程师' },
  { id: 2, name: '李四', age: 30, email: 'lisi@neokit.dev', city: '上海', role: '后端工程师' },
  { id: 3, name: '王五', age: 28, email: 'wangwu@neokit.dev', city: '广州', role: '全栈工程师' },
  { id: 4, name: '赵六', age: 32, email: 'zhaoliu@neokit.dev', city: '深圳', role: '架构师' },
  { id: 5, name: '孙七', age: 26, email: 'sunqi@neokit.dev', city: '杭州', role: '产品经理' },
  { id: 6, name: '周八', age: 29, email: 'zhouba@neokit.dev', city: '成都', role: '设计师' },
]

// Form
const formRef = ref()
const formModel = reactive({
  username: 'neokit_user',
  email: 'user@neokit.dev',
  bio: '这是一段个人简介',
  gender: 'male',
  city: 'beijing',
  agree: true,
})
const formRules = {
  username: [
    { required: true, message: '请输入用户名' },
    { min: 3, message: '用户名至少 3 个字符' },
  ],
  email: [
    { required: true, message: '请输入邮箱' },
    { pattern: /^[^\s@]+@[^\s@]+$/, message: '邮箱格式不正确' },
  ],
  bio: [{ max: 200, message: '个人简介不能超过 200 个字符' }],
  gender: [{ required: true, message: '请选择性别' }],
  city: [{ required: true, message: '请选择城市' }],
}

function handleFormSubmit() {
  formRef.value?.validate().then((valid: boolean) => {
    if (valid) {
      console.log('提交数据:', formModel)
      alert('表单提交成功！')
    }
  })
}

// Menu
const menuItems = [
  { key: 'home', label: '首页', icon: '🏠' },
  {
    key: 'products',
    label: '产品',
    icon: '📦',
    children: [
      { key: 'products-list', label: '产品列表' },
      { key: 'products-add', label: '添加产品' },
    ],
  },
  { key: 'about', label: '关于', icon: 'ℹ️' },
  { key: 'contact', label: '联系我们', disabled: true },
]
</script>

<style>
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--nk-bg-base);
  color: var(--nk-text-primary);
  min-height: 100vh;
  transition: background var(--nk-transition-normal), color var(--nk-transition-normal);
}

.playground__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid var(--nk-border-color);
  background: var(--nk-bg-elevated);
}

.playground__header h1 {
  font-size: 20px;
  font-weight: 600;
}

.playground__theme-switch button {
  padding: 8px 16px;
  border: 1px solid var(--nk-border-color);
  border-radius: var(--nk-radius-md);
  background: var(--nk-bg-base);
  color: var(--nk-text-primary);
  cursor: pointer;
  font-size: 14px;
}

.playground__content {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 24px;
}

.demo-section {
  margin-bottom: 40px;
}

.demo-section h2 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--nk-border-color);
}

.demo-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
</style>
