import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Popover from './Popover.vue'

describe('Popover', () => {
  it('renders correctly', () => {
    const wrapper = mount(Popover, {
      slots: { default: 'Popover content' },
    })
    expect(wrapper.text()).toBe('Popover content')
    expect(wrapper.classes()).toContain('nk-popover')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Popover, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-popover--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Popover, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-popover--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Popover, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
