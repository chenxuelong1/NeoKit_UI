import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Tooltip from './Tooltip.vue'

describe('Tooltip', () => {
  it('renders correctly', () => {
    const wrapper = mount(Tooltip, {
      slots: { default: 'Tooltip content' },
    })
    expect(wrapper.text()).toBe('Tooltip content')
    expect(wrapper.classes()).toContain('nk-tooltip')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Tooltip, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-tooltip--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Tooltip, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-tooltip--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Tooltip, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
