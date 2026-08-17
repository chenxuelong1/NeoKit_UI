import type { CommonProps } from '../../../utils/types'

export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
  [key: string]: any
}

export interface SelectProps extends CommonProps {
  modelValue?: string | number | (string | number)[]
  options?: SelectOption[]
  placeholder?: string
  multiple?: boolean
  filterable?: boolean
  remote?: boolean
  remoteMethod?: (query: string) => Promise<SelectOption[]>
  clearable?: boolean
  loading?: boolean
  placement?: 'bottom' | 'top'
  maxTagCount?: number
  valueKey?: string
  labelKey?: string
  searchPlaceholder?: string
  noDataText?: string
}
