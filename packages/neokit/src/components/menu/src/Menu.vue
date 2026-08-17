<template>
  <ul :class="classes" role="menu">
    <template v-for="item in items" :key="item.key">
      <!-- Divider -->
      <li
        v-if="item.divided"
        class="nk-menu__divider"
        role="separator"
      />

      <!-- Submenu -->
      <li
        v-if="item.children && item.children.length"
        :class="submenuClasses(item)"
        role="none"
      >
        <div
          :class="submenuTitleClasses(item)"
          role="menuitem"
          :aria-expanded="isOpen(item.key)"
          :aria-disabled="item.disabled"
          @click="handleSubmenuClick(item)"
          @keydown="handleKeydown($event, item)"
        >
          <span v-if="item.icon" class="nk-menu__icon">{{ item.icon }}</span>
          <span v-if="!collapsed" class="nk-menu__label">{{ item.label }}</span>
          <span v-if="!collapsed" class="nk-menu__expand-arrow">▶</span>
        </div>
        <!-- Recursive child render -->
        <ul v-show="isOpen(item.key)" :class="childMenuClasses">
          <template v-for="child in item.children" :key="child.key">
            <!-- Nested divider -->
            <li
              v-if="child.divided"
              class="nk-menu__divider"
              role="separator"
            />

            <!-- Nested menu item -->
            <li
              v-else
              :class="menuItemClasses(child)"
              role="menuitem"
              :aria-disabled="child.disabled"
              @click="handleItemClick(child)"
            >
              <slot :name="`icon-${child.key}`" :item="child">
                <span v-if="child.icon" class="nk-menu__icon">{{ child.icon }}</span>
              </slot>
              <span v-if="!collapsed" class="nk-menu__label">
                <slot :name="`label-${child.key}`" :item="child">
                  {{ child.label }}
                </slot>
              </span>
            </li>
          </template>
        </ul>
      </li>

      <!-- Regular menu item -->
      <li
        v-else
        :class="menuItemClasses(item)"
        role="menuitem"
        :aria-disabled="item.disabled"
        @click="handleItemClick(item)"
        @keydown="handleKeydown($event, item)"
      >
        <slot :name="`icon-${item.key}`" :item="item">
          <span v-if="item.icon" class="nk-menu__icon">{{ item.icon }}</span>
        </slot>
        <span v-if="!collapsed" class="nk-menu__label">
          <slot :name="`label-${item.key}`" :item="item">
            {{ item.label }}
          </slot>
        </span>
      </li>
    </template>

    <!-- Default slot for custom content -->
    <slot />
  </ul>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { MenuProps, MenuItemData } from './types'
import { useSize } from '../../../composables/useConfig'
import './menu.css'

defineOptions({ name: 'NkMenu' })

const props = withDefaults(defineProps<MenuProps>(), {
  items: () => [],
  mode: 'vertical',
  selectedKeys: () => [],
  openKeys: () => [],
  collapsed: false,
  accordion: false,
})

interface Emits {
  'update:selectedKeys': [keys: string[]]
  'update:openKeys': [keys: string[]]
  select: [key: string, item: MenuItemData]
  'submenu-change': [key: string, open: boolean]
}

const emit = defineEmits<Emits>()

// Internal open keys state (synced with prop)
const _openKeys = ref<string[]>(props.openKeys ? [...props.openKeys] : [])

watch(
  () => props.openKeys,
  (val) => {
    _openKeys.value = val ? [...val] : []
  },
)

// --- Computed ---
const resolvedSize = useSize(() => props.size)

const classes = computed(() => [
  'nk-menu',
  `nk-menu--${props.mode}`,
  `nk-menu--${resolvedSize.value}`,
  {
    'nk-menu--collapsed': props.collapsed,
    'nk-menu--disabled': props.disabled,
  },
])

// --- Methods ---
function isOpen(key: string): boolean {
  return _openKeys.value.includes(key)
}

function isSelected(key: string): boolean {
  return (props.selectedKeys || []).includes(key)
}

function submenuClasses(item: MenuItemData) {
  return [
    'nk-menu__submenu',
    {
      'nk-menu__submenu--open': isOpen(item.key),
      'nk-menu__submenu--disabled': item.disabled,
    },
  ]
}

function submenuTitleClasses(item: MenuItemData) {
  return [
    'nk-menu__submenu-title',
    {
      'nk-menu__submenu-title--open': isOpen(item.key),
    },
  ]
}

function menuItemClasses(item: MenuItemData) {
  return [
    'nk-menu__item',
    {
      'nk-menu__item--selected': isSelected(item.key),
      'nk-menu__item--disabled': item.disabled,
    },
  ]
}

function childMenuClasses() {
  return [
    'nk-menu__child-menu',
    'nk-menu--inline',
  ]
}

function handleItemClick(item: MenuItemData) {
  if (item.disabled) return

  let newSelected: string[]

  if ((props.selectedKeys || []).includes(item.key)) {
    newSelected = (props.selectedKeys || []).filter((k) => k !== item.key)
  } else {
    newSelected = [item.key]
  }

  emit('update:selectedKeys', newSelected)
  emit('select', item.key, item)
}

function handleSubmenuClick(item: MenuItemData) {
  if (item.disabled) return

  let newOpen: string[]
  const currentlyOpen = isOpen(item.key)

  if (props.accordion) {
    newOpen = currentlyOpen ? [] : [item.key]
  } else {
    if (currentlyOpen) {
      newOpen = _openKeys.value.filter((k) => k !== item.key)
    } else {
      newOpen = [..._openKeys.value, item.key]
    }
  }

  _openKeys.value = newOpen
  emit('update:openKeys', newOpen)
  emit('submenu-change', item.key, !currentlyOpen)
}

function handleKeydown(e: KeyboardEvent, item: MenuItemData) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    if (item.children && item.children.length) {
      handleSubmenuClick(item)
    } else {
      handleItemClick(item)
    }
  }
}
</script>
