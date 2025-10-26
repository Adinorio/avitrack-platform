import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import tl from './locales/tl.json'
import es from './locales/es.json'

// Safely get locale from localStorage
const getSavedLocale = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage.getItem('language') || 'en'
  }
  return 'en'
}

const i18n = createI18n({
  legacy: false,
  locale: getSavedLocale(),
  fallbackLocale: 'en',
  messages: {
    en,
    tl,
    es
  }
})

export default i18n

