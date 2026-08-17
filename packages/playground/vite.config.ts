import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

const neokitSrc = resolve(__dirname, '../neokit/src')

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      // Prefix match for subpath imports (CSS, utils, etc.)
      { find: /^@neokit\/ui\/(.*)/, replacement: neokitSrc + '/$1' },
      // Exact match for the bare package import
      { find: '@neokit/ui', replacement: neokitSrc },
    ],
  },
  server: {
    port: 3000,
    open: true,
  },
})
