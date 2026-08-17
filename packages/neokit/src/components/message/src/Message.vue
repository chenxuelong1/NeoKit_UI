<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MessageProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './message.css'

defineOptions({ name: 'NkMessage' })

const props = withDefaults(defineProps<MessageProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-message',
  `nk-message--${resolvedSize.value}`,
  {
    'nk-message--disabled': props.disabled,
    'nk-message--loading': props.loading,
  },
])
</script>
