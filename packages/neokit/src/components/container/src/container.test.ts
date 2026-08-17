import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Container from './Container.vue'

describe('Container', () => {
  it('renders correctly', () => {
    const wrapper = mount(Container, {
      slots: { default: 'Container content' },
    })
    expect(wrapper.text()).toBe('Container content')
    expect(wrapper.classes()).toContain('nk-container')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Container, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-container--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Container, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-container--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Container, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
