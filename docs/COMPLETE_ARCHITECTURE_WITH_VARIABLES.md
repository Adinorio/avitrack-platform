# Complete AVITRACK Architecture with System Variables

## Overview: Variables + Clean Architecture Combined

This document ties together:
1. ✅ Clean architecture (separation of concerns)
2. ✅ System variables (i18n, themes, timezone, mobile)
3. ✅ User preferences (remember user choices)
4. ✅ Cornell Lab aesthetic (nature-inspired, scientific)

---

## Part 1: Backend Architecture with Variables

### User Model + Preferences (Week 1 Setup)

```python
# apps/users/models/user.py
from django.db import models
from django.contrib.auth.models import AbstractBaseUser

class User(AbstractBaseUser):
    """Main user model with authentication"""
    employee_id = models.CharField(max_length=20, unique=True)
    password = models.CharField(max_length=128)
    first_name = models.CharField(max_length=150)
    last_name = models.CharField(max_length=150)
    email = models.EmailField()
    role = models.CharField(max_length=20, choices=[
        ('SUPERADMIN', 'Super Admin'),
        ('ADMIN', 'Admin'),
        ('FIELD_WORKER', 'Field Worker')
    ])
    is_active = models.BooleanField(default=True)
    password_changed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    USERNAME_FIELD = 'employee_id'
    
    class Meta:
        db_table = 'users_user'

# USER PREFERENCES MODEL (Add this early!)
class UserPreferences(models.Model):
    """Store user UI/system preferences"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preferences')
    
    # Theme variables
    theme = models.CharField(
        max_length=10, 
        default='light',
        choices=[('light', 'Light'), ('dark', 'Dark')]
    )
    
    # Language variables
    language = models.CharField(max_length=10, default='en', choices=[
        ('en', 'English'),
        ('tl', 'Tagalog'),
        ('es', 'Spanish')
    ])
    
    # Time zone variables
    timezone = models.CharField(max_length=50, default='Asia/Manila')
    
    # Date/time format variables
    date_format = models.CharField(max_length=20, default='YYYY-MM-DD')
    time_format = models.CharField(max_length=10, default='24', choices=[
        ('12', '12 Hour'), ('24', '24 Hour')
    ])
    
    # UI state variables
    sidebar_collapsed = models.BooleanField(default=False)
    items_per_page = models.IntegerField(default=25)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'users_preferences'
    
    def __str__(self):
        return f"{self.user.employee_id} - Preferences"
```

**Why this early?** Cannot add user preferences later without data migration. Plan ahead.

---

### Settings Configuration (i18n, timezone)

```python
# avitrack/settings/base.py
from pathlib import Path
import os

BASE_DIR = Path(__file__).resolve().parent.parent

# Internationalization - Text variables
LANGUAGE_CODE = 'en'
USE_I18N = True
USE_L10N = True
USE_TZ = True
TIME_ZONE = 'Asia/Manila'

LANGUAGES = [
    ('en', 'English'),
    ('tl', 'Tagalog'),
    ('es', 'Spanish'),
]

LOCALE_PATHS = [
    os.path.join(BASE_DIR, 'locale'),
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.locale.LocaleMiddleware',  # Language switching
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
]

# Rest of settings...
```

---

### Preferences API Endpoint

```python
# apps/users/api/views.py
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from apps.users.models import UserPreferences
from apps.users.serializers import UserPreferencesSerializer

@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def user_preferences(request):
    """Get or update user preferences"""
    prefs, created = UserPreferences.objects.get_or_create(user=request.user)
    
    if request.method == 'PUT':
        serializer = UserPreferencesSerializer(prefs, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)
    
    serializer = UserPreferencesSerializer(prefs)
    return Response(serializer.data)
```

---

## Part 2: Frontend Architecture with Variables

### Directory Structure

```
frontend/
├── src/
│   ├── main.ts                        # Entry point
│   ├── App.vue                        # Root component
│   ├── stores/
│   │   ├── auth.ts                    # Authentication state
│   │   ├── userPreferences.ts         # Theme, language, timezone
│   │   └── species.ts                # Species data
│   ├── composables/
│   │   ├── useSpecies.ts              # Reusable logic
│   │   └── useFormat.ts               # Date/time formatting
│   ├── views/
│   │   ├── auth/
│   │   │   └── Login.vue
│   │   ├── species/
│   │   │   ├── SpeciesList.vue        # Web layout
│   │   │   └── SpeciesListMobile.vue  # Mobile layout (different!)
│   │   └── admin/
│   │       └── Dashboard.vue
│   ├── components/
│   │   ├── layouts/
│   │   │   ├── AppLayout.vue          # Desktop layout
│   │   │   └── MobileLayout.vue      # Mobile layout
│   │   ├── common/
│   │   │   ├── Card.vue
│   │   │   └── Button.vue
│   │   └── species/
│   │       └── SpeciesCard.vue
│   ├── styles/
│   │   ├── variables.css              # CSS variables
│   │   ├── tailwind.css               # Tailwind setup
│   │   └── theme.css                  # Theme switching
│   ├── utils/
│   │   ├── timezone.ts                # Time zone utilities
│   │   └── i18n.ts                    # Language utilities
│   └── router/
│       └── index.ts
```

