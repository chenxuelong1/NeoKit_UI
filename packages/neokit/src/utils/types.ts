import type { CSSProperties } from 'vue'

export type Size = 'mini' | 'small' | 'medium' | 'large'

export type Theme = 'light' | 'dark' | 'auto'

export interface CommonProps {
  size?: Size
  disabled?: boolean
  loading?: boolean
  class?: string
  style?: string | CSSProperties
}

export interface FormComponentProps<T = any> extends CommonProps {
  modelValue?: T
  placeholder?: string
  readonly?: boolean
}
