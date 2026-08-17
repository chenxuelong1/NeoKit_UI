import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Radio from './Radio.vue'

describe('Radio', () => {
  it('renders correctly', () => {
    const wrapper = mount(Radio, {
      slots: { default: 'Radio content' },
    })
    expect(wrapper.text()).toBe('Radio content')
    expect(wrapper.classes()).toContain('nk-radio')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Radio, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-radio--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Radio, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-radio--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Radio, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
