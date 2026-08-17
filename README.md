# NeoKit UI

> A modern, lightweight, and highly customizable Vue 3 component library.

## ✨ Features

- 🎨 **Soft Modern Design** — Unique visual language with subtle rounded corners and soft shadows
- 🎯 **TypeScript First** — 100% TypeScript with complete type inference
- 🌗 **Theme Engine** — Runtime light/dark/custom theme switching via CSS custom properties
- 📦 **Tree Shakable** — Component-level ESM exports and auto-import plugin
- ♿ **Accessible** — WCAG 2.1 AA compliant with full keyboard navigation
- 📖 **Interactive Docs** — Live playground, real-time editing, AI search

## 📦 Installation

```bash
pnpm add @neokit/ui
```

## 🚀 Quick Start

```vue
<template>
  <ConfigProvider :theme="theme">
    <Button type="primary" @click="handleClick">
      Hello NeoKit
    </Button>
  </ConfigProvider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, ConfigProvider } from '@neokit/ui'
import '@neokit/ui/dist/style.css'

const theme = ref<'light' | 'dark'>('light')
const handleClick = () => console.log('clicked!')
</script>
```

## 📄 License

MIT © NeoKit Team
