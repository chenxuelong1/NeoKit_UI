<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AvatarProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './avatar.css'

defineOptions({ name: 'NkAvatar' })

const props = withDefaults(defineProps<AvatarProps>(), {
  disabled: false,
  loading: false,
})

const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-avatar',
  `nk-avatar--${resolvedSize.value}`,
  {
    'nk-avatar--disabled': props.disabled,
    'nk-avatar--loading': props.loading,
  },
])
</script>
