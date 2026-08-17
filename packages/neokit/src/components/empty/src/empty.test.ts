import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Empty from './Empty.vue'

describe('Empty', () => {
  it('renders correctly', () => {
    const wrapper = mount(Empty, {
      slots: { default: 'Empty content' },
    })
    expect(wrapper.text()).toBe('Empty content')
    expect(wrapper.classes()).toContain('nk-empty')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Empty, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-empty--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Empty, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-empty--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Empty, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
