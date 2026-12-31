import { computed, ref } from 'vue'

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'clarissa-portfolio-theme'
const theme = ref<ThemeMode>('light')
let isInitialized = false

function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement
  root.dataset.theme = mode
  root.style.colorScheme = mode

  const metaThemeColor = document.querySelector('meta[name="theme-color"]')
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', mode === 'dark' ? '#121211' : '#F7F6F2')
  }
}

export function initTheme(): void {
  if (isInitialized) return
  isInitialized = true

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    theme.value = saved === 'dark' ? 'dark' : 'light'
  } catch {
    theme.value = 'light'
  }

  applyTheme(theme.value)
}

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')

  function setTheme(mode: ThemeMode): void {
    theme.value = mode
    applyTheme(mode)
    try {
      window.localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      // Ignore storage errors (private browsing / restricted context)
    }
  }

  function toggleTheme(): void {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
    initTheme,
  }
}
