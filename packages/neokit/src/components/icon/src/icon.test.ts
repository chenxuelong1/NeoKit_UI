import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Icon from './Icon.vue'

describe('Icon', () => {
  it('renders correctly', () => {
    const wrapper = mount(Icon, {
      slots: { default: 'Icon content' },
    })
    expect(wrapper.text()).toBe('Icon content')
    expect(wrapper.classes()).toContain('nk-icon')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Icon, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-icon--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Icon, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-icon--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Icon, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
