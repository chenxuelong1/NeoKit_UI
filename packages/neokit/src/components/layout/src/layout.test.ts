import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Layout from './Layout.vue'

describe('Layout', () => {
  it('renders correctly', () => {
    const wrapper = mount(Layout, {
      slots: { default: 'Layout content' },
    })
    expect(wrapper.text()).toBe('Layout content')
    expect(wrapper.classes()).toContain('nk-layout')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Layout, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-layout--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Layout, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-layout--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Layout, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
