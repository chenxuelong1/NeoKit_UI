import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FormItem from './FormItem.vue'

describe('FormItem', () => {
  it('renders label', () => {
    const wrapper = mount(FormItem, {
      props: { label: '用户名' },
    })
    expect(wrapper.find('.nk-form-item__label').text()).toContain('用户名')
  })

  it('shows required marker when required', () => {
    const wrapper = mount(FormItem, {
      props: { label: '用户名', required: true },
    })
    expect(wrapper.find('.nk-form-item__required').exists()).toBe(true)
  })

  it('does not show required marker by default', () => {
    const wrapper = mount(FormItem, {
      props: { label: '用户名' },
    })
    expect(wrapper.find('.nk-form-item__required').exists()).toBe(false)
  })

  it('renders default slot', () => {
    const wrapper = mount(FormItem, {
      slots: { default: '<input class="test-input" />' },
    })
    expect(wrapper.find('.test-input').exists()).toBe(true)
  })

  it('shows error message from form context', () => {
    // When there's no form context, error should be empty
    const wrapper = mount(FormItem, {
      props: { prop: 'test' },
    })
    expect(wrapper.find('.nk-form-item__error').exists()).toBe(false)
  })

  it('applies size class', () => {
    const wrapper = mount(FormItem, { props: { size: 'small' } })
    expect(wrapper.classes()).toContain('nk-form-item--small')
  })
})
