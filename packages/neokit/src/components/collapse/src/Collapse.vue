<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CollapseProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './collapse.css'

defineOptions({ name: 'NkCollapse' })

const props = withDefaults(defineProps<CollapseProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-collapse',
  `nk-collapse--${resolvedSize.value}`,
  {
    'nk-collapse--disabled': props.disabled,
    'nk-collapse--loading': props.loading,
  },
])
</script>
