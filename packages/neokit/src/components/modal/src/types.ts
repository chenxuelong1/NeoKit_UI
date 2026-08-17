import type { CommonProps } from '../../../utils/types'

export type ModalWidth = string | number

export interface ModalProps extends CommonProps {
  /** 是否显示 */
  visible?: boolean
  /** 标题 */
  title?: string
  /** 宽度 */
  width?: ModalWidth
  /** 确认按钮文字 */
  okText?: string
  /** 取消按钮文字 */
  cancelText?: string
  /** 是否显示关闭按钮 */
  closable?: boolean
  /** 点击遮罩关闭 */
  maskClosable?: boolean
  /** 按 ESC 关闭 */
  escClosable?: boolean
  /** 是否显示遮罩 */
  mask?: boolean
  /** 居中显示 */
  centered?: boolean
  /** 是否显示底部 */
  showFooter?: boolean
  /** 确认按钮 loading */
  confirmLoading?: boolean
  /** 自定义 zIndex */
  zIndex?: number
}