---

### User Preferences Store (Pinia)

```typescript
// frontend/src/stores/userPreferences.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useUserPreferencesStore = defineStore('userPreferences', () => {
  // State variables
  const theme = ref<'light' | 'dark'>('light')
  const language = ref<string>('en')
  const timezone = ref<string>('Asia/Manila')
  const dateFormat = ref<string>('YYYY-MM-DD')
  const timeFormat = ref<'12' | '24'>('24')
  
  // Getters (computed values)
  const isDark = computed(() => theme.value === 'dark')
  
  // Actions
  async function loadPreferences() {
    try {
      const response = await axios.get('/api/v1/user/preferences/')
      applyPreferences(response.data)
    } catch (error) {
      // Use defaults
      console.log('Using default preferences')
    }
  }
  
  async function savePreferences(data: Record<string, any>) {
    try {
      await axios.put('/api/v1/user/preferences/', data)
      applyPreferences(data)
    } catch (error) {
      console.error('Failed to save preferences:', error)
    }
  }
  
  function setTheme(newTheme: 'light' | 'dark') {
    theme.value = newTheme
    applyTheme()
    savePreferences({ theme: newTheme })
  }
  
  function applyTheme() {
    const html = document.documentElement
    html.setAttribute('data-theme', theme.value)
  }
  
  function applyPreferences(data: Record<string, any>) {
    if (data.theme) theme.value = data.theme
    if (data.language) language.value = data.language
    if (data.timezone) timezone.value = data.timezone
    if (data.date_format) dateFormat.value = data.date_format
    if (data.time_format) timeFormat.value = data.time_format
    
    applyTheme()
  }
  
  return {
    // State
    theme,
    language,
    timezone,
    dateFormat,
    timeFormat,
    // Getters
    isDark,
    // Actions
    loadPreferences,
    savePreferences,
    setTheme
  }
})
```

---

### CSS Variables for Theming

```css
/* frontend/src/styles/variables.css */

/* Light Theme Variables */
:root {
  /* Colors - Nature-inspired */
  --color-primary: #2563eb;
  --color-secondary: #64748b;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  
  /* Backgrounds */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #f1f5f9;
  
  /* Text */
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-tertiary: #94a3b8;
  
  /* Borders */
  --border-color: #e2e8f0;
  --border-radius: 8px;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
}

/* Dark Theme Variables */
[data-theme="dark"] {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --bg-tertiary: #334155;
  
  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --text-tertiary: #94a3b8;
  
  --border-color: #334155;
}

/* Mobile Breakpoint */
@media (max-width: 768px) {
  :root {
    --spacing-md: 12px;
    --spacing-lg: 16px;
  }
}
```

---

### Responsive Layout: Different Mobile vs Web

```vue
<!-- frontend/src/components/layouts/AppLayout.vue -->
<template>
  <!-- Desktop Layout -->
  <div class="desktop-container hidden lg:flex">
    <aside 
      class="w-64 bg-white shadow-lg"
      :class="{ 'hidden': preferences.sidebarCollapsed }"
    >
      <Sidebar />
    </aside>
    <main class="flex-1 p-6">
      <router-view />
    </main>
  </div>
  
  <!-- Mobile Layout (Completely different structure!) -->
  <div class="mobile-container lg:hidden">
    <header class="sticky top-0 bg-white shadow-sm z-50">
      <MobileHeader />
    </header>
    <main class="p-4 pb-20">
      <!-- Extra padding for bottom nav -->
      <router-view />
    </main>
    <nav class="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
      <MobileBottomNav />
    </nav>
  </div>
</template>

<script setup lang="ts">
import { useUserPreferencesStore } from '@/stores/userPreferences'
import Sidebar from './Sidebar.vue'
import MobileHeader from './mobile/MobileHeader.vue'
import MobileBottomNav from './mobile/MobileBottomNav.vue'

const preferences = useUserPreferencesStore()
</script>

<style scoped>
.desktop-container {
  min-height: 100vh;
  display: flex;
}

.mobile-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
```

