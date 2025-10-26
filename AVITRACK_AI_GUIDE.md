# AVITRACK - AI/IDE Context Guide

> **CRITICAL**: All AI/IDE interactions with this repository MUST follow these guidelines to maintain consistency and quality.

---

## 🎯 Project Context

AVITRACK is a **Biodiversity CRM System** built with:
- **Backend**: Django 5.0+ with DRF
- **Frontend**: Vue.js 3 with TypeScript
- **Database**: PostgreSQL (SQLite for dev)
- **UI Library**: Element Plus
- **State Management**: Pinia
- **i18n**: Vue i18n

---

## ✅ DO's - CRITICAL RULES

### 1. **NEVER Use Hardcoded Text** ⚠️
- **ALWAYS** use Vue i18n translations: `$t('key')` or `t('key')`
- **NEVER** hardcode English text in components
- Example:
  ```vue
  ✅ GOOD: <h1>{{ $t('dashboard.welcome') }}</h1>
  ❌ BAD: <h1>Welcome to AVITRACK</h1>
  ```

### 2. **ALWAYS Use Theme-Aware CSS Variables** 🎨
- **ALWAYS** use predefined CSS variables for colors
- **NEVER** hardcode colors like `#fff` or `#000`
- Available variables:
  ```css
  --color-background       /* Main background */
  --color-surface          /* Card/panel background */
  --color-surface-elevated  /* Elevated surfaces */
  --color-card             /* Card backgrounds */
  --color-text             /* Primary text */
  --color-text-secondary   /* Secondary text */
  --color-border           /* Borders */
  --color-primary          /* Brand color */
  --shadow-sm, --shadow-md, --shadow-lg
  ```

### 3. **ALWAYS Support Both Light & Dark Modes** 🌓
- **ALWAYS** ensure colors work in both themes
- **ALWAYS** test in both modes
- Element Plus handles component colors automatically

### 4. **ALWAYS Make Components Mobile-First** 📱
- **ALWAYS** use responsive CSS
- **ALWAYS** test mobile layout (768px breakpoint)
- Desktop sidebar: Fixed left sidebar (250px → 70px collapsed)
- Mobile: Bottom navbar + drawer sidebar

### 5. **ALWAYS Use Notification Store for Toasts** 📢
- **NEVER** use `ElMessage` directly
- **ALWAYS** use: `const notification = useNotificationStore()`
- Methods: `notification.success()`, `notification.error()`, `notification.warning()`, `notification.info()`

### 6. **ALWAYS Use Error Constants** ⚠️
- **ALWAYS** import from `@/constants/errors`
- **ALWAYS** use `ErrorMessages` object
- **NEVER** hardcode error strings

### 7. **ALWAYS Follow Clean Architecture** 🏗️
```
frontend/src/
├── components/       # Reusable UI components
│   ├── Layout/      # Layout components (Navbar, Sidebar, etc.)
│   └── common/      # Common reusable components
├── views/           # Page/View components
├── stores/          # Pinia stores (state management)
├── services/        # API services
├── config/          # Configuration files
├── constants/       # Constants (errors, etc.)
├── i18n/           # Internationalization
│   └── locales/    # Translation files (en.json, tl.json, es.json)
└── assets/          # CSS, images, etc.
```

---

## ❌ DON'Ts - ABSOLUTE PROHIBITIONS

### 1. **DON'T Hardcode Any Text**
- ❌ No English strings in templates
- ❌ No English strings in scripts
- ❌ Exception: Console logs (for debugging)

### 2. **DON'T Hardcode Colors**
- ❌ Don't use `color: white` or `background: #000`
- ❌ Don't create new CSS variables
- ✅ Always use existing theme variables

### 3. **DON'T Create Global Toasts Without Store**
- ❌ Don't use `ElMessage.success('Something')` directly
- ✅ Always use notification store

### 4. **DON'T Break Responsive Layout**
- ❌ Don't use fixed widths without `max-width`
- ❌ Don't ignore mobile users
- ✅ Always test at 768px breakpoint

### 5. **DON'T Ignore Existing Components**
- ❌ Don't create duplicates
- ✅ Check `/components/common/` first
- ✅ Reuse SkeletonLoader, LanguageSwitcher, etc.

---

