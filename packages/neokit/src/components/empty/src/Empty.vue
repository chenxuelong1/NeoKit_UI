<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EmptyProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './empty.css'

defineOptions({ name: 'NkEmpty' })

const props = withDefaults(defineProps<EmptyProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-empty',
  `nk-empty--${resolvedSize.value}`,
  {
    'nk-empty--disabled': props.disabled,
    'nk-empty--loading': props.loading,
  },
])
</script>
