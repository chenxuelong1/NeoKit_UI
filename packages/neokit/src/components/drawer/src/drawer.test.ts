import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Drawer from './Drawer.vue'

describe('Drawer', () => {
  it('renders correctly', () => {
    const wrapper = mount(Drawer, {
      slots: { default: 'Drawer content' },
    })
    expect(wrapper.text()).toBe('Drawer content')
    expect(wrapper.classes()).toContain('nk-drawer')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Drawer, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-drawer--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Drawer, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-drawer--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Drawer, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
