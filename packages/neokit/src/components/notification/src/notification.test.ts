import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Notification from './Notification.vue'

describe('Notification', () => {
  it('renders correctly', () => {
    const wrapper = mount(Notification, {
      slots: { default: 'Notification content' },
    })
    expect(wrapper.text()).toBe('Notification content')
    expect(wrapper.classes()).toContain('nk-notification')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Notification, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-notification--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Notification, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-notification--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Notification, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
