<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DropdownProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './dropdown.css'

defineOptions({ name: 'NkDropdown' })

const props = withDefaults(defineProps<DropdownProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-dropdown',
  `nk-dropdown--${resolvedSize.value}`,
  {
    'nk-dropdown--disabled': props.disabled,
    'nk-dropdown--loading': props.loading,
  },
])
</script>
