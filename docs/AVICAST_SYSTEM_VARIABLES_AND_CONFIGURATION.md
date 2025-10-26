# AVITRACK System Variables & Configuration Specification

> **Purpose**: Define all system-level variables and configurations to support multi-language, theming, time zones, and user preferences

---

## Overview

AVITRACK requires comprehensive configuration management to support:
1. **Internationalization (i18n)** - Multi-language support
2. **Theme Management** - Light/Dark mode
3. **Time Zone Management** - User-specific time zones
4. **UI Customization** - User preferences and accessibility
5. **Regional Settings** - Date formats, number formats, units

---

## 1. Internationalization (i18n) Variables

### 1.1 Supported Languages

```javascript
// Target languages for AVITRACK
const SUPPORTED_LANGUAGES = {
  'en': 'English',
  'tl': 'Tagalog (Filipino)',
  'es': 'Spanish',
  'zh': 'Chinese',
  // Add more as needed
};
```

### 1.2 Language Configuration Model

```python
# Django Model
class UserPreferences(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    language = models.CharField(max_length=10, default='en', choices=SUPPORTED_LANGUAGES)
    timezone = models.CharField(max_length=50, default='UTC')
    theme = models.CharField(max_length=10, choices=[('light', 'Light'), ('dark', 'Dark')], default='light')
    date_format = models.CharField(max_length=20, default='YYYY-MM-DD')
    number_format = models.CharField(max_length=20, default='en-US')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
```

### 1.3 Translation Files Structure

```
backend/
└── locale/
    ├── en/
    │   ├── LC_MESSAGES/
    │   │   ├── django.po
    │   │   └── django.mo
    ├── tl/
    │   ├── LC_MESSAGES/
    │   │   ├── django.po
    │   │   └── django.mo
    └── es/
        └── LC_MESSAGES/
            ├── django.po
            └── django.mo

frontend/
└── src/
    └── locales/
        ├── en.json       # English translations
        ├── tl.json       # Tagalog translations
        └── es.json       # Spanish translations
```

### 1.4 Django Settings for i18n

```python
# backend/avitrack/settings.py

# Internationalization
LANGUAGE_CODE = 'en'
USE_I18N = True
USE_L10N = True
USE_TZ = True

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
    # ... other middleware
]
```

### 1.5 Vue i18n Configuration

```javascript
// frontend/src/i18n/index.js
import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import tl from './locales/tl.json'
import es from './locales/es.json'

const i18n = createI18n({
  locale: localStorage.getItem('locale') || 'en',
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

## 2. Theme Management (Light/Dark Mode)

### 2.1 CSS Variables for Theming

```css
/* frontend/src/assets/styles/themes.css */

/* Light Theme (Default) */
:root {
  /* Colors */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-secondary: #64748b;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --color-info: #06b6d4;
  
  /* Background Colors */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #f1f5f9;
  
  /* Text Colors */
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-tertiary: #94a3b8;
  
  /* Border Colors */
  --border-color: #e2e8f0;
  --border-color-hover: #cbd5e1;
  
  /* Card Styles */
  --card-bg: #ffffff;
  --card-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  --card-shadow-hover: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  /* Input Styles */
  --input-bg: #ffffff;
  --input-border: #d1d5db;
  --input-border-focus: #2563eb;
  
  /* Table Styles */
  --table-header-bg: #f8fafc;
  --table-row-hover: #f1f5f9;
  
  /* Sidebar/Navigation */
  --sidebar-bg: #1e293b;
  --sidebar-text: #ffffff;
  --sidebar-text-hover: #f1f5f9;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
}

