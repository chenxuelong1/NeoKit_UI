import type { CommonProps, Size } from '../../../utils/types'

export type ButtonType = 'primary' | 'secondary' | 'text' | 'link' | 'dashed'
export type ButtonHTMLType = 'button' | 'submit' | 'reset'
export type ButtonSize = Size

export interface ButtonProps extends CommonProps {
  /** 按钮类型 */
  type?: ButtonType
  /** 原生 type 属性 */
  htmlType?: ButtonHTMLType
  /** 图标名称 */
  icon?: string
  /** 图标位置 */
  iconPosition?: 'left' | 'right'
  /** 圆角按钮 */
  round?: boolean
  /** 圆形按钮 */
  circle?: boolean
  /** 块级按钮，宽度撑满父容器 */
  block?: boolean
  /** 幽灵按钮，背景透明 */
  ghost?: boolean
  /** 危险按钮 */
  danger?: boolean
  /** 链接地址，设置后渲染为 <a> 标签 */
  href?: string
  /** 链接打开方式，配合 href 使用 */
  target?: '_blank' | '_self' | '_parent' | '_top'
  /** 点击事件 */
  onClick?: (e: MouseEvent) => void
}

export interface ButtonGroupProps {
  size?: ButtonSize
  vertical?: boolean
}
