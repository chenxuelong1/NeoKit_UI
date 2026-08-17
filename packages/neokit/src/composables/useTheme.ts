import { ref, watchEffect, onMounted } from 'vue'
import type { Theme } from '../utils/types'

const THEME_ATTR = 'data-nk-theme'
const STORAGE_KEY = 'neokit-theme'

const currentTheme = ref<Theme>('light')

export function useTheme(defaultTheme: Theme = 'light') {
  function setTheme(theme: Theme) {
    currentTheme.value = theme

    if (theme === 'auto') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      document.documentElement.setAttribute(THEME_ATTR, prefersDark ? 'dark' : 'light')
    } else {
      document.documentElement.setAttribute(THEME_ATTR, theme)
    }

    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {}
  }

  function getStoredTheme(): Theme {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Theme | null
      if (stored && ['light', 'dark', 'auto'].includes(stored)) {
        return stored
      }
    } catch {}
    return defaultTheme
  }

  onMounted(() => {
    setTheme(getStoredTheme())
  })

  // Listen for system color scheme changes in auto mode
  watchEffect(() => {
    if (currentTheme.value === 'auto') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = (e: MediaQueryListEvent) => {
        document.documentElement.setAttribute(THEME_ATTR, e.matches ? 'dark' : 'light')
      }
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    }
  })

  return {
    theme: currentTheme,
    setTheme,
  }
}

export { currentTheme }
