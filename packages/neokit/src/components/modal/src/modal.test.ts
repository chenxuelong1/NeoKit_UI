import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Modal from './Modal.vue'

// Stub Teleport + Transition to render inline
const mountModal = (props = {}, slots = {}) => {
  return mount(Modal, {
    props,
    slots,
    global: {
      stubs: {
        Teleport: {
          template: '<div><slot /></div>',
        },
        // Stub Transition to render its content immediately
        Transition: {
          template: '<slot />',
        },
      },
    },
  })
}

describe('Modal', () => {
  let wrappers: ReturnType<typeof mount>[] = []

  afterEach(() => {
    wrappers.forEach((w) => w.unmount())
    wrappers = []
  })

  function track<T extends ReturnType<typeof mount>>(w: T): T {
    wrappers.push(w)
    return w
  }

  it('renders when visible', () => {
    const wrapper = track(mountModal({ visible: true, title: 'Test Modal' }))
    expect(wrapper.find('.nk-modal').exists()).toBe(true)
    expect(wrapper.find('.nk-modal__title').text()).toBe('Test Modal')
  })

  it('does not render when invisible', () => {
    const wrapper = track(mountModal({ visible: false }))
    expect(wrapper.find('.nk-modal').exists()).toBe(false)
  })

  it('emits ok and cancel events', async () => {
    const wrapper = track(mountModal({ visible: true }))
    await wrapper.find('.nk-modal__btn--ok').trigger('click')
    expect(wrapper.emitted('ok')).toBeTruthy()
    await wrapper.find('.nk-modal__btn--cancel').trigger('click')
    expect(wrapper.emitted('cancel')).toBeTruthy()
  })

  it('closes on close button click', async () => {
    const wrapper = track(mountModal({ visible: true, closable: true }))
    await wrapper.find('.nk-modal__close').trigger('click')
    expect(wrapper.emitted('update:visible')?.[0]).toEqual([false])
  })

  it('renders slot content', () => {
    const wrapper = track(mountModal(
      { visible: true },
      { default: '<p>Modal content</p>' },
    ))
    expect(wrapper.find('.nk-modal__body').text()).toContain('Modal content')
  })

  it('hides footer when showFooter=false', () => {
    const wrapper = track(mountModal({ visible: true, showFooter: false }))
    expect(wrapper.find('.nk-modal__footer').exists()).toBe(false)
  })
})
