import type { App, Plugin } from 'vue'
import * as components from './components'
import { globalConfig } from './composables/useConfig'
import type { Size, Theme } from './utils/types'

interface InstallOptions {
  locale?: Record<string, any>
  size?: Size
  theme?: Theme
}

const install = (app: App, options: InstallOptions = {}) => {
  // Register all components
  for (const [name, component] of Object.entries(components)) {
    app.component(`Nk${name}`, component)
  }

  // Apply global config (size/locale are read by components via useSize/useLocale)
  if (options.size) globalConfig.size = options.size
  if (options.locale) globalConfig.locale = options.locale
  if (options.theme) {
    document.documentElement.setAttribute('data-nk-theme', options.theme)
  }
}

const plugin: Plugin = { install }

export default plugin
export * from './components'
