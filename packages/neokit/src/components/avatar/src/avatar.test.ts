import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Avatar from './Avatar.vue'

describe('Avatar', () => {
  it('renders correctly', () => {
    const wrapper = mount(Avatar, {
      slots: { default: 'Avatar content' },
    })
    expect(wrapper.text()).toBe('Avatar content')
    expect(wrapper.classes()).toContain('nk-avatar')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Avatar, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-avatar--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Avatar, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-avatar--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Avatar, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
