<template>
  <div class="demo">
    <div class="demo__preview">
      <slot />
    </div>
    <div class="demo__toolbar">
      <button type="button" class="demo__toggle" @click="showCode = !showCode">
        {{ showCode ? '收起代码' : '展开代码' }}
      </button>
    </div>
    <div v-if="showCode" class="demo__source">
      <pre><code>{{ code }}</code></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ code?: string }>()

const showCode = ref(false)
</script>

<style scoped>
.demo {
  margin: 16px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
}

.demo__preview {
  padding: 24px;
  background: var(--vp-c-bg-soft);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.demo__toolbar {
  display: flex;
  justify-content: flex-end;
  padding: 6px 12px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.demo__toggle {
  font-size: 12px;
  color: var(--vp-c-text-2);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
}

.demo__toggle:hover {
  color: var(--vp-c-brand);
  background: var(--vp-c-bg-soft);
}

.demo__source {
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-code-block-bg);
}

.demo__source pre {
  margin: 0;
  padding: 16px;
  overflow-x: auto;
}

.demo__source code {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
  color: var(--vp-c-text-1);
}
</style>
