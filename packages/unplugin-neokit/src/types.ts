import type { ComponentResolver } from 'unplugin-vue-components'

export interface Options {
  /**
   * Component name prefix to auto-import, e.g. "Nk" for `<NkButton>`.
   * @default 'Nk'
   */
  prefix?: string

  /**
   * Library package to import components from.
   * @default '@neokit/ui'
   */
  library?: string

  /**
   * Additional resolvers merged with the built-in NeoKit resolver.
   */
  resolvers?: (ComponentResolver | ComponentResolver[])[]

  /**
   * Directories to scan for local components (passed through to
   * `unplugin-vue-components`). Defaults to `[]` so only NeoKit components
   * are auto-imported.
   * @default []
   */
  dirs?: string | string[]

  /**
   * Files to include / exclude from transformation (passed through to
   * `unplugin-vue-components`).
   */
  include?: RegExp | string
  exclude?: RegExp | string
}
