# AVITRACK Vue.js + Element Plus Architecture

## Your Actual Technology Stack

### ✅ Your Stack:
- **Vue.js 3** (Composition API)
- **Element Plus** (UI component library)
- **Pinia** (State management)
- **Tailwind CSS** (recommended) or plain CSS
- **Vue Router**
- **Axios**

**NOT plain CSS!** ❌

---

## Proper Theming for Element Plus

### 1. Element Plus Theme Variables

Element Plus uses CSS variables for theming. Configure it properly:

```typescript
// frontend/src/styles/element-plus-theme.css

/* Light Theme - Default */
html {
  --el-color-primary: #2563eb !important;
  --el-color-success: #10b981 !important;
  --el-color-warning: #f59e0b !important;
  --el-color-danger: #ef4444 !important;
  --el-color-info: #64748b !important;
  
  /* Backgrounds */
  --el-bg-color: #ffffff;
  --el-bg-color-page: #f8fafc;
  
  /* Text */
  --el-text-color-primary: #0f172a;
  --el-text-color-regular: #475569;
  --el-text-color-secondary: #94a3b8;
  
  /* Border */
  --el-border-color: #e2e8f0;
}

/* Dark Theme */
[data-theme="dark"] {
  --el-color-primary: #3b82f6 !important;
  --el-color-success: #10b981 !important;
  --el-color-warning: #f59e0b !important;
  --el-color-danger: #ef4444 !important;
  --el-color-info: #64748b !important;
  
  /* Backgrounds */
  --el-bg-color: #0f172a;
  --el-bg-color-page: #1e293b;
  
  /* Text */
  --el-text-color-primary: #f8fafc;
  --el-text-color-regular: #cbd5e1;
  --el-text-color-secondary: #94a3b8;
  
  /* Border */
  --el-border-color: #334155;
}
```

---

## 2. Vue Component Structure

### User Preferences Store (Pinia)

```typescript
// frontend/src/stores/userPreferences.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useUserPreferencesStore = defineStore('userPreferences', () => {
  // State
  const theme = ref<string>(localStorage.getItem('theme') || 'light')
  const language = ref<string>(localStorage.getItem('language') || 'en')
  const sidebarCollapsed = ref<boolean>(false)
  
  // Getters
  const isDark = computed(() => theme.value === 'dark')
  
  // Actions
  async function setTheme(newTheme: 'light' | 'dark') {
    theme.value = newTheme
    localStorage.setItem('theme', newTheme)
    applyTheme()
  }
  
  function applyTheme() {
    const html = document.documentElement
    if (theme.value === 'dark') {
      html.setAttribute('data-theme', 'dark')
    } else {
      html.setAttribute('data-theme', 'light')
    }
  }
  
  async function loadPreferences() {
    try {
      const response = await axios.get('/api/v1/user/preferences/')
      theme.value = response.data.theme
      language.value = response.data.language
      sidebarCollapsed.value = response.data.sidebar_collapsed
      applyTheme()
    } catch (error) {
      console.error('Failed to load preferences:', error)
    }
  }
  
  async function savePreferences() {
    try {
      await axios.put('/api/v1/user/preferences/', {
        theme: theme.value,
        language: language.value,
        sidebar_collapsed: sidebarCollapsed.value
      })
    } catch (error) {
      console.error('Failed to save preferences:', error)
    }
  }
  
  return {
    // State
    theme,
    language,
    sidebarCollapsed,
    // Getters
    isDark,
    // Actions
    setTheme,
    applyTheme,
    loadPreferences,
    savePreferences
  }
})
```

---

## 3. Responsive Layout Component

