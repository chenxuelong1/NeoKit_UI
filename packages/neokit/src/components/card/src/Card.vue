<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CardProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './card.css'

defineOptions({ name: 'NkCard' })

const props = withDefaults(defineProps<CardProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-card',
  `nk-card--${resolvedSize.value}`,
  {
    'nk-card--disabled': props.disabled,
    'nk-card--loading': props.loading,
  },
])
</script>
