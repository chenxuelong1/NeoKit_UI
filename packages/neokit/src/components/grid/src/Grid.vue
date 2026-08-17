<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { GridProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './grid.css'

defineOptions({ name: 'NkGrid' })

const props = withDefaults(defineProps<GridProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-grid',
  `nk-grid--${resolvedSize.value}`,
  {
    'nk-grid--disabled': props.disabled,
    'nk-grid--loading': props.loading,
  },
])
</script>
