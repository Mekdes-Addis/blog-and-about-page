import { ref, computed, onMounted, watchEffect } from 'vue'

type Theme = 'light' | 'dark' | 'system'

const currentTheme = ref<Theme>('system')

// Detect system preference
const getSystemTheme = (): 'light' | 'dark' => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const theme = computed(() => {
    return currentTheme.value === 'system' ? getSystemTheme() : currentTheme.value
  })

  // Optional: update on system theme change
  onMounted(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (currentTheme.value === 'system') {
        // trigger re-evaluation
        currentTheme.value = 'system'
      }
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  })

  return {
    theme,
    setTheme: (newTheme: Theme) => (currentTheme.value = newTheme),
    currentTheme,
  }
}