```vue
<!-- frontend/src/components/layouts/AppLayout.vue -->

<template>
  <!-- Desktop Layout -->
  <el-container class="app-container" v-show="!isMobile">
    <el-aside width="250px" :collapsed="preferences.sidebarCollapsed">
      <Sidebar />
    </el-aside>
    <el-main>
      <router-view />
    </el-main>
  </el-container>

  <!-- Mobile Layout -->
  <el-container class="mobile-container" v-show="isMobile">
    <el-header class="mobile-header">
      <MobileHeader />
    </el-header>
    <el-main class="mobile-main">
      <router-view />
    </el-main>
    <el-footer class="mobile-footer">
      <MobileBottomNav />
    </el-footer>
  </el-container>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useUserPreferencesStore } from '@/stores/userPreferences'
import Sidebar from '@/components/layouts/Sidebar.vue'
import MobileHeader from '@/components/layouts/mobile/MobileHeader.vue'
import MobileBottomNav from '@/components/layouts/mobile/MobileBottomNav.vue'

const preferences = useUserPreferencesStore()
const isMobile = ref<boolean>(window.innerWidth < 768)

function handleResize() {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
  preferences.loadPreferences()
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
/* Desktop Layout */
.app-container {
  height: 100vh;
}

/* Mobile Layout */
.mobile-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.mobile-header {
  position: sticky;
  top: 0;
  z-index: 100;
}

.mobile-main {
  flex: 1;
  overflow-y: auto;
}

.mobile-footer {
  position: sticky;
  bottom: 0;
  z-index: 100;
  padding: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .app-container {
    display: none;
  }
}

@media (min-width: 769px) {
  .mobile-container {
    display: none;
  }
}
</style>
```

---

## 4. Theme Toggle Component (Element Plus)

```vue
<!-- frontend/src/components/ThemeToggle.vue -->

<template>
  <el-switch
    v-model="isDark"
    @change="toggleTheme"
    :active-icon="Moon"
    :inactive-icon="Sun"
    size="large"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Moon, Sun } from '@element-plus/icons-vue'
import { useUserPreferencesStore } from '@/stores/userPreferences'

const preferences = useUserPreferencesStore()
const isDark = computed(() => preferences.isDark)

function toggleTheme() {
  preferences.setTheme(isDark.value ? 'dark' : 'light')
}
</script>
```

---

## 5. Internationalization (Vue i18n)

```typescript
// frontend/src/i18n/index.ts
import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import tl from './locales/tl.json'
import es from './locales/es.json'

const i18n = createI18n({
  locale: localStorage.getItem('language') || 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    tl,
    es
  }
})

export default i18n
```

---

## 6. Complete File Structure

```
frontend/
├── src/
│   ├── assets/
│   │   ├── styles/
│   │   │   ├── element-plus-theme.css
│   │   │   ├── variables.css
│   │   │   └── global.css
│   ├── components/
│   │   ├── layouts/
│   │   │   ├── AppLayout.vue
│   │   │   ├── Sidebar.vue
│   │   │   └── mobile/
│   │   │       ├── MobileHeader.vue
│   │   │       └── MobileBottomNav.vue
│   │   ├── ThemeToggle.vue
│   │   └── LanguageSwitcher.vue
│   ├── stores/
│   │   ├── userPreferences.ts
│   │   ├── auth.ts
│   │   └── data.ts
│   ├── views/
│   │   ├── auth/
│   │   ├── admin/
│   │   ├── species/
│   │   └── sites/
│   ├── services/
│   │   └── api.ts
│   ├── router/
│   │   └── index.ts
│   ├── i18n/
│   │   ├── index.ts
│   │   └── locales/
│   │       ├── en.json
│   │       ├── tl.json
│   │       └── es.json
│   ├── App.vue
│   └── main.ts
└── package.json
```

---

## 7. Main Entry Point

```typescript
// frontend/src/main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './styles/element-plus-theme.css'
import App from './App.vue'
import router from './router'
import i18n from './i18n'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.use(i18n)

app.mount('#app')
```

---

## Summary: Proper Vue.js + Element Plus Architecture

### ✅ Do This:
1. Use Element Plus CSS variables for theming
2. Create Pinia stores for state management
3. Use Vue components with Composition API
4. Separate mobile and desktop layouts
5. Use Vue i18n for translations

### ❌ Don't Do This:
1. Plain CSS without Element Plus integration
2. Mixing Vue with old jQuery
3. Not using Pinia for state management
4. Ignoring Element Plus theming system

**This is the RIGHT way to do it with Vue.js + Element Plus!**

