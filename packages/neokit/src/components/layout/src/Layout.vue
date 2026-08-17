<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { LayoutProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './layout.css'

defineOptions({ name: 'NkLayout' })

const props = withDefaults(defineProps<LayoutProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-layout',
  `nk-layout--${resolvedSize.value}`,
  {
    'nk-layout--disabled': props.disabled,
    'nk-layout--loading': props.loading,
  },
])
</script>
