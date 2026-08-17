import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: ['src/index', 'src/vite', 'src/webpack', 'src/rspack'],
  declaration: true,
  clean: true,
  rollup: {
    emitCJS: true,
  },
  externals: ['unplugin', 'magic-string', '@neokit/ui'],
})
