import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Grid from './Grid.vue'

describe('Grid', () => {
  it('renders correctly', () => {
    const wrapper = mount(Grid, {
      slots: { default: 'Grid content' },
    })
    expect(wrapper.text()).toBe('Grid content')
    expect(wrapper.classes()).toContain('nk-grid')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Grid, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-grid--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Grid, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-grid--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Grid, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
