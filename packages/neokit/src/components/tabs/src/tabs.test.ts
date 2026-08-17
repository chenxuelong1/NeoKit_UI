import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Tabs from './Tabs.vue'

describe('Tabs', () => {
  it('renders correctly', () => {
    const wrapper = mount(Tabs, {
      slots: { default: 'Tabs content' },
    })
    expect(wrapper.text()).toBe('Tabs content')
    expect(wrapper.classes()).toContain('nk-tabs')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Tabs, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-tabs--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Tabs, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-tabs--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Tabs, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
