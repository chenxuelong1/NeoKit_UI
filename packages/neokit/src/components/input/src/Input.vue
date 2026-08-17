<template>
  <div :class="wrapperClasses" :style="style">
    <!-- Prefix text -->
    <span v-if="prefixText" class="nk-input__prefix-text">{{ prefixText }}</span>

    <!-- Prefix icon -->
    <span v-if="prefixIcon" class="nk-input__prefix-icon">
      <slot name="prefixIcon">
        <span :class="[`nk-icon-${prefixIcon}`]" />
      </slot>
    </span>

    <!-- Prefix slot -->
    <span v-if="$slots.prefix" class="nk-input__prefix">
      <slot name="prefix" />
    </span>

    <!-- Textarea mode -->
    <textarea
      v-if="textarea"
      ref="inputRef"
      :class="inputClasses"
      :value="modelValue"
      :placeholder="resolvedPlaceholder"
      :maxlength="maxlength"
      :readonly="readonly"
      :disabled="disabled"
      :autofocus="autofocus"
      :name="name"
      :rows="rows || 3"
      :aria-label="resolvedPlaceholder || 'input'"
      :aria-invalid="status === 'error'"
      @input="handleInput"
      @change="handleChange"
      @focus="handleFocus"
      @blur="handleBlur"
      @keydown="handleKeydown"
      @keydown.enter="handleEnter"
    />

    <!-- Input mode -->
    <input
      v-else
      ref="inputRef"
      :class="inputClasses"
      :type="computedType"
      :value="modelValue"
      :placeholder="resolvedPlaceholder"
      :maxlength="maxlength"
      :minlength="minlength"
      :readonly="readonly"
      :disabled="disabled"
      :autofocus="autofocus"
      :autocomplete="autocomplete"
      :name="name"
      :aria-label="resolvedPlaceholder || 'input'"
      :aria-invalid="status === 'error'"
      @input="handleInput"
      @change="handleChange"
      @focus="handleFocus"
      @blur="handleBlur"
      @keydown="handleKeydown"
      @keydown.enter="handleEnter"
    />

    <!-- Clear button -->
    <span
      v-if="clearable && modelValue && !disabled && !readonly"
      class="nk-input__clear"
      role="button"
      aria-label="clear input"
      tabindex="0"
      @click="handleClear"
      @keydown.enter.prevent="handleClear"
      @keydown.space.prevent="handleClear"
    >
      <span class="nk-input__clear-icon">×</span>
    </span>

    <!-- Password toggle -->
    <span
      v-if="showPassword && type === 'password' && !disabled"
      class="nk-input__password-toggle"
      role="button"
      :aria-label="passwordVisible ? 'hide password' : 'show password'"
      tabindex="0"
      @click="togglePassword"
      @keydown.enter.prevent="togglePassword"
      @keydown.space.prevent="togglePassword"
    >
      <span class="nk-input__eye-icon">{{ passwordVisible ? '👁' : '👁‍🗨' }}</span>
    </span>

    <!-- Word limit counter -->
    <span v-if="showWordLimit && maxlength" class="nk-input__word-limit">
      {{ String(modelValue || '').length }}/{{ maxlength }}
    </span>

    <!-- Suffix icon -->
    <span v-if="suffixIcon" class="nk-input__suffix-icon">
      <slot name="suffixIcon">
        <span :class="[`nk-icon-${suffixIcon}`]" />
      </slot>
    </span>

    <!-- Suffix slot -->
    <span v-if="$slots.suffix" class="nk-input__suffix">
      <slot name="suffix" />
    </span>

    <!-- Suffix text -->
    <span v-if="suffixText" class="nk-input__suffix-text">{{ suffixText }}</span>
  </div>

  <!-- Status message -->
  <div v-if="message" :class="['nk-input__message', `nk-input__message--${status || 'info'}`]">
    {{ message }}
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { InputProps } from './types'
import { useSize, useLocale } from '../../../composables/useConfig'
import './input.css'

defineOptions({ name: 'NkInput' })

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  disabled: false,
  loading: false,
  readonly: false,
  autofocus: false,
  clearable: false,
  showPassword: false,
  showWordLimit: false,
  textarea: false,
  autocomplete: 'off',
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  input: [value: string | number, e: Event]
  change: [value: string | number, e: Event]
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
  clear: []
  keydown: [e: KeyboardEvent]
  enter: [e: KeyboardEvent]
}>()

const inputRef = ref<HTMLInputElement | HTMLTextAreaElement | null>(null)
const passwordVisible = ref(false)
const resolvedSize = useSize(() => props.size)
const locale = useLocale()
const resolvedPlaceholder = computed(() => props.placeholder ?? locale.value?.Input?.placeholder)

// --- Computed ---

const computedType = computed(() => {
  if (props.type === 'password' && props.showPassword && passwordVisible.value) {
    return 'text'
  }
  return props.type
})

const wrapperClasses = computed(() => [
  'nk-input',
  `nk-input--${resolvedSize.value}`,
  {
    'nk-input--disabled': props.disabled,
    'nk-input--readonly': props.readonly,
    'nk-input--textarea': props.textarea,
    'nk-input--focused': false, // managed via JS
    [`nk-input--${props.status}`]: !!props.status,
  },
])

const inputClasses = computed(() => [
  'nk-input__inner',
  {
    'nk-input__inner--has-prefix': !!(props.prefixIcon || props.prefixText),
    'nk-input__inner--has-suffix': !!(props.suffixIcon || props.suffixText ||
      props.clearable || (props.showPassword && props.type === 'password')),
    'nk-input__inner--textarea': props.textarea,
  },
])

// --- Methods ---

function handleInput(e: Event) {
  const target = e.target as HTMLInputElement
  const value = target.value
  emit('update:modelValue', value)
  emit('input', value, e)
}

function handleChange(e: Event) {
  const target = e.target as HTMLInputElement
  emit('change', target.value, e)
}

function handleFocus(e: FocusEvent) {
  emit('focus', e)
}

function handleBlur(e: FocusEvent) {
  emit('blur', e)
}

function handleClear() {
  emit('update:modelValue', '')
  emit('clear')
  emit('input', '', new Event('input'))
  inputRef.value?.focus()
}

function togglePassword() {
  passwordVisible.value = !passwordVisible.value
}

function handleKeydown(e: KeyboardEvent) {
  emit('keydown', e)
}

function handleEnter(e: KeyboardEvent) {
  emit('enter', e)
}

function focus() {
  inputRef.value?.focus()
}

function blur() {
  inputRef.value?.blur()
}

function select() {
  if (inputRef.value instanceof HTMLInputElement) {
    inputRef.value.select()
  }
}

defineExpose({ focus, blur, select, inputRef })
</script>
