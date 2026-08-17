import type { Size } from '../../../utils/types'

export interface FormItemProps {
  label?: string
  prop?: string
  required?: boolean
  size?: Size
  disabled?: boolean
}
