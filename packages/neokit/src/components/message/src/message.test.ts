import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Message from './Message.vue'

describe('Message', () => {
  it('renders correctly', () => {
    const wrapper = mount(Message, {
      slots: { default: 'Message content' },
    })
    expect(wrapper.text()).toBe('Message content')
    expect(wrapper.classes()).toContain('nk-message')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Message, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-message--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Message, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-message--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Message, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
