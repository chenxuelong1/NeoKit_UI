<template>
  <div
    :class="wrapperClasses"
    :style="style"
    @click="toggleOpen"
    @keydown="handleKeydown"
  >
    <!-- Trigger -->
    <div
      ref="triggerRef"
      :class="['nk-select__trigger', { 'nk-select__trigger--open': isOpen }]"
      :tabindex="disabled ? -1 : 0"
      role="combobox"
      :aria-expanded="isOpen"
      :aria-disabled="disabled"
      :aria-label="placeholder || 'select'"
      @focus="isFocused = true"
      @blur="isFocused = false"
    >
      <!-- Selected value display -->
      <span v-if="showPlaceholder && !isOpen" class="nk-select__placeholder">
        {{ resolvedPlaceholder }}
      </span>
      <span v-else class="nk-select__value">
        <template v-if="multiple && selectedOptions.length">
          <span
            v-for="opt in visibleTags"
            :key="getValue(opt)"
            class="nk-select__tag"
          >
            {{ getLabel(opt) }}
            <span class="nk-select__tag-close" @click.stop="removeTag(getValue(opt))">×</span>
          </span>
          <span v-if="hiddenTagCount > 0" class="nk-select__tag-more">
            +{{ hiddenTagCount }}
          </span>
        </template>
        <template v-else>
          {{ displayText }}
        </template>
      </span>

      <!-- Filter input -->
      <input
        v-if="filterable && isOpen"
        ref="filterInput"
        v-model="filterQuery"
        class="nk-select__filter-input"
        :placeholder="resolvedSearchPlaceholder"
        @click.stop
        @keydown.stop="handleFilterKeydown"
      />

      <!-- Clear button -->
      <span
        v-if="showClear"
        class="nk-select__clear"
        role="button"
        aria-label="clear"
        @click.stop="clearValue"
      >
        ×
      </span>

      <!-- Arrow -->
      <span class="nk-select__arrow" :class="{ 'nk-select__arrow--open': isOpen }">
        ▼
      </span>
    </div>

    <!-- Dropdown -->
    <Teleport to="body">
      <Transition name="nk-select-dropdown">
        <div
          v-if="isOpen"
          ref="dropdownRef"
          :class="dropdownClasses"
          :style="dropdownStyle"
        >
          <!-- Loading -->
          <div v-if="isLoading" class="nk-select__loading">
            <span class="nk-button__spinner" />
          </div>

          <!-- Options -->
          <div
            v-else-if="filteredOptions.length"
            class="nk-select__options"
          >
            <div
              v-for="(opt, idx) in filteredOptions"
              :key="getValue(opt)"
              :class="optionClasses(opt, idx)"
              @click.stop="selectOption(opt)"
              @mouseenter="hoverIndex = idx"
            >
              <slot name="option" :option="opt" :index="idx" :selected="isSelected(opt)">
                {{ getLabel(opt) }}
              </slot>
            </div>
          </div>

          <!-- Empty -->
          <div v-else class="nk-select__empty">
            {{ resolvedNoDataText }}
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import type { SelectProps, SelectOption } from './types'
import { useSize, useLocale } from '../../../composables/useConfig'
import './select.css'

defineOptions({ name: 'NkSelect' })

const props = withDefaults(defineProps<SelectProps>(), {
  options: () => [],
  multiple: false,
  filterable: false,
  clearable: false,
  loading: false,
  disabled: false,
  placement: 'bottom',
  maxTagCount: 5,
  valueKey: 'value',
  labelKey: 'label',
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | (string | number)[] | undefined]
  change: [value: string | number | (string | number)[] | undefined]
  search: [query: string]
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
}>()

// --- State ---
const triggerRef = ref<HTMLElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)
const filterInput = ref<HTMLInputElement | null>(null)
const isOpen = ref(false)
const isFocused = ref(false)
const filterQuery = ref('')
const hoverIndex = ref(-1)

