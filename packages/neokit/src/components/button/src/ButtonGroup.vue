<template>
  <div :class="groupClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonGroupProps } from './types'
import { useSize } from '../../../composables/useConfig'

defineOptions({ name: 'NkButtonGroup' })

const props = withDefaults(defineProps<ButtonGroupProps>(), {
  vertical: false,
})

const resolvedSize = useSize(() => props.size)

const groupClasses = computed(() => [
  'nk-button-group',
  `nk-button-group--${resolvedSize.value}`,
  {
    'nk-button-group--vertical': props.vertical,
  },
])
</script>
