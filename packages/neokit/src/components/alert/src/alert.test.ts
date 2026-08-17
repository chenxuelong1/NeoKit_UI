import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Alert from './Alert.vue'

describe('Alert', () => {
  it('renders correctly', () => {
    const wrapper = mount(Alert, {
      slots: { default: 'Alert content' },
    })
    expect(wrapper.text()).toBe('Alert content')
    expect(wrapper.classes()).toContain('nk-alert')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Alert, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-alert--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Alert, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-alert--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Alert, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