const resolvedSize = useSize(() => props.size)
const locale = useLocale()
const resolvedPlaceholder = computed(
  () => props.placeholder ?? locale.value?.Select?.placeholder ?? '请选择',
)
const resolvedNoDataText = computed(
  () => props.noDataText ?? locale.value?.Select?.noData ?? '暂无数据',
)
const resolvedSearchPlaceholder = computed(
  () => props.searchPlaceholder ?? locale.value?.Select?.searchPlaceholder ?? '搜索...',
)

// Remote (async) options
const remoteOptions = ref<SelectOption[]>([])
const remoteLoading = ref(false)

// --- Helpers: configurable value/label keys ---
const valueKey = computed(() => props.valueKey || 'value')
const labelKey = computed(() => props.labelKey || 'label')

function getValue(opt: SelectOption): string | number {
  return opt[valueKey.value] as string | number
}

function getLabel(opt: SelectOption): string {
  return String(opt[labelKey.value] ?? opt[valueKey.value] ?? '')
}

// --- Computed ---
const safeOptions = computed(() => props.options || [])

// When `remote` is enabled, options come from `remoteMethod` instead of the prop.
const resolvedOptions = computed<SelectOption[]>(() =>
  props.remote ? remoteOptions.value : safeOptions.value,
)

const isLoading = computed(() => props.loading || remoteLoading.value)

const wrapperClasses = computed(() => [
  'nk-select',
  `nk-select--${resolvedSize.value}`,
  { 'nk-select--disabled': props.disabled, 'nk-select--open': isOpen },
])

const dropdownClasses = computed(() => [
  'nk-select__dropdown',
  { 'nk-select__dropdown--top': props.placement === 'top' },
])

const dropdownStyle = ref<Record<string, string>>({})

function updatePosition() {
  if (!triggerRef.value || !isOpen.value) return
  const rect = triggerRef.value.getBoundingClientRect()
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  // Clamp horizontally so the dropdown stays within the viewport.
  const left = Math.max(4, Math.min(rect.left, viewportWidth - rect.width - 4))
  dropdownStyle.value = {
    left: `${left}px`,
    width: `${rect.width}px`,
    ...(props.placement === 'top'
      ? { bottom: `${viewportHeight - rect.top}px` }
      : { top: `${rect.bottom + 4}px` }),
  }
}

const selectedOptions = computed<SelectOption[]>(() => {
  if (props.multiple) {
    const values = (props.modelValue || []) as (string | number)[]
    return resolvedOptions.value.filter((o) => values.includes(getValue(o)))
  }
  const opt = resolvedOptions.value.find((o) => getValue(o) === props.modelValue)
  return opt ? [opt] : []
})

const displayText = computed(() => {
  const selected = selectedOptions.value[0]
  return selected ? getLabel(selected) : ''
})

const showPlaceholder = computed(() => {
  if (props.multiple) return !selectedOptions.value.length
  return props.modelValue === undefined || props.modelValue === null || props.modelValue === ''
})

const showClear = computed(() => {
  if (!props.clearable || props.disabled) return false
  if (props.multiple) return selectedOptions.value.length > 0
  return props.modelValue !== undefined && props.modelValue !== null && props.modelValue !== ''
})

const visibleTags = computed(() =>
  selectedOptions.value.slice(0, props.maxTagCount),
)
const hiddenTagCount = computed(() =>
  Math.max(0, selectedOptions.value.length - (props.maxTagCount || 5)),
)

const filteredOptions = computed(() => {
  if (!props.filterable || !filterQuery.value) return resolvedOptions.value
  const q = filterQuery.value.toLowerCase()
  return resolvedOptions.value.filter((o) => getLabel(o).toLowerCase().includes(q))
})

// --- Methods ---
function toggleOpen() {
  if (props.disabled) return
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    const selected = selectedOptions.value[0]
    hoverIndex.value = selected
      ? filteredOptions.value.findIndex((o) => getValue(o) === getValue(selected))
      : -1
    updatePosition()
    nextTick(() => {
      updatePosition()
      filterInput.value?.focus()
      scrollToSelected()
    })
  } else {
    filterQuery.value = ''
  }
}

function close() {
  isOpen.value = false
  filterQuery.value = ''
}

