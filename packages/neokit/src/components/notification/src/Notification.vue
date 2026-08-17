<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { NotificationProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './notification.css'

defineOptions({ name: 'NkNotification' })

const props = withDefaults(defineProps<NotificationProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-notification',
  `nk-notification--${resolvedSize.value}`,
  {
    'nk-notification--disabled': props.disabled,
    'nk-notification--loading': props.loading,
  },
])
</script>
