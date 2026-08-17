<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CheckboxProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './checkbox.css'

defineOptions({ name: 'NkCheckbox' })

const props = withDefaults(defineProps<CheckboxProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-checkbox',
  `nk-checkbox--${resolvedSize.value}`,
  {
    'nk-checkbox--disabled': props.disabled,
    'nk-checkbox--loading': props.loading,
  },
])
</script>