function isSelected(opt: SelectOption): boolean {
  if (props.multiple) {
    return ((props.modelValue || []) as (string | number)[]).includes(getValue(opt))
  }
  return props.modelValue === getValue(opt)
}

function optionClasses(opt: SelectOption, idx: number) {
  return [
    'nk-select__option',
    {
      'nk-select__option--selected': isSelected(opt),
      'nk-select__option--disabled': opt.disabled,
      'nk-select__option--hover': idx === hoverIndex.value,
    },
  ]
}

function selectOption(opt: SelectOption) {
  if (opt.disabled) return
  if (props.multiple) {
    const values = [...((props.modelValue || []) as (string | number)[])]
    const idx = values.indexOf(getValue(opt))
    if (idx > -1) values.splice(idx, 1)
    else values.push(getValue(opt))
    emit('update:modelValue', values)
    emit('change', values)
  } else {
    emit('update:modelValue', getValue(opt))
    emit('change', getValue(opt))
    close()
  }
}

function removeTag(value: string | number) {
  const values = ((props.modelValue || []) as (string | number)[]).filter((v) => v !== value)
  emit('update:modelValue', values)
  emit('change', values)
}

function clearValue() {
  if (props.disabled) return
  const value = props.multiple ? [] : undefined
  emit('update:modelValue', value)
  emit('change', value)
}

function handleKeydown(e: KeyboardEvent) {
  if (!isOpen.value) {
    if (['Enter', 'ArrowDown', 'ArrowUp', ' '].includes(e.key)) {
      e.preventDefault()
      toggleOpen()
    }
    return
  }
  switch (e.key) {
    case 'Escape':
      e.preventDefault()
      close()
      break
    case 'ArrowDown':
      e.preventDefault()
      moveHover(1)
      break
    case 'ArrowUp':
      e.preventDefault()
      moveHover(-1)
      break
    case 'Enter':
      e.preventDefault()
      if (hoverIndex.value >= 0 && hoverIndex.value < filteredOptions.value.length) {
        selectOption(filteredOptions.value[hoverIndex.value])
      }
      break
  }
}

// Move the hover highlight, skipping disabled options.
function moveHover(direction: 1 | -1) {
  const opts = filteredOptions.value
  if (!opts.length) {
    hoverIndex.value = -1
    return
  }
  let next = hoverIndex.value
  let found = false
  for (let i = 0; i < opts.length; i++) {
    next += direction
    if (next >= opts.length) next = 0
    if (next < 0) next = opts.length - 1
    if (!opts[next].disabled) {
      found = true
      break
    }
  }
  hoverIndex.value = found ? next : -1
  scrollToHover()
}

function handleFilterKeydown(e: KeyboardEvent) {
  if (['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(e.key)) {
    e.preventDefault()
    e.stopPropagation()
    handleKeydown(e)
  }
}

function scrollToHover() {
  nextTick(() => {
    const el = dropdownRef.value?.querySelector('.nk-select__option--hover')
    el?.scrollIntoView({ block: 'nearest' })
  })
}

function scrollToSelected() {
  nextTick(() => {
    const el = dropdownRef.value?.querySelector('.nk-select__option--selected')
    el?.scrollIntoView({ block: 'nearest' })
  })
}

// Click outside to close
function handleClickOutside(e: MouseEvent) {
  const target = e.target as HTMLElement
  if (!triggerRef.value?.contains(target) && !dropdownRef.value?.contains(target)) {
    close()
  }
}

// Emit `search` and drive `remote` async option loading.
watch(filterQuery, (q) => {
  emit('search', q)
  if (props.remote && props.remoteMethod) {
    remoteLoading.value = true
    Promise.resolve(props.remoteMethod(q))
      .then((opts) => {
        remoteOptions.value = opts || []
      })
      .finally(() => {
        remoteLoading.value = false
      })
  }
})

function handleScrollResize() {
  if (isOpen.value) updatePosition()
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside, true)
  window.addEventListener('scroll', handleScrollResize, true)
  window.addEventListener('resize', handleScrollResize)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside, true)
  window.removeEventListener('scroll', handleScrollResize, true)
  window.removeEventListener('resize', handleScrollResize)
})
</script>
