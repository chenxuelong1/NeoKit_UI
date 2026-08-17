import {
  computed,
  inject,
  reactive,
  toValue,
  type ComputedRef,
  type MaybeRefOrGetter,
} from 'vue'
import type { Size } from '../utils/types'

export interface GlobalConfig {
  size?: Size
  locale?: Record<string, any>
  namespace?: string
}

/**
 * Module-level global config singleton. Written by the plugin installer
 * (`install()`) and by <ConfigProvider>, read by components via `useSize` /
 * `useLocale` when no explicit prop / scoped provider value is given.
 */
export const globalConfig = reactive<GlobalConfig>({
  size: 'medium',
  locale: undefined,
  namespace: 'nk',
})

export const CONFIG_INJECTION_KEYS = {
  size: 'nkSize',
  locale: 'nkLocale',
  namespace: 'nkNamespace',
} as const

/**
 * Resolve the effective `size` for a component:
 * explicit prop > scoped ConfigProvider (inject) > global config > 'medium'.
 */
export function useSize(
  propSize?: MaybeRefOrGetter<Size | undefined>,
): ComputedRef<Size> {
  const injected = inject<ComputedRef<Size> | undefined>(
    CONFIG_INJECTION_KEYS.size,
    undefined,
  )
  return computed<Size>(
    () => toValue(propSize) ?? injected?.value ?? globalConfig.size ?? 'medium',
  )
}

/**
 * Resolve the effective `locale` record for a component:
 * scoped ConfigProvider (inject) > global config.
 */
export function useLocale(): ComputedRef<Record<string, any> | undefined> {
  const injected = inject<ComputedRef<Record<string, any> | undefined> | undefined>(
    CONFIG_INJECTION_KEYS.locale,
    undefined,
  )
  return computed(() => injected?.value ?? globalConfig.locale)
}
