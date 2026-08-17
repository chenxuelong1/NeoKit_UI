import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Badge from './Badge.vue'

describe('Badge', () => {
  it('renders correctly', () => {
    const wrapper = mount(Badge, {
      slots: { default: 'Badge content' },
    })
    expect(wrapper.text()).toBe('Badge content')
    expect(wrapper.classes()).toContain('nk-badge')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Badge, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-badge--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Badge, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-badge--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Badge, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
