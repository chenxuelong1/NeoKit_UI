import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Divider from './Divider.vue'

describe('Divider', () => {
  it('renders correctly', () => {
    const wrapper = mount(Divider, {
      slots: { default: 'Divider content' },
    })
    expect(wrapper.text()).toBe('Divider content')
    expect(wrapper.classes()).toContain('nk-divider')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Divider, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-divider--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Divider, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-divider--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Divider, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
