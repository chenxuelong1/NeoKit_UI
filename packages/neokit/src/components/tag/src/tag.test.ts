import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Tag from './Tag.vue'

describe('Tag', () => {
  it('renders correctly', () => {
    const wrapper = mount(Tag, {
      slots: { default: 'Tag content' },
    })
    expect(wrapper.text()).toBe('Tag content')
    expect(wrapper.classes()).toContain('nk-tag')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Tag, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-tag--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Tag, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-tag--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Tag, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
