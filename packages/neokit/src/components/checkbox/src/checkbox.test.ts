import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Checkbox from './Checkbox.vue'

describe('Checkbox', () => {
  it('renders correctly', () => {
    const wrapper = mount(Checkbox, {
      slots: { default: 'Checkbox content' },
    })
    expect(wrapper.text()).toBe('Checkbox content')
    expect(wrapper.classes()).toContain('nk-checkbox')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Checkbox, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-checkbox--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Checkbox, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-checkbox--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Checkbox, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