/* Dark Theme */
[data-theme="dark"] {
  /* Colors */
  --color-primary: #3b82f6;
  --color-primary-hover: #2563eb;
  --color-secondary: #64748b;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --color-info: #06b6d4;
  
  /* Background Colors */
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --bg-tertiary: #334155;
  
  /* Text Colors */
  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --text-tertiary: #94a3b8;
  
  /* Border Colors */
  --border-color: #334155;
  --border-color-hover: #475569;
  
  /* Card Styles */
  --card-bg: #1e293b;
  --card-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  --card-shadow-hover: 0 4px 6px rgba(0, 0, 0, 0.3);
  
  /* Input Styles */
  --input-bg: #1e293b;
  --input-border: #475569;
  --input-border-focus: #3b82f6;
  
  /* Table Styles */
  --table-header-bg: #1e293b;
  --table-row-hover: #334155;
  
  /* Sidebar/Navigation */
  --sidebar-bg: #0f172a;
  --sidebar-text: #cbd5e1;
  --sidebar-text-hover: #ffffff;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.5);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.5);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
}
```

### 2.2 Theme Management Store (Pinia)

```javascript
// frontend/src/stores/themeStore.js
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme: localStorage.getItem('theme') || 'light',
    availableThemes: ['light', 'dark', 'auto']
  }),

  getters: {
    isDark: (state) => state.theme === 'dark',
    currentTheme: (state) => state.theme
  },

  actions: {
    setTheme(theme) {
      this.theme = theme
      localStorage.setItem('theme', theme)
      this.applyTheme()
    },

    applyTheme() {
      const root = document.documentElement
      if (this.theme === 'dark') {
        root.setAttribute('data-theme', 'dark')
      } else {
        root.setAttribute('data-theme', 'light')
      }
    },

    toggleTheme() {
      this.setTheme(this.isDark ? 'light' : 'dark')
    }
  }
})
```

### 2.3 Theme Toggle Component

```vue
<!-- frontend/src/components/ThemeToggle.vue -->
<template>
  <button @click="toggleTheme" class="theme-toggle">
    <SunIcon v-if="themeStore.isDark" />
    <MoonIcon v-else />
  </button>
</template>

<script setup>
import { useThemeStore } from '@/stores/themeStore'
import SunIcon from '@/components/icons/SunIcon.vue'
import MoonIcon from '@/components/icons/MoonIcon.vue'

const themeStore = useThemeStore()

const toggleTheme = () => {
  themeStore.toggleTheme()
}
</script>
```

---

## 3. Time Zone Management

### 3.1 Time Zone Model Addition

```python
# apps/users/models.py
from django.db import models
from timezone_field import TimeZoneField

class UserPreferences(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    timezone = TimeZoneField(default='UTC')
    
    def get_local_time(self, utc_datetime):
        """Convert UTC to user's local time"""
        return utc_datetime.astimezone(self.timezone)
```

### 3.2 Django Settings for Time Zones

```python
# backend/avitrack/settings.py
import zoneinfo

TIME_ZONE = 'UTC'
USE_TZ = True

# Time zone choices
TIME_ZONE_CHOICES = [
    ('UTC', 'UTC'),
    ('Asia/Manila', 'Manila (Philippines)'),
    ('Asia/Singapore', 'Singapore'),
    ('America/New_York', 'New York'),
    ('America/Los_Angeles', 'Los Angeles'),
    ('Europe/London', 'London'),
    ('Europe/Paris', 'Paris'),
    # Add more as needed
]
```

### 3.3 Frontend Time Zone Handling

```javascript
// frontend/src/utils/timezone.js
import { DateTime } from 'luxon'

export function formatDateTime(dateTimeString, userTimezone = 'UTC', format = 'full') {
  const dt = DateTime.fromISO(dateTimeString, { zone: 'utc' })
  const localDt = dt.setZone(userTimezone)
  
  return localDt.toFormat(format)
}

export function getCurrentTimezone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}
```

---

## 4. User Preferences Store

### 4.1 Complete User Preferences Model

```python
# apps/users/models.py

