import { describe, it, expect } from 'vitest'
import { NeoKitResolver } from './resolver'

describe('NeoKitResolver', () => {
  const resolve = NeoKitResolver().resolve

  it('resolves Nk-prefixed components to their named export', () => {
    expect(resolve('NkButton')).toEqual({
      name: 'Button',
      from: '@neokit/ui',
      as: 'NkButton',
      sideEffects: '@neokit/ui/style.css',
    })
  })

  it('ignores non-Nk names', () => {
    expect(resolve('Button')).toBeUndefined()
    expect(resolve('Nkbutton')).toBeUndefined()
    expect(resolve('Nk')).toBeUndefined()
  })

  it('supports a custom prefix and library', () => {
    const custom = NeoKitResolver({ prefix: 'X', library: 'my-ui' }).resolve
    expect(custom('XButton')).toMatchObject({
      name: 'Button',
      from: 'my-ui',
      as: 'XButton',
      sideEffects: 'my-ui/style.css',
    })
  })
})
