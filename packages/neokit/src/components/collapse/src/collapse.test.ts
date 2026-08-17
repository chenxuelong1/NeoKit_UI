import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Collapse from './Collapse.vue'

describe('Collapse', () => {
  it('renders correctly', () => {
    const wrapper = mount(Collapse, {
      slots: { default: 'Collapse content' },
    })
    expect(wrapper.text()).toBe('Collapse content')
    expect(wrapper.classes()).toContain('nk-collapse')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Collapse, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-collapse--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Collapse, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-collapse--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Collapse, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
