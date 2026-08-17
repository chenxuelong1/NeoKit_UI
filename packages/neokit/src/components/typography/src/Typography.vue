<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TypographyProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './typography.css'

defineOptions({ name: 'NkTypography' })

const props = withDefaults(defineProps<TypographyProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-typography',
  `nk-typography--${resolvedSize.value}`,
  {
    'nk-typography--disabled': props.disabled,
    'nk-typography--loading': props.loading,
  },
])
</script>
