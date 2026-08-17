import Components from 'unplugin-vue-components/webpack'
import { NeoKitResolver } from './resolver'
import type { Options } from './types'

export default function NeoKitWebpack(options: Options = {}): ReturnType<typeof Components> {
  const { prefix, library, resolvers = [], dirs = [], ...rest } = options
  return Components({
    dirs,
    resolvers: [NeoKitResolver({ prefix, library }), ...resolvers],
    ...rest,
  })
}
