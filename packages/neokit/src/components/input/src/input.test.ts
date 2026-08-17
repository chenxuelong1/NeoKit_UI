import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Input from './Input.vue'

describe('Input', () => {
  describe('Rendering', () => {
    it('renders correctly', () => {
      const wrapper = mount(Input, {
        props: { modelValue: 'hello' },
      })
      expect(wrapper.find('.nk-input').exists()).toBe(true)
      expect(wrapper.find('input').element.value).toBe('hello')
    })

    it('renders as textarea', () => {
      const wrapper = mount(Input, {
        props: { textarea: true, modelValue: 'text' },
      })
      expect(wrapper.find('textarea').exists()).toBe(true)
    })
  })

  describe('Props', () => {
    it('applies size class', () => {
      const wrapper = mount(Input, { props: { size: 'large' } })
      expect(wrapper.find('.nk-input--large').exists()).toBe(true)
    })

    it('applies disabled state', () => {
      const wrapper = mount(Input, { props: { disabled: true } })
      expect(wrapper.find('.nk-input--disabled').exists()).toBe(true)
    })

    it('applies status class', () => {
      const wrapper = mount(Input, { props: { status: 'error' } })
      expect(wrapper.find('.nk-input--error').exists()).toBe(true)
    })

    it('renders placeholder', () => {
      const wrapper = mount(Input, { props: { placeholder: '请输入' } })
      expect(wrapper.find('input').attributes('placeholder')).toBe('请输入')
    })

    it('renders word limit when showWordLimit and maxlength set', () => {
      const wrapper = mount(Input, {
        props: { showWordLimit: true, maxlength: 10, modelValue: 'abc' },
      })
      expect(wrapper.find('.nk-input__word-limit').text()).toBe('3/10')
    })

    it('renders prefix and suffix text', () => {
      const wrapper = mount(Input, {
        props: { prefixText: 'https://', suffixText: '.com' },
      })
      expect(wrapper.find('.nk-input__prefix-text').text()).toBe('https://')
      expect(wrapper.find('.nk-input__suffix-text').text()).toBe('.com')
    })
  })

  describe('Clearable', () => {
    it('shows clear button when clearable and has value', () => {
      const wrapper = mount(Input, {
        props: { clearable: true, modelValue: 'text' },
      })
      expect(wrapper.find('.nk-input__clear').exists()).toBe(true)
    })

    it('hides clear button when modelValue is empty', () => {
      const wrapper = mount(Input, {
        props: { clearable: true, modelValue: '' },
      })
      expect(wrapper.find('.nk-input__clear').exists()).toBe(false)
    })

    it('clears value on click', async () => {
      const wrapper = mount(Input, {
        props: { clearable: true, modelValue: 'text' },
      })
      await wrapper.find('.nk-input__clear').trigger('click')
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([''])
      expect(wrapper.emitted('clear')).toBeTruthy()
    })
  })

  describe('Password', () => {
    it('toggles password visibility', async () => {
      const wrapper = mount(Input, {
        props: { type: 'password', showPassword: true, modelValue: 'secret' },
      })
      const input = wrapper.find('input')
      expect(input.attributes('type')).toBe('password')
      await wrapper.find('.nk-input__password-toggle').trigger('click')
      expect(input.attributes('type')).toBe('text')
    })
  })

  describe('Events', () => {
    it('emits update:modelValue on input', async () => {
      const wrapper = mount(Input, { props: { modelValue: '' } })
      await wrapper.find('input').setValue('new value')
      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    })

    it('emits focus and blur', async () => {
      const wrapper = mount(Input)
      await wrapper.find('input').trigger('focus')
      expect(wrapper.emitted('focus')).toBeTruthy()
      await wrapper.find('input').trigger('blur')
      expect(wrapper.emitted('blur')).toBeTruthy()
    })
  })

  describe('Edge Cases', () => {
    it('handles numeric modelValue', () => {
      const wrapper = mount(Input, {
        props: { modelValue: 42 },
      })
      expect(wrapper.find('input').element.value).toBe('42')
    })

    it('renders message when provided', () => {
      const wrapper = mount(Input, {
        props: { message: 'Error message', status: 'error' },
      })
      expect(wrapper.find('.nk-input__message--error').text()).toBe('Error message')
    })
  })
})
