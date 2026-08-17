<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PopoverProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './popover.css'

defineOptions({ name: 'NkPopover' })

const props = withDefaults(defineProps<PopoverProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-popover',
  `nk-popover--${resolvedSize.value}`,
  {
    'nk-popover--disabled': props.disabled,
    'nk-popover--loading': props.loading,
  },
])
</script>
