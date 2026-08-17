import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Spin from './Spin.vue'

describe('Spin', () => {
  it('renders correctly', () => {
    const wrapper = mount(Spin, {
      slots: { default: 'Spin content' },
    })
    expect(wrapper.text()).toBe('Spin content')
    expect(wrapper.classes()).toContain('nk-spin')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Spin, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-spin--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Spin, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-spin--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Spin, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
