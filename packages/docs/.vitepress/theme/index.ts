import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import '@neokit/ui/dist/style.css'
import * as NeoKit from '@neokit/ui'
import Demo from './Demo.vue'

// Non-component exports from @neokit/ui (plugin installer, locale packs, composables).
const NON_COMPONENTS = new Set([
  'default',
  'zhCN',
  'enUS',
  'useTheme',
  'currentTheme',
])

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Demo', Demo)

    for (const [name, comp] of Object.entries(NeoKit)) {
      if (NON_COMPONENTS.has(name) || comp == null || typeof comp !== 'object') continue
      // Skip the unprefixed `Button`: Button.vue renders `<component :is="'button'">`,
      // and Vue's case-insensitive `resolveDynamicComponent` would match 'button'
      // against the globally-registered `Button` and recurse infinitely. Demos that
      // use <Button> import it directly instead; `NkButton` (registered below) is safe.
      if (name !== 'Button') app.component(name, comp)
      const compName = (comp as any)?.name || (comp as any)?.__name
      if (compName && compName !== name) app.component(compName, comp)
    }
  },
} satisfies Theme
