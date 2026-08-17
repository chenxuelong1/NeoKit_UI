import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Link from './Link.vue'

describe('Link', () => {
  it('renders correctly', () => {
    const wrapper = mount(Link, {
      slots: { default: 'Link content' },
    })
    expect(wrapper.text()).toBe('Link content')
    expect(wrapper.classes()).toContain('nk-link')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Link, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-link--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Link, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-link--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Link, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
