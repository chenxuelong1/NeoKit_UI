<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DrawerProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './drawer.css'

defineOptions({ name: 'NkDrawer' })

const props = withDefaults(defineProps<DrawerProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-drawer',
  `nk-drawer--${resolvedSize.value}`,
  {
    'nk-drawer--disabled': props.disabled,
    'nk-drawer--loading': props.loading,
  },
])
</script>
