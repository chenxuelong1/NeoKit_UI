import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Breadcrumb from './Breadcrumb.vue'

describe('Breadcrumb', () => {
  it('renders correctly', () => {
    const wrapper = mount(Breadcrumb, {
      slots: { default: 'Breadcrumb content' },
    })
    expect(wrapper.text()).toBe('Breadcrumb content')
    expect(wrapper.classes()).toContain('nk-breadcrumb')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Breadcrumb, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-breadcrumb--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Breadcrumb, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-breadcrumb--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Breadcrumb, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
