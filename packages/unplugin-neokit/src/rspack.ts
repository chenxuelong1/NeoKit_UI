import Components from 'unplugin-vue-components/rspack'
import { NeoKitResolver } from './resolver'
import type { Options } from './types'

export default function NeoKitRspack(options: Options = {}): ReturnType<typeof Components> {
  const { prefix, library, resolvers = [], dirs = [], ...rest } = options
  return Components({
    dirs,
    resolvers: [NeoKitResolver({ prefix, library }), ...resolvers],
    ...rest,
  })
}
