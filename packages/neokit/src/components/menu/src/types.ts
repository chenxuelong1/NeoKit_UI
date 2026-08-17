import type { Size } from '../../../utils/types'

export interface MenuItemData {
  key: string
  label: string
  icon?: string
  disabled?: boolean
  divided?: boolean
  children?: MenuItemData[]
}

export type MenuMode = 'vertical' | 'horizontal' | 'inline'

export interface MenuProps {
  items?: MenuItemData[]
  mode?: MenuMode
  selectedKeys?: string[]
  openKeys?: string[]
  collapsed?: boolean
  accordion?: boolean
  size?: Size
  disabled?: boolean
}
