import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Typography from './Typography.vue'

describe('Typography', () => {
  it('renders correctly', () => {
    const wrapper = mount(Typography, {
      slots: { default: 'Typography content' },
    })
    expect(wrapper.text()).toBe('Typography content')
    expect(wrapper.classes()).toContain('nk-typography')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Typography, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-typography--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Typography, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-typography--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Typography, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