---

### Mobile Layout Components (Separate from Web)

```vue
<!-- frontend/src/components/layouts/mobile/MobileBottomNav.vue -->
<template>
  <nav class="flex justify-around items-center h-16 bg-white border-t">
    <router-link 
      to="/" 
      class="flex flex-col items-center"
      :class="$route.path === '/' ? 'text-blue-600' : 'text-gray-500'"
    >
      <HomeIcon class="w-6 h-6" />
      <span class="text-xs">Home</span>
    </router-link>
    
    <router-link 
      to="/species" 
      class="flex flex-col items-center"
      :class="$route.path === '/species' ? 'text-blue-600' : 'text-gray-500'"
    >
      <BirdIcon class="w-6 h-6" />
      <span class="text-xs">Species</span>
    </router-link>
    
    <router-link 
      to="/census" 
      class="flex flex-col items-center"
      :class="$route.path === '/census' ? 'text-blue-600' : 'text-gray-500'"
    >
      <CensusIcon class="w-6 h-6" />
      <span class="text-xs">Census</span>
    </router-link>
    
    <router-link 
      to="/profile" 
      class="flex flex-col items-center"
      :class="$route.path === '/profile' ? 'text-blue-600' : 'text-gray-500'"
    >
      <UserIcon class="w-6 h-6" />
      <span class="text-xs">Profile</span>
    </router-link>
  </nav>
</template>

<script setup lang="ts">
import { HomeIcon, BirdIcon, CensusIcon, UserIcon } from '@heroicons/vue/24/outline'
</script>
```

**Key Point**: Mobile has BOTTOM NAV, Desktop has SIDEBAR. Different layouts!

---

### Composable for Time Zone Formatting

```typescript
// frontend/src/utils/timezone.ts
import { DateTime } from 'luxon'

export function formatDateTime(
  dateTimeString: string,
  userTimezone: string,
  format: 'full' | 'date' | 'time' = 'full'
): string {
  const dt = DateTime.fromISO(dateTimeString, { zone: 'utc' })
  const localDt = dt.setZone(userTimezone)
  
  switch (format) {
    case 'date':
      return localDt.toFormat('yyyy-MM-dd')
    case 'time':
      return localDt.toFormat('HH:mm')
    default:
      return localDt.toFormat('yyyy-MM-dd HH:mm')
  }
}

export function getCurrentTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}
```

---

## Part 3: Component Example with All Variables

```vue
<!-- frontend/src/views/species/SpeciesList.vue -->
<template>
  <!-- Responsive: Different for mobile vs desktop -->
  <div class="species-container">
    <!-- Web Layout -->
    <div class="desktop-view hidden lg:block">
      <h1 class="text-4xl font-bold mb-8">{{ $t('species.title') }}</h1>
      <div class="grid grid-cols-3 gap-6">
        <SpeciesCard v-for="s in species" :key="s.id" :species="s" />
      </div>
    </div>
    
    <!-- Mobile Layout (Different structure!) -->
    <div class="mobile-view lg:hidden">
      <h1 class="text-2xl font-bold mb-4">{{ $t('species.title') }}</h1>
      <div class="space-y-4">
        <SpeciesCardMobile v-for="s in species" :key="s.id" :species="s" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserPreferencesStore } from '@/stores/userPreferences'
import { useSpecies } from '@/composables/useSpecies'
import { formatDateTime } from '@/utils/timezone'
import SpeciesCard from '@/components/species/SpeciesCard.vue'
import SpeciesCardMobile from '@/components/species/SpeciesCardMobile.vue'

const preferences = useUserPreferencesStore()
const { species, loading, error, fetchSpecies } = useSpecies()

onMounted(async () => {
  await preferences.loadPreferences()
  await fetchSpecies()
})
</script>
```

---

## Complete Architecture Summary

### Backend Variables (Stored in Database):
✅ `UserPreferences.theme` - Light/Dark mode
✅ `UserPreferences.language` - i18n support
✅ `UserPreferences.timezone` - Time zone
✅ `UserPreferences.date_format` - Date display
✅ `UserPreferences.time_format` - 12h/24h

### Frontend Variables (CSS & State):
✅ CSS variables for theming
✅ Tailwind CSS for Cornell Lab aesthetic
✅ Pinia stores for state management
✅ Composables for reusable logic
✅ Different mobile vs desktop layouts

### Integration:
✅ API endpoint for preferences
✅ Auto-load preferences on login
✅ Apply theme on app load
✅ Format dates/times by timezone
✅ Translate text by language

**This architecture includes ALL the variables we discussed!**

