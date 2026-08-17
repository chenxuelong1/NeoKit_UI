<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SwitchProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './switch.css'

defineOptions({ name: 'NkSwitch' })

const props = withDefaults(defineProps<SwitchProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-switch',
  `nk-switch--${resolvedSize.value}`,
  {
    'nk-switch--disabled': props.disabled,
    'nk-switch--loading': props.loading,
  },
])
</script>
