// Design tokens & themes (included in build)
import './styles/tokens/colors.css'
import './styles/tokens/base.css'
import './styles/themes/light.css'
import './styles/themes/dark.css'

// Components
export * from './components'

// Providers
export { default as ConfigProvider } from './providers/ConfigProvider.vue'

// Types
export type { Size, Theme, CommonProps, FormComponentProps } from './utils/types'

// Composables
export { useTheme, currentTheme } from './composables/useTheme'

// Locale
export { default as zhCN } from './locale/zh-CN'
export { default as enUS } from './locale/en-US'

// Plugin installer
export { default } from './install'
