<template>
  <div :class="classes">
    <!-- Label -->
    <label
      v-if="label || $slots.label"
      :class="['nk-form-item__label', labelAlignClass]"
      :style="labelStyle"
      :for="prop"
    >
      <span v-if="isRequired" class="nk-form-item__required">*</span>
      <slot name="label">{{ label }}</slot>
    </label>

    <!-- Control wrapper -->
    <div class="nk-form-item__control">
      <div :class="controlClasses">
        <slot />
      </div>

      <!-- Error message -->
      <div v-if="showError && errorMessage" class="nk-form-item__error">
        {{ errorMessage }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted } from 'vue'
import type { FormItemProps } from './types'
import { useSize } from '../../../composables/useConfig'
import './form-item.css'

defineOptions({ name: 'NkFormItem' })

const props = defineProps<FormItemProps>()

const form = inject<any>('neokitForm', null)

const resolvedSize = useSize(() => props.size)

// --- Computed ---
const labelWidth = computed(() => form?.labelWidth ?? undefined)
const labelAlign = computed(() => form?.labelAlign ?? 'right')
const showMessage = computed(() => form?.showMessage ?? true)
const layout = computed(() => form?.layout ?? 'vertical')

const labelAlignClass = computed(() => {
  if (layout.value === 'horizontal') return `nk-form-item__label--${labelAlign.value}`
  return ''
})

const labelStyle = computed(() => {
  if (labelWidth.value) {
    const w = typeof labelWidth.value === 'number' ? `${labelWidth.value}px` : labelWidth.value
    return { width: w, flex: '0 0 ' + w }
  }
  return {}
})

const isRequired = computed(() => {
  if (props.required) return true
  if (!form?.rules || !props.prop) return false
  const rules = form.rules[props.prop]
  return rules?.some((r: any) => r.required) ?? false
})

const errorMessage = computed(() => {
  if (!form || !props.prop) return ''
  return form.getFieldError(props.prop)
})

const showError = computed(() => showMessage.value && !!errorMessage.value)

const controlClasses = computed(() => [
  'nk-form-item__content',
  {
    'nk-form-item__content--error': showError.value,
  },
])

const classes = computed(() => [
  'nk-form-item',
  `nk-form-item--${form?.layout || 'vertical'}`,
  `nk-form-item--${props.size || form?.size || resolvedSize.value}`,
  {
    'nk-form-item--disabled': form?.disabled || false,
    'nk-form-item--error': showError.value,
  },
])

// --- Lifecycle ---
onMounted(() => {
  if (props.prop && form) {
    form.registerField(props.prop)
  }
})

onUnmounted(() => {
  if (props.prop && form) {
    form.unregisterField(props.prop)
  }
})
</script>
