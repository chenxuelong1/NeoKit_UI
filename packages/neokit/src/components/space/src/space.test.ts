import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Space from './Space.vue'

describe('Space', () => {
  it('renders correctly', () => {
    const wrapper = mount(Space, {
      slots: { default: 'Space content' },
    })
    expect(wrapper.text()).toBe('Space content')
    expect(wrapper.classes()).toContain('nk-space')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Space, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-space--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Space, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-space--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Space, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