class UserPreferences(models.Model):
    """Store user-specific UI and system preferences"""
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preferences')
    
    # Language & Regional Settings
    language = models.CharField(max_length=10, default='en', choices=LANGUAGE_CHOICES)
    timezone = models.CharField(max_length=50, default='UTC')
    date_format = models.CharField(max_length=20, default='YYYY-MM-DD', choices=[
        ('YYYY-MM-DD', 'YYYY-MM-DD'),
        ('MM/DD/YYYY', 'MM/DD/YYYY'),
        ('DD/MM/YYYY', 'DD/MM/YYYY'),
        ('DD-MM-YYYY', 'DD-MM-YYYY'),
    ])
    time_format = models.CharField(max_length=10, default='24', choices=[('24', '24h'), ('12', '12h')])
    
    # Theme & UI
    theme = models.CharField(max_length=10, default='light', choices=[
        ('light', 'Light'),
        ('dark', 'Dark'),
        ('auto', 'System Auto'),
    ])
    
    # Accessibility
    font_size = models.CharField(max_length=20, default='medium', choices=[
        ('small', 'Small'),
        ('medium', 'Medium'),
        ('large', 'Large'),
        ('extra-large', 'Extra Large'),
    ])
    high_contrast = models.BooleanField(default=False)
    animations_enabled = models.BooleanField(default=True)
    
    # UI Preferences
    sidebar_collapsed = models.BooleanField(default=False)
    compact_mode = models.BooleanField(default=False)
    items_per_page = models.IntegerField(default=25)
    
    # Notifications
    email_notifications = models.BooleanField(default=True)
    push_notifications = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'users_preferences'
        verbose_name = 'User Preferences'
        verbose_name_plural = 'User Preferences'
    
    def __str__(self):
        return f"{self.user} - Preferences"
```

### 4.2 Frontend User Preferences Store

```javascript
// frontend/src/stores/userPreferencesStore.js
import { defineStore } from 'pinia'
import axios from 'axios'

export const useUserPreferencesStore = defineStore('userPreferences', {
  state: () => ({
    language: 'en',
    timezone: 'UTC',
    theme: 'light',
    dateFormat: 'YYYY-MM-DD',
    timeFormat: '24',
    fontSize: 'medium',
    highContrast: false,
    animationsEnabled: true,
    sidebarCollapsed: false,
    itemsPerPage: 25,
  }),

  getters: {
    locale: (state) => state.language,
    is24HourFormat: (state) => state.timeFormat === '24'
  },

  actions: {
    async loadPreferences() {
      try {
        const response = await axios.get('/api/v1/user/preferences/')
        this.updatePreferences(response.data)
      } catch (error) {
        console.error('Failed to load preferences:', error)
      }
    },

    async savePreferences() {
      try {
        await axios.put('/api/v1/user/preferences/', {
          language: this.language,
          timezone: this.timezone,
          theme: this.theme,
          date_format: this.dateFormat,
          time_format: this.timeFormat,
          font_size: this.fontSize,
          high_contrast: this.highContrast,
          animations_enabled: this.animationsEnabled,
          sidebar_collapsed: this.sidebarCollapsed,
          items_per_page: this.itemsPerPage,
        })
      } catch (error) {
        console.error('Failed to save preferences:', error)
      }
    },

    updatePreferences(preferences) {
      this.language = preferences.language
      this.timezone = preferences.timezone
      this.theme = preferences.theme
      this.dateFormat = preferences.date_format
      this.timeFormat = preferences.time_format
      this.fontSize = preferences.font_size
      this.highContrast = preferences.high_contrast
      this.animationsEnabled = preferences.animations_enabled
      this.sidebarCollapsed = preferences.sidebar_collapsed
      this.itemsPerPage = preferences.items_per_page
    }
  }
})
```

---

## 5. Additional System Variables

### 5.1 Font Size Variables

```css
/* frontend/src/assets/styles/fonts.css */

/* Font sizes based on user preference */
[data-font-size="small"] {
  --font-size-base: 14px;
  --font-size-sm: 12px;
  --font-size-lg: 16px;
  --font-size-xl: 18px;
  --font-size-2xl: 20px;
}

[data-font-size="medium"] {
  --font-size-base: 16px;
  --font-size-sm: 14px;
  --font-size-lg: 18px;
  --font-size-xl: 20px;
  --font-size-2xl: 24px;
}

[data-font-size="large"] {
  --font-size-base: 18px;
  --font-size-sm: 16px;
  --font-size-lg: 20px;
  --font-size-xl: 22px;
  --font-size-2xl: 28px;
}

