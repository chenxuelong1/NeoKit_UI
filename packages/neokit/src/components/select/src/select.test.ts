import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import Select from './Select.vue'

const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c', disabled: true },
]

// Stub Teleport to render inline so all content stays within the wrapper
const mountSelect = (props = {}, slots = {}) => {
  return mount(Select, {
    props: { options, ...props },
    slots,
    global: {
      stubs: {
        Teleport: {
          template: '<div><slot /></div>',
        },
      },
    },
  })
}

describe('Select', () => {
  let wrappers: ReturnType<typeof mount>[] = []

  afterEach(() => {
    wrappers.forEach((w) => w.unmount())
    wrappers = []
  })

  function track<T extends ReturnType<typeof mount>>(w: T): T {
    wrappers.push(w)
    return w
  }

  it('renders correctly', () => {
    const wrapper = track(mountSelect())
    expect(wrapper.find('.nk-select').exists()).toBe(true)
    expect(wrapper.find('.nk-select__placeholder').text()).toBe('请选择')
  })

  it('opens dropdown on click', async () => {
    const wrapper = track(mountSelect())
    await wrapper.find('.nk-select__trigger').trigger('click')
    expect(wrapper.find('.nk-select__dropdown').exists()).toBe(true)
  })

  it('selects an option', async () => {
    const wrapper = track(mountSelect({ modelValue: undefined }))
    // Open dropdown
    await wrapper.find('.nk-select__trigger').trigger('click')
    // Click first option
    const option = wrapper.find('.nk-select__option')
    await option.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a'])
  })

  it('displays selected value', () => {
    const wrapper = track(mountSelect({ modelValue: 'b' }))
    expect(wrapper.find('.nk-select__value').text()).toBe('Option B')
  })

  it('supports multiple selection', () => {
    const wrapper = track(mountSelect({ multiple: true, modelValue: ['a'] }))
    // Tag should be visible inside the trigger (not teleported)
    expect(wrapper.find('.nk-select__tag').exists()).toBe(true)
  })

  it('filters options when filterable', async () => {
    const wrapper = track(mountSelect({ filterable: true, modelValue: undefined }))
    // Open dropdown
    await wrapper.find('.nk-select__trigger').trigger('click')
    // Type in filter input
    const input = wrapper.find('.nk-select__filter-input')
    await input.setValue('Option A')
    await nextTick()
    // Should show only matching options
    expect(wrapper.findAll('.nk-select__option').length).toBe(1)
  })

  it('applies disabled state', () => {
    const wrapper = track(mountSelect({ disabled: true }))
    expect(wrapper.find('.nk-select--disabled').exists()).toBe(true)
  })

  it('supports clearable', async () => {
    const wrapper = track(mountSelect({ modelValue: 'a', clearable: true }))
    const clear = wrapper.find('.nk-select__clear')
    expect(clear.exists()).toBe(true)
    await clear.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([undefined])
  })

  it('supports custom valueKey/labelKey', () => {
    const customOptions = [
      { name: 'Foo', id: 1 },
      { name: 'Bar', id: 2 },
    ]
    const wrapper = track(
      mountSelect({
        options: customOptions,
        valueKey: 'id',
        labelKey: 'name',
        modelValue: 2,
      }),
    )
    expect(wrapper.find('.nk-select__value').text()).toBe('Bar')
  })
})
