import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Pagination from './Pagination.vue'

describe('Pagination', () => {
  it('renders correctly', () => {
    const wrapper = mount(Pagination, {
      slots: { default: 'Pagination content' },
    })
    expect(wrapper.text()).toBe('Pagination content')
    expect(wrapper.classes()).toContain('nk-pagination')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(Pagination, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-pagination--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Pagination, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-pagination--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(Pagination, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
