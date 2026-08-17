import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Card from './Card.vue'

describe('Card', () => {
  it('renders correctly', () => {
    const wrapper = mount(Card, {
      slots: { default: 'Card content' },
    })
    expect(wrapper.text()).toBe('Card content')
    expect(wrapper.classes()).toContain('nk-card')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Card, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-card--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Card, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-card--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Card, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
