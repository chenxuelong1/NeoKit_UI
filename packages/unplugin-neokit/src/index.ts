import Components from 'unplugin-vue-components'
import { NeoKitResolver } from './resolver'
import type { Options } from './types'

export { NeoKitResolver } from './resolver'
export type { Options } from './types'
export type {
  ComponentResolver,
  ComponentResolverObject,
  ComponentResolveResult,
} from 'unplugin-vue-components'

function createOptions(options: Options = {}) {
  const { prefix, library, resolvers = [], dirs = [], ...rest } = options
  return {
    dirs,
    resolvers: [NeoKitResolver({ prefix, library }), ...resolvers],
    ...rest,
  }
}

/**
 * The configured `unplugin-vue-components` instance. Use the framework
 * factories directly, e.g. `NeoKit.vite()`, `NeoKit.webpack()`, `NeoKit.rspack()`.
 */
const unplugin = {
  vite: (options: Options = {}): ReturnType<typeof Components.vite> =>
    Components.vite(createOptions(options)),
  webpack: (options: Options = {}): ReturnType<typeof Components.webpack> =>
    Components.webpack(createOptions(options)),
  rspack: (options: Options = {}): ReturnType<typeof Components.rspack> =>
    Components.rspack(createOptions(options)),
  rollup: (options: Options = {}): ReturnType<typeof Components.rollup> =>
    Components.rollup(createOptions(options)),
  esbuild: (options: Options = {}): ReturnType<typeof Components.esbuild> =>
    Components.esbuild(createOptions(options)),
}

export default unplugin
