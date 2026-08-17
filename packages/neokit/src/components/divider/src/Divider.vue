<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DividerProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './divider.css'

defineOptions({ name: 'NkDivider' })

const props = withDefaults(defineProps<DividerProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-divider',
  `nk-divider--${resolvedSize.value}`,
  {
    'nk-divider--disabled': props.disabled,
    'nk-divider--loading': props.loading,
  },
])
</script>
