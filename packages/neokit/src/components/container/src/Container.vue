<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ContainerProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './container.css'

defineOptions({ name: 'NkContainer' })

const props = withDefaults(defineProps<ContainerProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-container',
  `nk-container--${resolvedSize.value}`,
  {
    'nk-container--disabled': props.disabled,
    'nk-container--loading': props.loading,
  },
])
</script>
