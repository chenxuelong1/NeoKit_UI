import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Steps from './Steps.vue'

describe('Steps', () => {
  it('renders correctly', () => {
    const wrapper = mount(Steps, {
      slots: { default: 'Steps content' },
    })
    expect(wrapper.text()).toBe('Steps content')
    expect(wrapper.classes()).toContain('nk-steps')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Steps, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-steps--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Steps, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-steps--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Steps, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
