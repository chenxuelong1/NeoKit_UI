<template>
  <div :class="tableWrapperClasses" :style="style">
    <div v-if="loading" class="nk-table__loading-overlay">
      <span class="nk-button__spinner" />
    </div>

    <table :class="tableClasses">
      <!-- Header -->
      <thead>
        <tr>
          <!-- Selection checkbox column -->
          <th v-if="selectable" class="nk-table__cell nk-table__cell--checkbox" style="width:40px">
            <input
              type="checkbox"
              :checked="isAllSelected"
              :indeterminate.prop="isIndeterminate"
              @change="toggleSelectAll"
            />
            <!-- Wait fix: use .prop modifier -->
            <!-- <input type="checkbox" :checked="isAllSelected" @change="toggleSelectAll" /> -->
          </th>

          <!-- Column headers -->
          <th
            v-for="col in columns"
            :key="col.key"
            :class="headerCellClasses(col)"
            :style="{ width: col.width || 'auto', textAlign: col.align || 'left' }"
            @click="col.sortable && toggleSort(col)"
          >
            <span class="nk-table__header-text">{{ col.title }}</span>
            <span v-if="col.sortable" class="nk-table__sort-icon">
              {{ sortIndicator(col) }}
            </span>
          </th>
        </tr>
      </thead>

      <!-- Body -->
      <tbody>
        <template v-if="data && data.length">
          <tr
            v-for="(row, rowIdx) in data"
            :key="row[rowKey] || rowIdx"
            :class="rowClasses(rowIdx)"
            @click="handleRowClick(row)"
          >
            <!-- Row selection -->
            <td v-if="selectable" class="nk-table__cell nk-table__cell--checkbox">
              <input
                type="checkbox"
                :checked="isRowSelected(row)"
                @change="toggleRowSelect(row)"
              />
            </td>

            <!-- Cells -->
            <td
              v-for="col in columns"
              :key="col.key"
              :class="cellClasses(col)"
              :style="{ textAlign: col.align || 'left' }"
            >
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="rowIdx">
                <span v-if="col.ellipsis" class="nk-table__cell-ellipsis">{{ row[col.key] }}</span>
                <template v-else>{{ row[col.key] }}</template>
              </slot>
            </td>
          </tr>
        </template>

        <!-- Empty -->
        <tr v-else>
          <td
            :colspan="(columns?.length || 0) + (selectable ? 1 : 0)"
            class="nk-table__empty"
          >
            {{ resolvedEmptyText }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { TableProps, TableColumn } from './types'
import { useSize, useLocale } from '../../../composables/useConfig'
import './table.css'

defineOptions({ name: 'NkTable' })

const props = withDefaults(defineProps<TableProps>(), {
  columns: () => [],
  data: () => [],
  rowKey: 'id',
  bordered: false,
  striped: true,
  selectable: false,
  selectedKeys: () => [],
  sortOrder: '',
  loading: false,
})

const emit = defineEmits<{
  'update:selectedKeys': [keys: (string | number)[]]
  'update:sortKey': [key: string]
  'update:sortOrder': [order: 'asc' | 'desc' | '']
  'row-click': [row: Record<string, any>, index: number]
  'sort-change': [key: string, order: 'asc' | 'desc' | '']
}>()

// Internal sort state
const _sortKey = ref(props.sortKey || '')
const _sortOrder = ref<'asc' | 'desc' | ''>(props.sortOrder || '')

const resolvedSize = useSize(() => props.size)
const locale = useLocale()
const resolvedEmptyText = computed(() => props.emptyText ?? locale.value?.Table?.empty ?? '暂无数据')

// --- Computed ---
const tableWrapperClasses = computed(() => [
  'nk-table__wrapper',
  { 'nk-table__wrapper--loading': props.loading },
])

const tableClasses = computed(() => [
  'nk-table',
  `nk-table--${resolvedSize.value}`,
  {
    'nk-table--bordered': props.bordered,
    'nk-table--striped': props.striped,
  },
])

const isAllSelected = computed(() => {
  if (!props.data?.length) return false
  return props.data.every((row) => props.selectedKeys.includes(row[props.rowKey]))
})

const isIndeterminate = computed(() => {
  if (!props.data?.length) return false
  const selectedCount = props.data.filter((row) =>
    props.selectedKeys.includes(row[props.rowKey]),
  ).length
  return selectedCount > 0 && selectedCount < props.data.length
})

// --- Methods ---
function headerCellClasses(col: TableColumn) {
  return [
    'nk-table__cell',
    'nk-table__cell--header',
    {
      'nk-table__cell--sortable': col.sortable,
      [`nk-table__cell--align-${col.align}`]: col.align,
    },
  ]
}

function cellClasses(col: TableColumn) {
  return [
    'nk-table__cell',
    {
      'nk-table__cell--ellipsis': col.ellipsis,
    },
  ]
}

function rowClasses(idx: number) {
  return [
    'nk-table__row',
    {
      'nk-table__row--striped': props.striped && idx % 2 === 1,
    },
  ]
}

function sortIndicator(col: TableColumn): string {
  if (col.key !== _sortKey.value) return '↕'
  return _sortOrder.value === 'asc' ? '↑' : _sortOrder.value === 'desc' ? '↓' : '↕'
}

function toggleSort(col: TableColumn) {
  if (!col.sortable) return
  let next: 'asc' | 'desc' | ''
  if (_sortKey.value !== col.key) {
    _sortKey.value = col.key; next = 'asc'
  } else {
    next = _sortOrder.value === 'asc' ? 'desc' : _sortOrder.value === 'desc' ? '' : 'asc'
  }
  _sortOrder.value = next
  emit('update:sortKey', _sortKey.value)
  emit('update:sortOrder', next)
  emit('sort-change', col.key, next)
}

function isRowSelected(row: Record<string, any>): boolean {
  return props.selectedKeys.includes(row[props.rowKey])
}

function toggleSelectAll() {
  if (!props.data?.length) return
  if (isAllSelected.value) {
    emit('update:selectedKeys', [])
  } else {
    emit('update:selectedKeys', props.data.map((r) => r[props.rowKey]))
  }
}

function toggleRowSelect(row: Record<string, any>) {
  const keys = [...(props.selectedKeys || [])]
  const key = row[props.rowKey]
  const idx = keys.indexOf(key)
  if (idx > -1) keys.splice(idx, 1)
  else keys.push(key)
  emit('update:selectedKeys', keys)
}

function handleRowClick(row: Record<string, any>) {
  const idx = props.data.findIndex((r) => r[props.rowKey] === row[props.rowKey])
  emit('row-click', row, idx)
}
</script>
