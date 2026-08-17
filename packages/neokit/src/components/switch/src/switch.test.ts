import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Switch from './Switch.vue'

describe('Switch', () => {
  it('renders correctly', () => {
    const wrapper = mount(Switch, {
      slots: { default: 'Switch content' },
    })
    expect(wrapper.text()).toBe('Switch content')
    expect(wrapper.classes()).toContain('nk-switch')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Switch, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-switch--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Switch, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-switch--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Switch, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
