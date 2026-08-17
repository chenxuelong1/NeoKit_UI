<template>
  <component
    :is="rootElement"
    :class="buttonClasses"
    :type="rootType"
    :href="href"
    :target="href ? target : undefined"
    :rel="href && target === '_blank' ? 'noopener noreferrer' : undefined"
    :disabled="disabled || loading"
    :style="style"
    :role="href ? 'button' : undefined"
    :aria-disabled="disabled || loading"
    :aria-label="ariaLabel"
    :aria-busy="loading"
    :tabindex="disabled || loading ? -1 : 0"
    @click="handleClick"
    @keydown.space.prevent="handleKeyPress"
    @keydown.enter="handleKeyPress"
    @pointerdown="createRipple"
  >
    <!-- Loading spinner -->
    <span v-if="loading" class="nk-button__loading">
      <span class="nk-button__spinner" />
      <span v-if="!$slots.default" class="nk-button__loading-text">{{ resolvedLoadingText }}</span>
    </span>

    <!-- Left icon -->
    <span v-if="showLeftIcon" class="nk-button__icon">
      <slot name="icon">
        <span :class="[`nk-icon-${icon}`]" />
      </slot>
    </span>

    <!-- Button text -->
    <span v-if="$slots.default" class="nk-button__text">
      <slot />
    </span>

    <!-- Right icon -->
    <span v-if="showRightIcon" class="nk-button__icon">
      <slot name="icon">
        <span :class="[`nk-icon-${icon}`]" />
      </slot>
    </span>

    <!-- Ripple effects -->
    <span
      v-for="ripple in ripples"
      :key="ripple.id"
      class="nk-button__ripple"
      :style="{
        left: ripple.x + 'px',
        top: ripple.y + 'px',
        width: ripple.size + 'px',
        height: ripple.size + 'px',
      }"
    />
  </component>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { useRipple } from '../../../composables/useRipple'
import { useSize, useLocale } from '../../../composables/useConfig'
import './button.css'

defineOptions({ name: 'NkButton' })

const slots = useSlots()
const { ripples, createRipple } = useRipple()

const props = withDefaults(
  defineProps<{
    type?: 'primary' | 'secondary' | 'text' | 'link' | 'dashed'
    htmlType?: 'button' | 'submit' | 'reset'
    icon?: string
    iconPosition?: 'left' | 'right'
    size?: 'mini' | 'small' | 'medium' | 'large'
    round?: boolean
    circle?: boolean
    block?: boolean
    ghost?: boolean
    danger?: boolean
    disabled?: boolean
    loading?: boolean
    href?: string
    target?: '_blank' | '_self' | '_parent' | '_top'
    style?: string | Record<string, string>
  }>(),
  {
    type: 'secondary',
    htmlType: 'button',
    iconPosition: 'left',
    disabled: false,
    loading: false,
    round: false,
    circle: false,
    block: false,
    ghost: false,
    danger: false,
  },
)

const emit = defineEmits<{
  click: [e: MouseEvent | KeyboardEvent]
}>()

const resolvedSize = useSize(() => props.size)
const locale = useLocale()
const resolvedLoadingText = computed(
  () => locale.value?.Button?.loading ?? '加载中...',
)

// --- Computed ---

/** Render as <a> when href is set, otherwise <button> */
const rootElement = computed(() => (props.href ? 'a' : 'button'))

/** Only pass type attr to native <button> */
const rootType = computed(() => (props.href ? undefined : props.htmlType))

/** aria-label: generate from icon name if icon-only button has no visible text */
const ariaLabel = computed(() => {
  if (props.circle || (!slots.default && props.icon)) {
    return props.icon || 'button'
  }
  return undefined
})

/** Show left icon: icon exists, positioned left, not loading */
const showLeftIcon = computed(
  () => props.icon && props.iconPosition === 'left' && !props.loading,
)

/** Show right icon: icon exists, positioned right, not loading */
const showRightIcon = computed(
  () => props.icon && props.iconPosition === 'right' && !props.loading,
)

const buttonClasses = computed(() => [
  'nk-button',
  `nk-button--${props.type}`,
  `nk-button--${resolvedSize.value}`,
  {
    'nk-button--round': props.round,
    'nk-button--circle': props.circle,
    'nk-button--block': props.block,
    'nk-button--ghost': props.ghost,
    'nk-button--danger': props.danger,
    'nk-button--loading': props.loading,
    'nk-button--disabled': props.disabled,
    'nk-button--icon-only': props.circle || (!slots.default && props.icon),
    'nk-button--link': !!props.href,
  },
])

// --- Event handlers ---

function handleClick(e: MouseEvent) {
  if (props.disabled || props.loading) {
    e.preventDefault()
    return
  }
  emit('click', e)
}

function handleKeyPress(e: KeyboardEvent) {
  if (props.disabled || props.loading) return
  // Space/Enter on button triggers click
  if (props.htmlType === 'button') {
    emit('click', e)
  }
}
</script>
