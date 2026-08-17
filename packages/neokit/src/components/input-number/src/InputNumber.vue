<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { InputNumberProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './input-number.css'

defineOptions({ name: 'NkInputNumber' })

const props = withDefaults(defineProps<InputNumberProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-input-number',
  `nk-input-number--${resolvedSize.value}`,
  {
    'nk-input-number--disabled': props.disabled,
    'nk-input-number--loading': props.loading,
  },
])
</script>
