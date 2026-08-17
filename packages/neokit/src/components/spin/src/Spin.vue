<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SpinProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './spin.css'

defineOptions({ name: 'NkSpin' })

const props = withDefaults(defineProps<SpinProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-spin',
  `nk-spin--${resolvedSize.value}`,
  {
    'nk-spin--disabled': props.disabled,
    'nk-spin--loading': props.loading,
  },
])
</script>
