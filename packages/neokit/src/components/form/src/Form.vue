<template>
  <form :class="classes" @submit.prevent="handleSubmit" @reset="handleReset">
    <slot />
  </form>
</template>

<script setup lang="ts">
import { computed, provide, reactive } from 'vue'
import type { FormProps, FormRule } from './types'
import { useSize, useLocale } from '../../../composables/useConfig'
import './form.css'

defineOptions({ name: 'NkForm' })

const props = withDefaults(defineProps<FormProps>(), {
  layout: 'vertical',
  labelAlign: 'right',
  showMessage: true,
  disabled: false,
})

const emit = defineEmits<{
  submit: [model: Record<string, any>]
  reset: []
  'validate-fail': [errors: Record<string, string[]>]
}>()

// Track registered fields
const fields = reactive<Set<string>>(new Set())
const errorMap = reactive<Record<string, string>>({})

const resolvedSize = useSize(() => props.size)
const locale = useLocale()

// Resolve a Form locale message and interpolate `{key}` placeholders.
function formMessage(key: string, vars?: Record<string, any>, fallback = ''): string {
  const template = locale.value?.Form?.[key]
  if (!template) return fallback
  return Object.entries(vars || {}).reduce(
    (s, [k, v]) => s.replaceAll(`{${k}}`, String(v)),
    template,
  )
}

// --- Computed ---
const classes = computed(() => [
  'nk-form',
  `nk-form--${props.layout}`,
  `nk-form--${resolvedSize.value}`,
  {
    'nk-form--disabled': props.disabled,
  },
])

// --- Validation ---
async function validateSingleRule(value: any, rule: FormRule): Promise<string | null> {
  const val = value === undefined || value === null ? '' : String(value)

  if (rule.required && !val) {
    return rule.message || formMessage('required', undefined, '此项为必填')
  }
  if (val && rule.min !== undefined && val.length < rule.min) {
    return rule.message || formMessage('min', { min: rule.min }, `最少 ${rule.min} 个字符`)
  }
  if (val && rule.max !== undefined && val.length > rule.max) {
    return rule.message || formMessage('max', { max: rule.max }, `最多 ${rule.max} 个字符`)
  }
  if (val && rule.pattern && !rule.pattern.test(val)) {
    return rule.message || formMessage('pattern', undefined, '格式不正确')
  }
  if (rule.validator) {
    const result = rule.validator(value)
    if (result instanceof Promise) {
      const res = await result
      if (typeof res === 'string') return res
      if (res === false) return rule.message || formMessage('invalid', undefined, '验证失败')
    } else {
      if (typeof result === 'string') return result
      if (result === false) return rule.message || formMessage('invalid', undefined, '验证失败')
    }
  }
  return null
}

async function validateField(prop: string): Promise<boolean> {
  const rules = props.rules?.[prop]
  if (!rules || !rules.length) {
    delete errorMap[prop]
    return true
  }
  const value = props.model?.[prop]
  for (const rule of rules) {
    const err = await validateSingleRule(value, rule)
    if (err) {
      errorMap[prop] = err
      return false
    }
  }
  delete errorMap[prop]
  return true
}

function getFieldError(prop: string): string {
  return errorMap[prop] || ''
}

// --- Context ---
const formContext = {
  model: props.model,
  rules: props.rules,
  layout: props.layout,
  labelWidth: props.labelWidth,
  labelAlign: props.labelAlign,
  showMessage: props.showMessage,
  disabled: props.disabled,
  size: resolvedSize.value,
  errorMap,
  validateField,
  getFieldError,
  registerField: (prop: string) => {
    fields.add(prop)
  },
  unregisterField: (prop: string) => {
    fields.delete(prop)
    delete errorMap[prop]
  },
}

provide('neokitForm', formContext)

// --- Public methods ---
async function validate(): Promise<boolean> {
  // Use registered fields, or fall back to rules/model keys
  const fieldList = fields.size > 0
    ? Array.from(fields)
    : Object.keys(props.rules || props.model || {})

  const validations = fieldList.map((f) => validateField(f))
  const results = await Promise.all(validations)
  const allValid = results.every(Boolean)

  if (!allValid) {
    const errors: Record<string, string[]> = {}
    for (const [key, msg] of Object.entries(errorMap)) {
      errors[key] = [msg]
    }
    emit('validate-fail', errors)
  }

  return allValid
}

function resetFields() {
  Object.keys(errorMap).forEach((k) => delete errorMap[k])
  handleReset()
}

function clearValidate(fields_?: string[]) {
  if (fields_ && fields_.length) {
    fields_.forEach((f) => delete errorMap[f])
  } else {
    Object.keys(errorMap).forEach((k) => delete errorMap[k])
  }
}

function handleSubmit() {
  emit('submit', props.model || {})
}

function handleReset() {
  emit('reset')
}

defineExpose({
  validate,
  resetFields,
  clearValidate,
})
</script>
