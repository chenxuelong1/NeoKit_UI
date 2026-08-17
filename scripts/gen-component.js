/**
 * NeoKit UI - Component Code Generator
 *
 * Usage:
 *   node scripts/gen-component.js <ComponentName> [category]
 *
 * Examples:
 *   node scripts/gen-component.js Input form
 *   node scripts/gen-component.js Table data-display
 *   node scripts/gen-component.js Modal feedback
 *
 * Categories: basic, form, layout, data-display, feedback, navigation, utility
 */

const fs = require('fs')
const path = require('path')

const args = process.argv.slice(2)
if (args.length < 1) {
  console.log('Usage: node scripts/gen-component.js <ComponentName> [category]')
  console.log('Categories: basic, form, layout, data-display, feedback, navigation, utility')
  process.exit(1)
}

const componentName = args[0] // PascalCase, e.g., "Input"
const kebabName = componentName
  .replace(/([A-Z])/g, '-$1')
  .toLowerCase()
  .replace(/^-/, '') // e.g., "input"

const baseDir = path.resolve(__dirname, '..', 'packages', 'neokit', 'src', 'components', kebabName)
const srcDir = path.join(baseDir, 'src')

// Create directories
fs.mkdirSync(srcDir, { recursive: true })

// ---- types.ts ----
const typesContent = `import type { CommonProps } from '../../../utils/types'

export interface ${componentName}Props extends CommonProps {
  // TODO: Add component-specific props
}
`

// ---- Component.vue ----
const vueContent = `<template>
  <div :class="classes" :style="style">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ${componentName}Props } from './types'

defineOptions({ name: 'Nk${componentName}' })

const props = withDefaults(defineProps<${componentName}Props>(), {
  size: 'medium',
  disabled: false,
  loading: false,
})

const classes = computed(() => [
  'nk-${kebabName}',
  \`nk-${kebabName}--\${props.size}\`,
  {
    'nk-${kebabName}--disabled': props.disabled,
    'nk-${kebabName}--loading': props.loading,
  },
])
</script>
`

// ---- component.css ----
const cssContent = `/* ===== ${componentName} Component Styles ===== */

.nk-${kebabName} {
  display: inline-flex;
  align-items: center;
  font-family: var(--nk-font-family);
  font-size: var(--nk-font-size-md);
  color: var(--nk-text-primary);

  /* Sizes */
  &.nk-${kebabName}--mini {
    font-size: var(--nk-font-size-xs);
  }

  &.nk-${kebabName}--small {
    font-size: var(--nk-font-size-sm);
  }

  &.nk-${kebabName}--medium {
    font-size: var(--nk-font-size-md);
  }

  &.nk-${kebabName}--large {
    font-size: var(--nk-font-size-lg);
  }

  /* States */
  &.nk-${kebabName}--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  &.nk-${kebabName}--loading {
    cursor: wait;
  }
}
`

// ---- component.test.ts ----
const testContent = `import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ${componentName} from './${componentName}.vue'

describe('${componentName}', () => {
  it('renders correctly', () => {
    const wrapper = mount(${componentName}, {
      slots: { default: '${componentName} content' },
    })
    expect(wrapper.text()).toBe('${componentName} content')
    expect(wrapper.classes()).toContain('nk-${kebabName}')
  })

  it('applies size class correctly', () => {
    const wrapper = mount(${componentName}, {
      props: { size: 'large' },
    })
    expect(wrapper.classes()).toContain('nk-${kebabName}--large')
  })

  it('applies disabled state', () => {
    const wrapper = mount(${componentName}, {
      props: { disabled: true },
    })
    expect(wrapper.classes()).toContain('nk-${kebabName}--disabled')
  })

  it('renders slot content', () => {
    const wrapper = mount(${componentName}, {
      slots: { default: '<span class="custom">Custom Content</span>' },
    })
    expect(wrapper.find('.custom').exists()).toBe(true)
  })
})
`

// ---- index.ts ----
const indexContent = `import ${componentName} from './src/${componentName}.vue'

export { ${componentName} }
export default ${componentName}
`

// Write files
const files = {
  [`${componentName}.vue`]: vueContent,
  'types.ts': typesContent,
  [`${kebabName}.css`]: cssContent,
  [`${kebabName}.test.ts`]: testContent,
}

Object.entries(files).forEach(([filename, content]) => {
  fs.writeFileSync(path.join(srcDir, filename), content)
})

fs.writeFileSync(path.join(baseDir, 'index.ts'), indexContent)

console.log(`✅ Created component: ${componentName} in components/${kebabName}/`)
console.log(`   ├── src/${componentName}.vue`)
console.log(`   ├── src/types.ts`)
console.log(`   ├── src/${kebabName}.css`)
console.log(`   ├── src/${kebabName}.test.ts`)
console.log(`   └── index.ts`)

// Update components/index.ts
const compIndexPath = path.resolve(__dirname, '..', 'packages', 'neokit', 'src', 'components', 'index.ts')
let compIndex = fs.readFileSync(compIndexPath, 'utf-8')

const exportLine = `export { default as ${componentName} } from './${kebabName}'`
if (!compIndex.includes(exportLine)) {
  compIndex += `${exportLine}\n`
}

const typeLine = `export type { ${componentName}Props } from './${kebabName}/src/types'`
if (!compIndex.includes(typeLine)) {
  compIndex += `${typeLine}\n`
}

fs.writeFileSync(compIndexPath, compIndex)

console.log(`   📝 Updated components/index.ts`)
