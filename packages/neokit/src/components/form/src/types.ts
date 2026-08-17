import type { Size } from '../../../utils/types'

export interface FormRule {
  required?: boolean
  message?: string
  min?: number
  max?: number
  pattern?: RegExp
  validator?: (value: any) => boolean | Promise<boolean> | string | Promise<string>
  trigger?: 'change' | 'blur'
}

export type FormRules = Record<string, FormRule[]>

export type FormLayout = 'horizontal' | 'vertical' | 'inline'

export interface FormProps {
  model?: Record<string, any>
  rules?: FormRules
  layout?: FormLayout
  labelWidth?: string | number
  labelAlign?: 'left' | 'right' | 'top'
  showMessage?: boolean
  disabled?: boolean
  size?: Size
}