## 📋 Translation Keys - Reference

When adding new text, **ALWAYS** add to all 3 locale files:

### Common Actions (`common.*`)
```json
"common": {
  "app_name": "AVITRACK",
  "loading": "Loading...",
  "error": "Error",
  "success": "Success",
  "save": "Save",
  "cancel": "Cancel",
  "delete": "Delete",
  "edit": "Edit",
  "add": "Add",
  "search": "Search",
  "filter": "Filter",
  "logout": "Logout",
  "login": "Login",
  "coming_soon": "Coming Soon"
}
```

### Navigation (`nav.*`)
```json
"nav": {
  "dashboard": "Dashboard",
  "species": "Species",
  "sites": "Sites",
  "census": "Census",
  "images": "Images",
  "analytics": "Analytics",
  "menu": "Menu"
}
```

### When Creating New Keys:
1. Add to `frontend/src/i18n/locales/en.json`
2. Add to `frontend/src/i18n/locales/tl.json` (Tagalog)
3. Add to `frontend/src/i18n/locales/es.json` (Spanish)
4. Use nested structure: `"category": { "key": "value" }`

---

## 🎨 Theme Variables - Quick Reference

### Light Mode (Default `:root`)
```css
--color-background: #fafafa;
--color-surface: #ffffff;
--color-surface-elevated: #f8f9fa;
--color-card: #ffffff;
--color-text: #1a1a1a;
--color-text-secondary: #6c6c6c;
--color-border: #e4e4e4;
--color-primary: #4a90e2;
--gradient-primary: linear-gradient(135deg, #a8d5e2 0%, #b8c8d9 100%);
--gradient-text: #1a4d5c;
```

### Dark Mode (`.dark` class)
```css
--color-background: #1a1a1a;
--color-surface: #2a2a2a;
--color-surface-elevated: #353535;
--color-card: #2f2f2f;
--color-text: #e0e0e0;
--color-text-secondary: #a5a5a5;
--color-border: #404040;
--color-primary: #5d9ee7;
--gradient-primary: linear-gradient(135deg, #4a5568 0%, #5b6a7e 100%);
--gradient-text: #e8f4f8;
```

---

## 🏗️ Architecture Patterns

### State Management (Pinia)
- **Auth**: `useAuthStore()` - Authentication state
- **User Preferences**: `useUserPreferencesStore()` - Theme, language, sidebar state
- **Notifications**: `useNotificationStore()` - Toasts/messages

### Component Structure
```vue
<template>
  <!-- Always use semantic HTML -->
  <div class="component-name">
    <!-- Content -->
  </div>
</template>

<script setup lang="ts">
// 1. Imports (external first)
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

// 2. Composables
import { useI18n } from 'vue-i18n'
import { useNotificationStore } from '@/stores/notification'

// 3. Component logic
const { t } = useI18n()
const notification = useNotificationStore()

// 4. Props & Emits
const props = defineProps<{ /* ... */ }>()
const emit = defineEmits<{ /* ... */ }>()

// 5. Reactive state
const isLoading = ref(false)

// 6. Computed
const displayText = computed(() => t('key'))
</script>

<style scoped>
/* Always scoped styles */
.component-name {
  color: var(--color-text);
}
</style>
```

---

## 📱 Mobile Support

### Breakpoints
```css
/* Mobile First: Default styles for mobile */
.component {
  padding: 1rem;
}

/* Desktop: Use media queries */
@media (min-width: 768px) {
  .component {
    padding: 2rem;
  }
}
```

### Layout Structure
- **Desktop**: TopNavbar + Left Sidebar (collapsible) + Main Content
- **Mobile**: TopNavbar + Bottom Navbar + Drawer Sidebar

---

## 🔔 Notification Store Usage

```typescript
import { useNotificationStore } from '@/stores/notification'

const notification = useNotificationStore()

// Success toast
notification.success('Operation completed!')

// Error toast (stays until clicked)
notification.error('Something went wrong!')

// Warning
notification.warning('Please be careful')

// Info
notification.info('Processing...')
```

---

## ⚠️ Error Handling

```typescript
import { ErrorMessages } from '@/constants/errors'

// Always use constants
const errorMsg = ErrorMessages.INVALID_CREDENTIALS

// Display via notification
notification.error(ErrorMessages.NETWORK_ERROR)
```

