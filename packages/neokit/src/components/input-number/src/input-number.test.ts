import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import InputNumber from './InputNumber.vue'

describe('InputNumber', () => {
  it('renders correctly', () => {
    const wrapper = mount(InputNumber, {
      slots: { default: 'InputNumber content' },
    })
    expect(wrapper.text()).toBe('InputNumber content')
    expect(wrapper.classes()).toContain('nk-input-number')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(InputNumber, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-input-number--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(InputNumber, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-input-number--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(InputNumber, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
