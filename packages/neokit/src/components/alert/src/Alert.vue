<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AlertProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './alert.css'

defineOptions({ name: 'NkAlert' })

const props = withDefaults(defineProps<AlertProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-alert',
  `nk-alert--${resolvedSize.value}`,
  {
    'nk-alert--disabled': props.disabled,
    'nk-alert--loading': props.loading,
  },
])
</script>
