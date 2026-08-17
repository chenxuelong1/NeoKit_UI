<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { StepsProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './steps.css'

defineOptions({ name: 'NkSteps' })

const props = withDefaults(defineProps<StepsProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-steps',
  `nk-steps--${resolvedSize.value}`,
  {
    'nk-steps--disabled': props.disabled,
    'nk-steps--loading': props.loading,
  },
])
</script>
