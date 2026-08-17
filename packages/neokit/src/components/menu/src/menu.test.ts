import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Menu from './Menu.vue'

const items = [
  { key: 'home', label: '首页', icon: '🏠' },
  {
    key: 'products',
    label: '产品',
    icon: '📦',
    children: [
      { key: 'products-list', label: '产品列表' },
      { key: 'products-add', label: '添加产品' },
    ],
  },
  { key: 'about', label: '关于', icon: 'ℹ️' },
  { key: 'contact', label: '联系我们', disabled: true },
]

describe('Menu', () => {
  it('renders menu items', () => {
    const wrapper = mount(Menu, { props: { items } })
    expect(wrapper.find('.nk-menu').exists()).toBe(true)
    expect(wrapper.findAll('.nk-menu__item').length).toBe(5) // home + products-list + products-add + about + contact
  })

  it('applies mode class', () => {
    const wrapper = mount(Menu, { props: { items, mode: 'horizontal' } })
    expect(wrapper.classes()).toContain('nk-menu--horizontal')
  })

  it('selects item on click', async () => {
    const wrapper = mount(Menu, { props: { items } })
    const firstItem = wrapper.find('.nk-menu__item')
    await firstItem.trigger('click')
    expect(wrapper.emitted('update:selectedKeys')?.[0]).toEqual([['home']])
    expect(wrapper.emitted('select')?.[0]).toEqual(['home', expect.objectContaining({ key: 'home' })])
  })

  it('toggles submenu on click', async () => {
    const wrapper = mount(Menu, { props: { items } })
    const submenu = wrapper.find('.nk-menu__submenu-title')
    await submenu.trigger('click')
    expect(wrapper.emitted('update:openKeys')?.[0]).toEqual([['products']])
  })

  it('supports selectedKeys prop', () => {
    const wrapper = mount(Menu, {
      props: { items, selectedKeys: ['home'] },
    })
    expect(wrapper.find('.nk-menu__item--selected').text()).toContain('首页')
  })

  it('supports openKeys prop', () => {
    const wrapper = mount(Menu, {
      props: { items, openKeys: ['products'] },
    })
    expect(wrapper.find('.nk-menu__submenu--open').exists()).toBe(true)
  })

  it('does not select disabled items', async () => {
    const wrapper = mount(Menu, { props: { items } })
    const disabledItem = wrapper.find('.nk-menu__item--disabled')
    await disabledItem.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
  })

  it('supports collapsed mode', () => {
    const wrapper = mount(Menu, { props: { items, collapsed: true } })
    expect(wrapper.classes()).toContain('nk-menu--collapsed')
  })

  it('renders dividers', () => {
    const itemsWithDivider = [
      { key: 'a', label: 'A' },
      { key: 'd1', label: '', divided: true },
      { key: 'b', label: 'B' },
    ]
    const wrapper = mount(Menu, { props: { items: itemsWithDivider } })
    expect(wrapper.find('.nk-menu__divider').exists()).toBe(true)
  })

  it('applies size class', () => {
    const wrapper = mount(Menu, { props: { items, size: 'small' } })
    expect(wrapper.classes()).toContain('nk-menu--small')
  })
})
