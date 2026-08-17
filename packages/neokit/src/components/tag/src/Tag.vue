<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TagProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './tag.css'

defineOptions({ name: 'NkTag' })

const props = withDefaults(defineProps<TagProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-tag',
  `nk-tag--${resolvedSize.value}`,
  {
    'nk-tag--disabled': props.disabled,
    'nk-tag--loading': props.loading,
  },
])
</script>
