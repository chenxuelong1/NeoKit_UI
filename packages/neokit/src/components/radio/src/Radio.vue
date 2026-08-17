<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RadioProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './radio.css'

defineOptions({ name: 'NkRadio' })

const props = withDefaults(defineProps<RadioProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-radio',
  `nk-radio--${resolvedSize.value}`,
  {
    'nk-radio--disabled': props.disabled,
    'nk-radio--loading': props.loading,
  },
])
</script>
