# Foundation Systems Usage Guide

This document explains how to use the core foundation systems implemented in AVITRACK.

---

## 🌍 Internationalization (i18n)

### How to Use

```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

// Translate text
const message = t('common.success')

// Change language
locale.value = 'tl' // Switch to Tagalog
</script>

<template>
  <!-- In template -->
  <h1>{{ $t('common.app_name') }}</h1>
  <p>{{ $t('dashboard.welcome') }}</p>
</template>
```

### Supported Languages
- `en` - English (default)
- `tl` - Tagalog
- `es` - Spanish

### Available Translation Keys

See `frontend/src/i18n/locales/` for all available keys.

---

## 🔔 Notification System

### How to Use

```typescript
import { useNotificationStore } from '@/stores/notification'

const notification = useNotificationStore()

// Quick messages (middle of screen)
notification.success('Operation completed!')
notification.error('Something went wrong!')
notification.warning('Please check your input')
notification.info('Processing...')

// Notifications (top-right corner)
notification.notifySuccess('Done!', 'Data saved successfully')
notification.notifyError('Error!', 'Failed to save')
notification.notifyWarning('Warning', 'File size is large')
notification.notifyInfo('Info', 'New update available')
```

### Replacing ElMessage

**Before:**
```typescript
ElMessage.success('Login successful!')
```

**After:**
```typescript
import { useNotificationStore } from '@/stores/notification'
const notification = useNotificationStore()
notification.success('Login successful!')
```

---

## ❌ Error Constants

### How to Use

```typescript
import { ErrorMessages, ErrorCode, getErrorMessage } from '@/constants/errors'
import { useNotificationStore } from '@/stores/notification'

const notification = useNotificationStore()

// Use predefined error messages
try {
  await someApiCall()
} catch (error) {
  notification.error(ErrorMessages.INVALID_CREDENTIALS)
}

// Use error codes
const errorCode = ErrorCode.SESSION_EXPIRED
const message = getErrorMessage(errorCode)
notification.error(message)
```

### Available Error Messages

```typescript
ErrorMessages.INVALID_CREDENTIALS
ErrorMessages.NETWORK_ERROR
ErrorMessages.NOT_FOUND
ErrorMessages.SERVER_ERROR
// ... see frontend/src/constants/errors.ts
```

---

## 💀 Skeleton Loading Components

### How to Use

```vue
<script setup lang="ts">
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import SkeletonList from '@/components/common/SkeletonList.vue'
import SkeletonTable from '@/components/common/SkeletonTable.vue'

const loading = ref(true)
</script>

<template>
  <!-- Show skeleton while loading -->
  <SkeletonCard v-if="loading" />
  <SkeletonList v-if="loading" :count="5" />
  <SkeletonTable v-if="loading" :columns="4" :rows="10" />
  
  <!-- Show actual content when loaded -->
  <div v-else>
    <!-- Your content -->
  </div>
</template>
```

### Available Components
- `SkeletonCard` - Card with header and content
- `SkeletonList` - List of items with avatars
- `SkeletonTable` - Table with headers and rows
- `SkeletonLoader` - Base component (used by above)

---

## 🌐 Language Switcher

### Add to TopNavbar

```vue
<template>
  <div class="navbar-right">
    <!-- Language Switcher -->
    <LanguageSwitcher />
    
    <!-- Other buttons -->
  </div>
</template>

<script setup lang="ts">
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
</script>
```

---

## ✅ Best Practices

### 1. Always use i18n for user-facing text
```vue
<!-- Bad -->
<h1>Welcome</h1>

<!-- Good -->
<h1>{{ $t('dashboard.welcome') }}</h1>
```

### 2. Use notification store instead of ElMessage
```typescript
// Bad
ElMessage.success('Done!')

// Good
notification.success('Done!')
```

### 3. Use error constants
```typescript
// Bad
notification.error('Invalid login credentials')

// Good
notification.error(ErrorMessages.INVALID_CREDENTIALS)
```

### 4. Show skeleton loaders during data fetching
```vue
<SkeletonCard v-if="loading" />
<ActualContent v-else />
```

---

## 📝 Example: Complete Component

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useNotificationStore } from '@/stores/notification'
import { ErrorMessages } from '@/constants/errors'
import SkeletonCard from '@/components/common/SkeletonCard.vue'

const { t } = useI18n()
const notification = useNotificationStore()
const loading = ref(true)
const data = ref(null)

const fetchData = async () => {
  loading.value = true
  try {
    // Fetch data
    data.value = await fetchSomeData()
    notification.success(t('common.success'))
  } catch (error) {
    notification.error(ErrorMessages.NETWORK_ERROR)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div>
    <h1>{{ $t('nav.dashboard') }}</h1>
    
    <SkeletonCard v-if="loading" />
    <div v-else>{{ data }}</div>
  </div>
</template>
```

---

## 🎯 Implementation Checklist

When building new features:

- [ ] All text uses `$t()` or `t()` for translations
- [ ] Notifications use `useNotificationStore`
- [ ] Errors use `ErrorMessages` constants
- [ ] Loading states show `SkeletonLoader` components
- [ ] Language switcher is accessible
- [ ] Theme works in both light and dark modes

---

## 📚 File Locations

- i18n Config: `frontend/src/i18n/index.ts`
- Translation Files: `frontend/src/i18n/locales/`
- Notification Store: `frontend/src/stores/notification.ts`
- Error Constants: `frontend/src/constants/errors.ts`
- Skeleton Components: `frontend/src/components/common/Skeleton*.vue`
- Language Switcher: `frontend/src/components/common/LanguageSwitcher.vue`

