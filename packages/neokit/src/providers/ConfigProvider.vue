<template>
  <div :class="providerClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide, computed, watchEffect } from 'vue'
import type { Size, Theme } from '../utils/types'
import { globalConfig, CONFIG_INJECTION_KEYS } from '../composables/useConfig'

defineOptions({ name: 'NkConfigProvider' })

interface ConfigProviderProps {
  size?: Size
  theme?: Theme
  locale?: Record<string, any>
  namespace?: string
}

const props = withDefaults(defineProps<ConfigProviderProps>(), {
  size: 'medium',
  theme: 'light',
  namespace: 'nk',
})

const providerClasses = computed(() => [
  `${props.namespace}-config-provider`,
  {
    [`${props.namespace}-config-provider--${props.size}`]: props.size,
  },
])

provide(CONFIG_INJECTION_KEYS.size, computed(() => props.size))
provide(CONFIG_INJECTION_KEYS.locale, computed(() => props.locale))
provide(CONFIG_INJECTION_KEYS.namespace, props.namespace)

// Keep the module-level global config in sync with this provider.
watchEffect(() => {
  globalConfig.size = props.size
  globalConfig.locale = props.locale
  globalConfig.namespace = props.namespace
})

// Apply theme to the document reactively ('auto' follows the system preference).
watchEffect(() => {
  const resolved =
    props.theme === 'auto'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : props.theme
  document.documentElement.setAttribute('data-nk-theme', resolved)
})
</script>