---

## 🔄 Skeleton Loading

Use skeleton components during data loading:
- `SkeletonLoader` - Base component
- `SkeletonCard` - Card layout
- `SkeletonList` - List items
- `SkeletonTable` - Table layout

```vue
<SkeletonCard v-if="loading" />
<ActualContent v-else />
```

---

## 🧪 Testing Checklist

Before committing ANY change:

- [ ] All text uses `$t()` or `t()`
- [ ] Colors use CSS variables
- [ ] Works in light mode
- [ ] Works in dark mode
- [ ] Works on mobile (viewport < 768px)
- [ ] Works on desktop
- [ ] No TypeScript errors
- [ ] No linter errors
- [ ] Notifications use store
- [ ] Errors use constants

---

## 📝 Adding New Features

When adding a new feature:

1. **Check if translation keys exist**
   - If not, add to all 3 locale files

2. **Check if reusable component exists**
   - Check `/components/common/` first
   - Use SkeletonLoader, LanguageSwitcher, etc.

3. **Ensure theme awareness**
   - Use CSS variables
   - Test both light/dark

4. **Ensure mobile support**
   - Test at 768px breakpoint
   - Mobile uses bottom nav

5. **Add notifications**
   - Use notification store
   - Show success/error feedback

6. **Handle errors**
   - Use ErrorMessages constants
   - Show user-friendly messages

---

## 🚀 Quick Start for AI/IDE

When editing or creating components:

1. **Import i18n**: `import { useI18n } from 'vue-i18n'`
2. **Get translator**: `const { t } = useI18n()`
3. **Use translations**: `{{ $t('key') }}`
4. **Use theme vars**: `color: var(--color-text)`
5. **Use notification**: `notification.success('message')`
6. **Handle errors**: `ErrorMessages.KEY`
7. **Test both themes**: Light & Dark
8. **Test mobile**: Resize to < 768px

---

## 📚 File Organization

```
frontend/src/
├── assets/
│   ├── main.css          # Theme variables (CRITICAL!)
│   └── base.css
├── components/
│   ├── Layout/           # Main layout components
│   │   ├── TopNavbar.vue
│   │   ├── Sidebar.vue
│   │   ├── BottomNavbar.vue
│   │   └── MainLayout.vue
│   └── common/            # Reusable components
│       ├── SkeletonLoader.vue
│       ├── SkeletonCard.vue
│       ├── SkeletonList.vue
│       ├── SkeletonTable.vue
│       └── LanguageSwitcher.vue
├── views/                 # Page components
│   ├── LoginView.vue
│   ├── DashboardView.vue
│   ├── SpeciesView.vue
│   └── ...
├── stores/                # Pinia stores
│   ├── auth.ts           # Authentication
│   ├── userPreferences.ts # User settings
│   └── notification.ts    # Toasts
├── services/              # API services
│   └── api.ts
├── config/               # Configuration
│   └── api.ts
├── constants/             # Constants
│   └── errors.ts         # Error messages
├── i18n/                 # Internationalization
│   ├── index.ts
│   └── locales/
│       ├── en.json       # English
│       ├── tl.json       # Tagalog
│       └── es.json       # Spanish
└── router/
    └── index.ts          # Route definitions
```

---

## ⚡ Performance Best Practices

1. **Lazy load routes**: Use `import()` for route components
2. **Use computed**: For derived state
3. **Debounce**: Search inputs, resize handlers
4. **Virtual scrolling**: For long lists
5. **Image optimization**: Use WebP format
6. **Code splitting**: Keep bundles small

---

## 🔐 Security Guidelines

1. **Never commit secrets**: Use `.env` files
2. **Validate inputs**: Always on backend + frontend
3. **Sanitize data**: Before rendering
4. **CSRF protection**: Django handles this
5. **XSS prevention**: Vue auto-escapes
6. **Authentication**: JWT tokens in headers

---

## 🎯 Remember

**This is a Production CRM System** - Every change affects biodiversity researchers managing species, sites, and census data. Always:
- Maintain high code quality
- Ensure accessibility
- Follow best practices
- Test thoroughly
- Document changes

---

**Last Updated**: 2024
**Status**: ✅ All foundational systems implemented and documented

