<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { LinkProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './link.css'

defineOptions({ name: 'NkLink' })

const props = withDefaults(defineProps<LinkProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-link',
  `nk-link--${resolvedSize.value}`,
  {
    'nk-link--disabled': props.disabled,
    'nk-link--loading': props.loading,
  },
])
</script>
