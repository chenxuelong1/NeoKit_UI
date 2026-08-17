import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Form from './Form.vue'
import FormItem from '../../form-item/src/FormItem.vue'
import Input from '../../input/src/Input.vue'

describe('Form', () => {
  it('renders correctly', () => {
    const wrapper = mount(Form, {
      slots: { default: '<span>Form content</span>' },
    })
    expect(wrapper.find('form').exists()).toBe(true)
    expect(wrapper.text()).toContain('Form content')
  })

  it('applies layout class', () => {
    const wrapper = mount(Form, { props: { layout: 'horizontal' } })
    expect(wrapper.classes()).toContain('nk-form--horizontal')
  })

  it('applies size class', () => {
    const wrapper = mount(Form, { props: { size: 'large' } })
    expect(wrapper.classes()).toContain('nk-form--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(Form, { props: { disabled: true } })
    expect(wrapper.classes()).toContain('nk-form--disabled')
  })

  it('emits submit event', async () => {
    const wrapper = mount(Form)
    await wrapper.find('form').trigger('submit')
    expect(wrapper.emitted('submit')).toBeTruthy()
  })

  it('emits reset event', async () => {
    const wrapper = mount(Form)
    await wrapper.find('form').trigger('reset')
    expect(wrapper.emitted('reset')).toBeTruthy()
  })

  it('validates required fields', async () => {
    const model = { name: '' }
    const rules = { name: [{ required: true, message: '请输入名称' }] }
    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `
          <FormItem label="名称" prop="name">
            <Input modelValue="" />
          </FormItem>
        `,
      },
      global: {
        components: { FormItem, Input },
      },
    })

    const formVm = wrapper.vm as any
    const valid = await formVm.validate()
    expect(valid).toBe(false)
    expect(formVm.errorMap['name']).toBe('请输入名称')
  })

  it('clears validation', async () => {
    const model = { email: '' }
    const rules = { email: [{ required: true, message: '请输入邮箱' }] }
    const wrapper = mount(Form, {
      props: { model, rules },
    })

    const formVm = wrapper.vm as any
    await formVm.validate()
    expect(formVm.errorMap['email']).toBeTruthy()

    formVm.clearValidate()
    expect(formVm.errorMap['email']).toBeUndefined()
  })

  it('exposes validate method', () => {
    const wrapper = mount(Form)
    expect(typeof (wrapper.vm as any).validate).toBe('function')
  })
})
