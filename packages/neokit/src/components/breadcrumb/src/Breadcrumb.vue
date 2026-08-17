<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { BreadcrumbProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './breadcrumb.css'

defineOptions({ name: 'NkBreadcrumb' })

const props = withDefaults(defineProps<BreadcrumbProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-breadcrumb',
  `nk-breadcrumb--${resolvedSize.value}`,
  {
    'nk-breadcrumb--disabled': props.disabled,
    'nk-breadcrumb--loading': props.loading,
  },
])
</script>