[data-font-size="extra-large"] {
  --font-size-base: 20px;
  --font-size-sm: 18px;
  --font-size-lg: 22px;
  --font-size-xl: 24px;
  --font-size-2xl: 32px;
}
```

### 5.2 High Contrast Mode

```css
/* frontend/src/assets/styles/accessibility.css */

[data-contrast="high"] {
  --color-primary: #0052cc;
  --color-primary-hover: #003d99;
  --border-color: #000000;
  --text-primary: #000000;
  --bg-primary: #ffffff;
  
  /* Bold borders for better visibility */
  border-width: 2px;
  
  /* Larger tap targets */
  min-height: 44px;
  min-width: 44px;
}
```

### 5.3 Animation Control

```css
/* frontend/src/assets/styles/animations.css */

[data-animations="disabled"] * {
  animation-duration: 0s !important;
  transition-duration: 0s !important;
}

[data-animations="enabled"] {
  --animation-speed: 0.3s;
  --transition-speed: 0.2s;
}
```

### 5.4 Compact Mode

```css
/* frontend/src/assets/styles/compact.css */

[data-mode="compact"] {
  --spacing-sm: 4px;
  --spacing-md: 8px;
  --spacing-lg: 12px;
  --spacing-xl: 16px;
  
  --padding-sm: 4px;
  --padding-md: 8px;
  --padding-lg: 12px;
  
  /* Smaller component heights */
  --button-height: 32px;
  --input-height: 32px;
}
```

---

## 6. System Configuration API

### 6.1 API Endpoints

```python
# apps/users/api_views.py

from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

class UserPreferencesViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserPreferencesSerializer
    
    def get_queryset(self):
        return UserPreferences.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['get', 'put'])
    def preferences(self, request):
        """Get or update user preferences"""
        prefs, created = UserPreferences.objects.get_or_create(user=request.user)
        
        if request.method == 'PUT':
            serializer = self.get_serializer(prefs, data=request.data)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data)
        
        serializer = self.get_serializer(prefs)
        return Response(serializer.data)
```

### 6.2 Serializer

```python
# apps/users/serializers.py

class UserPreferencesSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserPreferences
        fields = [
            'language',
            'timezone',
            'theme',
            'date_format',
            'time_format',
            'font_size',
            'high_contrast',
            'animations_enabled',
            'sidebar_collapsed',
            'items_per_page',
        ]
```

---

## 7. Summary of Required Variables

### Backend Variables (Django Settings)
1. **LANGUAGE_CODE** - Default language
2. **LANGUAGES** - Supported languages list
3. **TIME_ZONE** - Default timezone
4. **USE_I18N** - Internationalization flag
5. **USE_L10N** - Localization flag
6. **USE_TZ** - Timezone support flag
7. **LOCALE_PATHS** - Translation file locations

### Frontend Variables (CSS & JavaScript)
1. **Theme Variables** - All color, background, text, border colors
2. **Font Size Variables** - Multiple font size scales
3. **Spacing Variables** - Padding, margin, gaps
4. **Shadow Variables** - Different shadow levels
5. **Animation Variables** - Transition speeds
6. **Component Variables** - Heights, widths, borders

### User Preference Variables
1. **language** - Selected language
2. **timezone** - User's timezone
3. **theme** - light/dark/auto
4. **date_format** - Date display format
5. **time_format** - 12h/24h format
6. **font_size** - Text size preference
7. **high_contrast** - Accessibility mode
8. **animations_enabled** - Animation toggle
9. **sidebar_collapsed** - UI state
10. **items_per_page** - Pagination preference

---

## Implementation Priority

### Phase 1: Core Foundation
1. ✅ User Preferences Model
2. ✅ CSS Variables for Theme
3. ✅ Language switching
4. ✅ Timezone handling

### Phase 2: UI Enhancement
1. Theme toggle component
2. Font size controls
3. Compact mode
4. Animation controls

### Phase 3: Accessibility
1. High contrast mode
2. Keyboard navigation
3. Screen reader support
4. Focus indicators

### Phase 4: Advanced
1. Custom color themes
2. Advanced timezone features
3. Data export formats
4. Regional settings

---

**Ready to implement these configurations into the AVITRACK system!**

