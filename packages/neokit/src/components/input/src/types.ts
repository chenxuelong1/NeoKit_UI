import type { CommonProps, Size } from '../../../utils/types'

export type InputType = 'text' | 'password' | 'number' | 'email' | 'tel' | 'url' | 'search' | 'date' | 'time'
export type InputSize = Size
export type InputStatus = 'success' | 'warning' | 'error'

export interface InputProps extends CommonProps {
  modelValue?: string | number
  type?: InputType
  placeholder?: string
  maxlength?: number
  minlength?: number
  showWordLimit?: boolean
  clearable?: boolean
  showPassword?: boolean
  readonly?: boolean
  autofocus?: boolean
  prefixIcon?: string
  suffixIcon?: string
  prefixText?: string
  suffixText?: string
  status?: InputStatus
  message?: string
  rows?: number
  textarea?: boolean
  autocomplete?: string
  name?: string
}
