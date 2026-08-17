<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { IconProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './icon.css'

defineOptions({ name: 'NkIcon' })

const props = withDefaults(defineProps<IconProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-icon',
  `nk-icon--${resolvedSize.value}`,
  {
    'nk-icon--disabled': props.disabled,
    'nk-icon--loading': props.loading,
  },
])
</script>
