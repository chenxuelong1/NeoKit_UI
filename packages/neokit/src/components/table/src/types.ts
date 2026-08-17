import type { CommonProps } from '../../../utils/types'

export interface TableColumn {
  key: string
  title: string
  width?: string | number
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  ellipsis?: boolean
}

export interface TableProps extends CommonProps {
  /** 列定义 */
  columns?: TableColumn[]
  /** 数据 */
  data?: Record<string, any>[]
  /** 行 key 字段 */
  rowKey?: string
  /** 是否带边框 */
  bordered?: boolean
  /** 是否斑马纹 */
  striped?: boolean
  /** 可选择行 */
  selectable?: boolean
  /** 已选行 keys */
  selectedKeys?: (string | number)[]
  /** 排序字段 */
  sortKey?: string
  /** 排序方向 */
  sortOrder?: 'asc' | 'desc' | ''
  /** 空数据文案 */
  emptyText?: string
  /** 加载中 */
  loading?: boolean
}
