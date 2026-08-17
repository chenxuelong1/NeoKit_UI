<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PaginationProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './pagination.css'

defineOptions({ name: 'NkPagination' })

const props = withDefaults(defineProps<PaginationProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-pagination',
  `nk-pagination--${resolvedSize.value}`,
  {
    'nk-pagination--disabled': props.disabled,
    'nk-pagination--loading': props.loading,
  },
])
</script>
