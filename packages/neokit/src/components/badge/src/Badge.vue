<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { BadgeProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './badge.css'

defineOptions({ name: 'NkBadge' })

const props = withDefaults(defineProps<BadgeProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-badge',
  `nk-badge--${resolvedSize.value}`,
  {
    'nk-badge--disabled': props.disabled,
    'nk-badge--loading': props.loading,
  },
])
</script>
