<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SpaceProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './space.css'

defineOptions({ name: 'NkSpace' })

const props = withDefaults(defineProps<SpaceProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-space',
  `nk-space--${resolvedSize.value}`,
  {
    'nk-space--disabled': props.disabled,
    'nk-space--loading': props.loading,
  },
])
</script>
