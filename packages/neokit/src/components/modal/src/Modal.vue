<template>
  <Teleport to="body">
    <Transition name="nk-modal-fade">
      <div v-if="visible" :class="wrapperClasses" :style="wrapperStyle" @click.self="handleMaskClick">
        <Transition name="nk-modal-zoom">
          <div
            v-if="visible"
            ref="modalRef"
            :class="modalClasses"
            :style="{ width: computedWidth }"
            role="dialog"
            aria-modal="true"
            :aria-label="title || 'dialog'"
            @keydown="handleKeydown"
          >
            <!-- Header -->
            <div v-if="title || closable" class="nk-modal__header">
              <span class="nk-modal__title">{{ title }}</span>
              <button
                v-if="closable"
                class="nk-modal__close"
                aria-label="close"
                @click="handleCancel"
              >×</button>
            </div>

            <!-- Body -->
            <div class="nk-modal__body">
              <slot />
            </div>

            <!-- Footer -->
            <div v-if="showFooter" class="nk-modal__footer">
              <slot name="footer">
                <button class="nk-modal__btn nk-modal__btn--cancel" @click="handleCancel">
                  {{ resolvedCancelText }}
                </button>
                <button
                  class="nk-modal__btn nk-modal__btn--ok"
                  :disabled="confirmLoading"
                  @click="handleOk"
                >
                  <span v-if="confirmLoading" class="nk-button__spinner" />
                  {{ resolvedOkText }}
                </button>
              </slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import type { ModalProps } from './types'
import { useSize, useLocale } from '../../../composables/useConfig'
import './modal.css'

defineOptions({ name: 'NkModal' })

const props = withDefaults(defineProps<ModalProps>(), {
  visible: false,
  closable: true,
  maskClosable: true,
  escClosable: true,
  mask: true,
  centered: false,
  showFooter: true,
  confirmLoading: false,
  zIndex: 1050,
})

const emit = defineEmits<{
  'update:visible': [value: boolean]
  ok: []
  cancel: []
  close: []
}>()

const modalRef = ref<HTMLElement | null>(null)

const resolvedSize = useSize(() => props.size)
const locale = useLocale()
const resolvedOkText = computed(() => props.okText ?? locale.value?.Modal?.okText ?? '确定')
const resolvedCancelText = computed(() => props.cancelText ?? locale.value?.Modal?.cancelText ?? '取消')

// --- Computed ---
const computedWidth = computed(() => {
  if (!props.width) return '520px'
  return typeof props.width === 'number' ? `${props.width}px` : props.width
})

const wrapperClasses = computed(() => [
  'nk-modal__wrapper',
  { 'nk-modal__wrapper--centered': props.centered, 'nk-modal__wrapper--no-mask': !props.mask },
])

const wrapperStyle = computed(() => ({ zIndex: props.zIndex }))

const modalClasses = computed(() => [
  'nk-modal',
  `nk-modal--${resolvedSize.value}`,
])

// --- Methods ---
function handleOk() {
  emit('ok')
}

function handleCancel() {
  emit('cancel')
  emit('close')
  emit('update:visible', false)
}

function handleMaskClick() {
  if (props.maskClosable) {
    emit('update:visible', false)
    emit('close')
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.escClosable) {
    e.stopPropagation()
    handleCancel()
  }
  // Focus trap
  if (e.key === 'Tab') {
    const focusable = modalRef.value?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    if (!focusable || focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus()
    }
  }
}

// Body scroll lock
watch(
  () => props.visible,
  (val) => {
    if (val) {
      document.body.style.overflow = 'hidden'
      nextTick(() => {
        modalRef.value?.focus()
      })
    } else {
      document.body.style.overflow = ''
    }
  },
)

// ESC key listener on document
function onEsc(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.visible && props.escClosable) {
    handleCancel()
  }
}

onMounted(() => document.addEventListener('keydown', onEsc))
onUnmounted(() => {
  document.removeEventListener('keydown', onEsc)
  document.body.style.overflow = ''
})
</script>
