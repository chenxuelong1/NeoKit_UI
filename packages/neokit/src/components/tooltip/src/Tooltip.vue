<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TooltipProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './tooltip.css'

defineOptions({ name: 'NkTooltip' })

const props = withDefaults(defineProps<TooltipProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-tooltip',
  `nk-tooltip--${resolvedSize.value}`,
  {
    'nk-tooltip--disabled': props.disabled,
    'nk-tooltip--loading': props.loading,
  },
])
</script>
