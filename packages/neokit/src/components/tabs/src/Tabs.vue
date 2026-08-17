<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TabsProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './tabs.css'

defineOptions({ name: 'NkTabs' })

const props = withDefaults(defineProps<TabsProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-tabs',
  `nk-tabs--${resolvedSize.value}`,
  {
    'nk-tabs--disabled': props.disabled,
    'nk-tabs--loading': props.loading,
  },
])
</script>
