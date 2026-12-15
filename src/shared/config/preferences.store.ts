import { defineStore } from 'pinia'
import { ref } from 'vue'

export type AppTheme = 'light' | 'dark'
export type AppLanguage = 'en' | 'uk'

export const usePreferencesStore = defineStore(
  'preferences',
  () => {
    const theme = ref<AppTheme>('light')
    const language = ref<AppLanguage>('en')

    function setTheme(value: AppTheme) {
      theme.value = value
    }

    function toggleTheme() {
      theme.value = theme.value === 'light' ? 'dark' : 'light'
    }

    function setLanguage(value: AppLanguage) {
      language.value = value
    }

    function toggleLanguage() {
      language.value = language.value === 'en' ? 'uk' : 'en'
    }

    return { theme, language, setTheme, toggleTheme, setLanguage, toggleLanguage }
  },
  { persist: true },
)
