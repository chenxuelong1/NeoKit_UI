import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Table from './Table.vue'

const columns = [
  { key: 'name', title: 'Name' },
  { key: 'age', title: 'Age', sortable: true },
]
const data = [
  { id: 1, name: 'Alice', age: 25 },
  { id: 2, name: 'Bob', age: 30 },
]

describe('Table', () => {
  it('renders columns and data', () => {
    const wrapper = mount(Table, { props: { columns, data } })
    expect(wrapper.findAll('th').length).toBe(2)
    expect(wrapper.findAll('tbody tr').length).toBe(2)
    expect(wrapper.text()).toContain('Alice')
  })

  it('shows empty state', () => {
    const wrapper = mount(Table, { props: { columns, data: [] } })
    expect(wrapper.find('.nk-table__empty').exists()).toBe(true)
  })

  it('supports striped rows', () => {
    const wrapper = mount(Table, { props: { columns, data, striped: true } })
    expect(wrapper.find('.nk-table__row--striped').exists()).toBe(true)
  })

  it('renders custom cell via slot', () => {
    const wrapper = mount(Table, {
      props: { columns, data },
      slots: { 'cell-name': '<strong>Custom</strong>' },
    })
    expect(wrapper.html()).toContain('<strong>Custom</strong>')
  })
})
