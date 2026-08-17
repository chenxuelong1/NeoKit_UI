import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Dropdown from './Dropdown.vue'

describe('Dropdown', () => {
  it('renders correctly', () => {
    const wrapper = mount(Dropdown, {
      slots: { default: 'Dropdown content' },
    })
    expect(wrapper.text()).toBe('Dropdown content')
    expect(wrapper.classes()).toContain('nk-dropdown')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Dropdown, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-dropdown--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Dropdown, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-dropdown--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Dropdown, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
