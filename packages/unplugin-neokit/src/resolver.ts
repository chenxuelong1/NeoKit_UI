import type { ComponentResolverObject } from 'unplugin-vue-components'
import type { Options } from './types'

/**
 * A `unplugin-vue-components` resolver that maps NeoKit components
 * (e.g. `<NkButton>`) to their named exports in `@neokit/ui`
 * (e.g. `import { Button as NkButton } from '@neokit/ui'`).
 */
export function NeoKitResolver(options: Options = {}): ComponentResolverObject {
  const { prefix = 'Nk', library = '@neokit/ui' } = options

  return {
    type: 'component',
    resolve(name: string) {
      if (!name.startsWith(prefix)) return undefined
      const componentName = name.slice(prefix.length)
      // Only match a valid PascalCase component name (e.g. `NkButton`, not `Nk`).
      if (!/^[A-Z][A-Za-z0-9]*$/.test(componentName)) return undefined
      return {
        name: componentName,
        from: library,
        as: name,
        sideEffects: `${library}/style.css`,
      }
    },
  }
}
