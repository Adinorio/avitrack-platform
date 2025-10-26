# Complete Early Implementation Checklist for AVITRACK

> **Goal**: Set up ALL critical foundation variables NOW to avoid painful refactoring later

---

## 🎯 What You Already Listed ✅

### 1. ✅ Text Variables (i18n)
- Language switching infrastructure
- Translation file structure
- Vue i18n setup
- Django i18n middleware

### 2. ✅ Light Mode & Dark Mode
- CSS variables for both themes
- Theme switching logic
- `[data-theme="dark"]` attribute system

### 3. ✅ Color Configurations
- Theme-aware color system
- CSS custom properties
- Color naming conventions

### 4. ✅ Fonts Configuration
- Font size system (small/medium/large/extra-large)
- Font family choices
- Typography scale

### 5. ✅ Mobile Support Layout
- Responsive breakpoints
- Mobile-first approach
- Different navigation patterns (sidebar vs bottom nav)

### 6. ✅ Basic Clean System Architecture
- Model → Serializer → Service → View separation
- Clean code structure
- File organization

### 7. ✅ Reusability of Components
- Common component library
- Shared utilities
- Composable functions

### 8. ✅ Refactor & Maintainability
- Code documentation standards
- Testing structure
- Git workflow

### 9. **Navigation Architecture** 🆕 CRITICAL
**Why**: Foundation for user experience. Hard to change layout later.

**Design Decision**: Based on Cornell Lab aesthetic ([allaboutbirds.org](https://www.allaboutbirds.org/))

// DESKTOP LAYOUT (Collapsed Sidebar - Default)
┌──────────────────────────────────────────────────────────────┐
│            TOP NAV BAR (ALWAYS VISIBLE)                      │
│ [Logo] Species | Sites | Census | Analytics  [Profile▼]  [📋]│
│                              ↑ toggle sidebar ↑              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Main Content Area (full width)                             │
│  ┌──────────────────────────────────────────────┐          │
│  │                                              │          │
│  │  [Content]                                   │ [▶]     │
│  │                                              │ Collapsed│
│  │                                              │ Sidebar  │
│  └──────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘

// DESKTOP LAYOUT (Expanded Sidebar)
┌──────────────────────────────────────────────────────────────┐
│            TOP NAV BAR (ALWAYS VISIBLE)                      │
│ [Logo] Species | Sites | Census | Analytics  [Profile▼]  [📋]│
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Main Content          │  Right Sidebar                    │
│  ┌───────────────────┐ │  ┌─────────────────┐             │
│  │ [Content]         │ │  │ Filters         │             │
│  │                   │ │  │ Quick Actions   │             │
│  │                   │ │  │ Recent Items    │             │
│  │                   │ │  │ [📍 Toggle: ▽]  │             │
│  └───────────────────┘ │  └─────────────────┘             │
└──────────────────────────────────────────────────────────────┘

// MOBILE LAYOUT (Default - No Sidebar)
┌──────────────────────────────┐
│ [☰] AVITRACK         [👤][📋]│ ← Top Nav (compact)
├──────────────────────────────┤
│                              │
│  Main Content                │
│  ┌──────────────────────┐    │
│  │                      │    │
│  │  [Content]           │    │
│  │                      │    │
│  └──────────────────────┘    │
│                              │
├──────────────────────────────┤
│ Home │ Species │ Census │ 📊│ ← Bottom Nav
└──────────────────────────────┘

// MOBILE LAYOUT (Sidebar Open - Modal Drawer)
┌──────────────────────────────┐
│ [☰] AVITRACK         [👤][📋]│
├──────────────────────────────┤
│ ┌──────────────────────────┐ │ ← Dark Overlay
│ │ ┌──────────────────────┐ │ │
│ │ │  RIGHT SIDEBAR       │ │ │ ← Slides in from right
│ │ │                      │ │ │
│ │ │  Filters            │ │ │
│ │ │  Quick Actions      │ │ │
│ │ │  Recent Items       │ │ │
│ │ │                      │ │ │
│ │ │  [← Close Button]   │ │ │
│ │ └──────────────────────┘ │ │
│ └──────────────────────────┘ │
├──────────────────────────────┤
│ Home │ Species │ Census │ 📊│
└──────────────────────────────┘
```

**Navigation Types**:

1. **Desktop Navigation** (Cornell Lab style)
   - ✅ **Top horizontal bar ALWAYS VISIBLE** (main navigation)
   - ✅ Right-aligned user menu/profile dropdown
   - ✅ **Right sidebar - COLLAPSIBLE** (collapsed by default)
     - Toggle button to show/hide
     - Shows filters, quick actions, contextual tools
     - User preference: remember collapsed/expanded state
   
2. **Mobile Navigation**
   - Hamburger menu (top-left) - expands to full menu
   - Bottom navigation bar (thumb-friendly) for quick access
   - ✅ **Right sidebar as slide-out drawer/modal**
     - Tappable button to open (similar to desktop toggle)
     - Slides in from right as modal overlay
     - Same content as desktop (filters, quick actions)
     - Can swipe to close
     - Dark overlay background

```typescript
// Week 1: Navigation structure
// Using Cornell Lab aesthetic

interface NavItem {
  label: string
  icon: string
  path: string
  badge?: number  // e.g., "New notifications: 3"
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Species', icon: 'BirdIcon', path: '/species' },
  { label: 'Sites', icon: 'MapIcon', path: '/sites' },
  { label: 'Census', icon: 'ClipboardIcon', path: '/census' },
  { label: 'Image Processing', icon: 'CameraIcon', path: '/image-processing' },
  { label: 'Analytics', icon: 'ChartIcon', path: '/analytics' },
]

const USER_MENU_ITEMS = [
  { label: 'Profile', path: '/profile' },
  { label: 'Settings', path: '/settings' },
  { label: 'Logout', action: 'logout' },
]

// Sidebar state (stored in UserPreferences)
interface SidebarState {
  isCollapsed: boolean  // Default: true (collapsed)
  position: 'right'     // Always right side
}

// Implementation
<template>
  <div class="app-layout">
    <!-- TOP NAV BAR - ALWAYS VISIBLE -->
    <header class="top-navbar">
      <div class="navbar-left">
        <img src="/logo.png" class="logo" />
        <nav class="nav-items">
          <router-link to="/species">Species</router-link>
          <router-link to="/sites">Sites</router-link>
          <router-link to="/census">Census</router-link>
          <router-link to="/analytics">Analytics</router-link>
        </nav>
      </div>
      <div class="navbar-right">
        <button @click="toggleSidebar" class="sidebar-toggle">
          {{ isSidebarExpanded ? '❌' : '📋' }}
        </button>
        <UserMenu />
      </div>
    </header>

    <!-- MAIN CONTENT AREA -->
    <main :class="['main-content', { 'sidebar-expanded': isSidebarExpanded }]">
      <!-- Content -->
      <div class="content-area">
        <router-view />
      </div>

      <!-- RIGHT SIDEBAR (COLLAPSIBLE) -->
      <aside 
        v-if="isSidebarExpanded" 
        class="right-sidebar"
      >
        <h3>Filters</h3>
        <!-- Filters component -->
        
        <h3>Quick Actions</h3>
        <!-- Quick actions component -->
        
        <button @click="toggleSidebar" class="collapse-btn">
          Collapse →
        </button>
      </aside>
    </main>
  </div>
</template>

<style scoped>
.top-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: white;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  z-index: 1000;
}

.main-content {
  margin-top: 60px;
  display: grid;
  grid-template-columns: 1fr;
  min-height: calc(100vh - 60px);
}

.main-content.sidebar-expanded {
  grid-template-columns: 1fr 300px;
}

.right-sidebar {
  background: #f8fafc;
  border-left: 1px solid #e2e8f0;
  padding: 20px;
}

/* Collapsed state shows thin toggle button */
.right-sidebar[data-collapsed="true"] {
  width: 40px;
  padding: 0;
}

/* MOBILE SIDEBAR AS DRAWER */
@media (max-width: 768px) {
  /* Hide regular sidebar on mobile */
  .right-sidebar {
    display: none;
  }
  
  /* Drawer overlay */
  .sidebar-drawer-overlay {
    position: fixed;
    top: 60px;
    left: 0;
    right: 0;
    bottom: 60px;
    background: rgba(0, 0, 0, 0.5);
    z-index: 9998;
  }
  
  /* Drawer slides in from right */
  .sidebar-drawer {
    position: fixed;
    top: 60px;
    right: 0;
    bottom: 60px;
    width: 280px;
    background: white;
    z-index: 9999;
    transform: translateX(100%);
    transition: transform 0.3s ease;
  }
  
  .sidebar-drawer.is-open {
    transform: translateX(0);
  }
  
  /* Close button */
  .sidebar-drawer .close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    background: transparent;
    border: none;
    font-size: 24px;
    cursor: pointer;
  }
  
  /* Swipe to close gesture */
  .sidebar-drawer {
    touch-action: pan-y;
  }
}
</style>

<script setup>
import { ref, computed } from 'vue'
import { useUserPreferencesStore } from '@/stores/userPreferences'

const preferencesStore = useUserPreferencesStore()
const isSidebarExpanded = ref(preferencesStore.sidebarCollapsed === false)

const toggleSidebar = () => {
  isSidebarExpanded.value = !isSidebarExpanded.value
  preferencesStore.sidebarCollapsed = !isSidebarExpanded.value
  preferencesStore.savePreferences()
}

// Mobile drawer specific
const isDrawerOpen = ref(false)

const openDrawer = () => {
  isDrawerOpen.value = true
  document.body.style.overflow = 'hidden' // Prevent scroll
}

const closeDrawer = () => {
  isDrawerOpen.value = false
  document.body.style.overflow = '' // Restore scroll
}

// Close drawer when clicking overlay
const handleOverlayClick = (event) => {
  if (event.target.classList.contains('sidebar-drawer-overlay')) {
    closeDrawer()
  }
}

// Swipe to close on mobile
const handleTouchStart = (e) => {
  // Implementation for swipe gesture
}
</script>

<!-- Add drawer for mobile -->
<div 
  v-if="isDrawerOpen" 
  class="sidebar-drawer-overlay"
  @click="handleOverlayClick"
  @touchstart="handleTouchStart"
>
  <aside class="sidebar-drawer is-open">
    <button @click="closeDrawer" class="close-btn">×</button>
    <h3>Filters</h3>
    <!-- Same content as desktop sidebar -->
    <h3>Quick Actions</h3>
    <!-- Same content as desktop sidebar -->
  </aside>
</div>
```

---

## 🔴 MISSING Critical Items You MUST Add Early

### 9. **UserPreferences Database Model** ⚠️ CRITICAL
**Why**: Once users exist, you CAN'T add this without data migration pain.

```python
# Add in Week 1 - BEFORE any users exist!
class UserPreferences(models.Model):
    user = models.OneToOneField(User)
    theme = models.CharField(max_length=10, default='light')
    language = models.CharField(max_length=10, default='en')
    language = models.CharField(max_length=10, default='en')
    timezone = models.CharField(max_length=50, default='Asia/Manila')
    date_format = models.CharField(max_length=20, default='YYYY-MM-DD')
    time_format = models.CharField(max_length=10, default='24')
    font_size = models.CharField(max_length=20, default='medium')
    sidebar_collapsed = models.BooleanField(default=False)
    items_per_page = models.IntegerField(default=25)
```

### 10. **API Endpoint Structure** 
**Why**: Easier to scaffold endpoints early than add later.

```python
# Week 1: Add this structure (even if unused initially)
urlpatterns = [
    path('api/v1/users/preferences/', UserPreferencesViewSet.as_view()),
    path('api/v1/species/', SpeciesViewSet.as_view()),
    # ... other endpoints
]
```

### 11. **State Management Store Setup** (Pinia)
**Why**: Centralized state from day 1.

```typescript
// Week 1: Set up stores structure
stores/
├── authStore.ts        // Authentication state
├── userPreferencesStore.ts  // User preferences
├── themeStore.ts       // Theme management
└── speciesStore.ts     // Data caching
```

### 12. **JWT Authentication Infrastructure**
**Why**: Foundation for all protected routes.

```python
# Week 1: Set up JWT utilities
# apps/users/utils/auth.py
def generate_jwt_token(user):
    # Implementation
    pass

def validate_jwt_token(token):
    # Implementation
    pass
```

### 13. **Role-Based Access Control (RBAC)**
**Why**: Security from day 1.

```python
# Week 1: Decorators and middleware
# apps/common/permissions.py
@permission_required('can_view_species')
def species_list(request):
    pass
```

### 14. **Environment Variables Structure**
**Why**: Secrets and config management.

```bash
# .env file structure (Week 1)
SECRET_KEY=
DEBUG=True
DATABASE_URL=
JWT_SECRET_KEY=
CORS_ALLOWED_ORIGINS=
```

### 15. **CORS Configuration**
**Why**: Frontend-backend communication.

```python
# settings.py (Week 1)
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",  # Vue dev
    "http://localhost:3000",  # Alternative
]

CORS_ALLOW_CREDENTIALS = True
```

### 16. **Error Handling Patterns**
**Why**: Consistent error responses.

```typescript
// Frontend: Global error handler
// Week 1: Set up interceptors

axios.interceptors.response.use(
  response => response,
  error => {
    // Handle 401, 403, 500, etc.
    // Redirect to login if needed
  }
);
```

### 17. **Loading States Pattern**
**Why**: Better UX from day 1.

```vue
<!-- Week 1: Consistent loading pattern -->
<template>
  <div v-if="loading">Loading...</div>
  <div v-else-if="error">{{ error }}</div>
  <div v-else><!-- Content --></div>
</template>
```

### 18. **Form Validation Setup**
**Why**: Data quality from start.

```typescript
// Week 1: VeeValidate or similar
import { useForm } from 'vee-validate'
import * as yup from 'yup'

const validationSchema = yup.object({
  species_name: yup.string().required(),
  scientific_name: yup.string().required(),
})
```

### 19. **Media File Handling Configuration**
**Why**: Image uploads need structure.

```python
# settings.py (Week 1)
MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')

# Image upload directories
IMAGE_UPLOAD_PATH = 'species_images/'
SITE_IMAGE_PATH = 'site_images/'
AI_PROCESSED_PATH = 'ai_processed/'
```

### 20. **API Versioning Structure**
**Why**: Future compatibility.

```python
# urls.py (Week 1)
urlpatterns = [
    path('api/v1/', include('api.v1.urls')),
    # Later: path('api/v2/', include('api.v2.urls')),
]
```

### 21. **Database Indexes** (On Foreign Keys)
**Why**: Query performance.

```python
# models.py (Week 1)
class Species(models.Model):
    # Add indexes early
    class Meta:
        indexes = [
            models.Index(fields=['family']),
            models.Index(fields=['iucn_status']),
        ]
```

### 22. **Audit Logging Fields**
**Why**: Track all changes.

```python
# Base model class (Week 1)
class TimestampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    
    class Meta:
        abstract = True

# Inherit in all models
class Species(TimestampedModel):
    # ...
```

### 23. **Time Zone Handling**
**Why**: DateTime consistency.

```python
# settings.py (Week 1)
TIME_ZONE = 'Asia/Manila'
USE_TZ = True

# Utils (Week 1)
from django.utils import timezone

def get_local_time(utc_datetime, user_timezone):
    return utc_datetime.astimezone(user_timezone)
```

### 24. **API Serializer Structure**
**Why**: Consistent data transformation.

```python
# Week 1: Base serializers
class BaseSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(read_only=True)
    updated_at = serializers.DateTimeField(read_only=True)
    
    class Meta:
        abstract = True
```

### 25. **Testing Infrastructure**
**Why**: Quality assurance from start.

```bash
# Week 1: Set up testing
tests/
├── conftest.py      # Pytest config
├── test_models.py
├── test_api.py
└── test_services.py
```

### 26. **Image Optimization Settings**
**Why**: Fast page loads.

```python
# Week 1: Settings for Pillow
# For species images, site photos, AI-processed images

IMAGE_MAX_WIDTH = 1920
IMAGE_MAX_HEIGHT = 1080
IMAGE_QUALITY = 85  # JPEG quality
```

### 27. **Pagination Configuration**
**Why**: Performance on large datasets.

```python
# Week 1: Global pagination
REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 25
}
```

### 28. **Soft Delete Pattern**
**Why**: Data preservation.

```python
# Week 1: Base model
class SoftDeleteModel(models.Model):
    is_archived = models.BooleanField(default=False)
    
    def soft_delete(self):
        self.is_archived = True
        self.save()
    
    class Meta:
        abstract = True
```

### 29. **Seed Data Scripts**
**Why**: Development environment setup.

```python
# Week 1: fixtures/seed_data.py
def create_test_species():
    # For development/testing
    pass
```

### 30. **Snackbars/Toast Notification System** ⚠️ CRITICAL
**Why**: User feedback for all actions (create, update, delete, errors).

```typescript
// Frontend: Week 1 - Global notification system
// Using Element Plus ElMessage (appears as snackbar/toast at top/bottom)

// Positioning options:
// - Top (default): Good for desktop
// - Bottom: Material Design style, better for mobile

// Example notifications (snackbars):
- "Species created successfully!" ✅ (bottom snackbar)
- "Failed to save census data" ❌ (top toast)
- "Image uploaded successfully" ✅
- "Permission denied" ⚠️

// Store in Pinia
export const useNotificationStore = defineStore('notification', {
  state: () => ({
    messages: []
  }),
  actions: {
    success(message) { 
      ElMessage.success({
        message,
        grouping: true,
        // Position: 'top' | 'center' | 'bottom'
        // Duration: 3000 (3 seconds)
      })
    },
    error(message) { 
      ElMessage.error({ message, duration: 0 }) // Stay until clicked
    },
    warning(message) { ElMessage.warning({ message }) },
    info(message) { ElMessage.info({ message }) }
  }
})

// Alternative: Custom snackbar component with bottom positioning
```

```vue
<!-- Custom Snackbar Component (if you want bottom positioning) -->
<template>
  <Transition name="snackbar">
    <div 
      v-if="visible" 
      class="snackbar"
      :class="snackbar.type"
    >
      <div class="snackbar-content">
        <Icon :name="iconName" />
        <span>{{ snackbar.message }}</span>
      </div>
      <button @click="close">×</button>
    </div>
  </Transition>
</template>

<style scoped>
.snackbar {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  min-width: 300px;
  padding: 14px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  z-index: 9999;
}

.snackbar.success {
  background: #10b981;
  color: white;
}

.snackbar.error {
  background: #ef4444;
  color: white;
}
</style>
```

```python
# Backend: Week 1 - Consistent error format
from rest_framework.response import Response
from rest_framework import status

# Error response structure
{
    "success": False,
    "message": "Species not found",
    "errors": {
        "species_id": ["Invalid species ID"]
    }
}

# Success response structure
{
    "success": True,
    "message": "Species created successfully",
    "data": {...}
}
```

### 31. **Error Variables & Constants**
**Why**: Consistent error messages across the app.

```python
# Week 1: Error constants
# apps/common/constants.py

class ErrorMessages:
    SPECIES_NOT_FOUND = "Species not found"
    PERMISSION_DENIED = "You don't have permission to perform this action"
    INVALID_DATA = "Invalid data provided"
    NETWORK_ERROR = "Network error. Please try again"
    SESSION_EXPIRED = "Your session has expired. Please login again"

class SuccessMessages:
    CREATED = "created successfully"
    UPDATED = "updated successfully"
    DELETED = "deleted successfully"
    ARCHIVED = "archived successfully"
```

```typescript
// Frontend: Week 1 - Error constants
// frontend/src/constants/errors.ts

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection',
  UNAUTHORIZED: 'You are not authorized to perform this action',
  NOT_FOUND: 'Resource not found',
  VALIDATION_ERROR: 'Please check your input',
  SESSION_EXPIRED: 'Session expired. Please login again',
} as const

export const SUCCESS_MESSAGES = {
  CREATED: 'created successfully',
  UPDATED: 'updated successfully',
  DELETED: 'deleted successfully',
  LOGGED_IN: 'Welcome back!',
  LOGGED_OUT: 'Logged out successfully',
} as const
```

### 32. **Global Exception Handler**
**Why**: Catch all errors consistently.

```python
# Week 1: Custom exception handler
# apps/common/exceptions.py

from rest_framework.views import exception_handler
from rest_framework.response import Response

def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)
    
    if response is not None:
        response.data = {
            'success': False,
            'message': str(exc),
            'errors': response.data
        }
    
    return response

# In settings.py
REST_FRAMEWORK = {
    'EXCEPTION_HANDLER': 'apps.common.exceptions.custom_exception_handler',
}
```

```typescript
// Frontend: Week 1 - Global error handler
// frontend/src/utils/errorHandler.ts

import { ElMessage } from 'element-plus'
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '@/constants'

export function handleSuccess(message: string) {
  ElMessage.success(message)
}

export function handleError(error: any) {
  let message = ERROR_MESSAGES.NETWORK_ERROR
  
  if (error.response) {
    // Server error
    message = error.response.data.message || ERROR_MESSAGES.NETWORK_ERROR
  } else if (error.request) {
    // Network error
    message = ERROR_MESSAGES.NETWORK_ERROR
  }
  
  ElMessage.error(message)
}
```

### 33. **Skeleton Loading Components** ⚠️ CRITICAL
**Why**: Better perceived performance. Shows content structure while loading.

```vue
<!-- Week 1: Skeleton components for better UX -->

<!-- Species List Skeleton -->
<template>
  <div v-if="loading" class="skeleton-container">
    <div class="skeleton-card" v-for="i in 6" :key="i">
      <div class="skeleton-image"></div>
      <div class="skeleton-content">
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-line skeleton-subtitle"></div>
        <div class="skeleton-line skeleton-text"></div>
      </div>
    </div>
  </div>
  <div v-else>
    <!-- Actual content -->
  </div>
</template>

<style scoped>
/* Skeleton animation */
@keyframes skeleton-loading {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

.skeleton-line {
  height: 16px;
  background: linear-gradient(
    90deg,
    #f0f0f0 0px,
    #f8f8f8 40px,
    #f0f0f0 80px
  );
  background-size: 600px;
  animation: skeleton-loading 1.5s infinite;
  border-radius: 4px;
  margin-bottom: 8px;
}

.skeleton-title {
  width: 60%;
  height: 24px;
}

.skeleton-subtitle {
  width: 40%;
  height: 20px;
}

.skeleton-text {
  width: 100%;
  height: 16px;
}

.skeleton-image {
  width: 100%;
  height: 200px;
  background: linear-gradient(
    90deg,
    #f0f0f0 0px,
    #f8f8f8 40px,
    #f0f0f0 80px
  );
  background-size: 600px;
  animation: skeleton-loading 1.5s infinite;
  border-radius: 8px;
}

/* Dark mode skeletons */
[data-theme="dark"] .skeleton-line,
[data-theme="dark"] .skeleton-image {
  background: linear-gradient(
    90deg,
    #1e293b 0px,
    #334155 40px,
    #1e293b 80px
  );
  background-size: 600px;
}

.skeleton-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

[data-theme="dark"] .skeleton-card {
  background: #1e293b;
}
</style>
```

**Skeleton Types Needed**:
1. ✅ **List item skeleton** (for species, sites, census lists)
2. ✅ **Card skeleton** (for species cards, site cards)
3. ✅ **Table skeleton** (for data tables)
4. ✅ **Form skeleton** (for form loading states)
5. ✅ **Chart skeleton** (for analytics loading)
6. ✅ **Image skeleton** (for species photos)

### 34. **Project Documentation Structure**
**Why**: Onboarding new developers.

```bash
# Week 1: Documentation
docs/
├── SETUP.md
├── API.md
├── ARCHITECTURE.md
└── CONTRIBUTING.md
```

---

## 🎨 Snackbar Positioning Configuration

```typescript
// Week 1: Configure default snackbar position
// Choose based on your UX preference:

// Option 1: Top (Desktop friendly)
const DEFAULT_SNACKBAR_POSITION = 'top'

// Option 2: Bottom (Material Design, mobile friendly)
const DEFAULT_SNACKBAR_POSITION = 'bottom'

// Option 3: Dynamic based on device
const DEFAULT_SNACKBAR_POSITION = window.innerWidth < 768 ? 'bottom' : 'top'

// Configuration in main.ts or store
ElMessage({
  message: 'Success!',
  type: 'success',
  position: DEFAULT_SNACKBAR_POSITION,
  duration: 3000,
  grouping: true,  // Group multiple messages
  showClose: true   // Show close button
})
```

---

## 📋 Complete Week 1 Checklist

### Database & Models ✅
- [ ] Create `UserPreferences` model
- [ ] Add audit fields (created_at, updated_at, created_by)
- [ ] Set up soft delete pattern
- [ ] Add database indexes
- [ ] Create base model classes

### API Infrastructure ✅
- [ ] Set up API versioning (`/api/v1/`)
- [ ] Configure CORS
- [ ] Create base serializer classes
- [ ] Set up pagination
- [ ] Add error handling middleware
- [ ] Implement RBAC decorators

### Frontend Architecture ✅
- [ ] CSS variables for light/dark themes
- [ ] Font size system (CSS)
- [ ] Responsive breakpoints
- [ ] **Top navigation bar (ALWAYS VISIBLE - Cornell Lab style)** 🆕
- [ ] **Right sidebar (COLLAPSIBLE, collapsed by default)** 🆕
- [ ] **Sidebar toggle button in top navbar** 🆕
- [ ] **Sidebar state stored in UserPreferences** 🆕
- [ ] **Mobile bottom navigation** 🆕
- [ ] **Mobile hamburger menu** 🆕
- [ ] **Mobile right sidebar as slide-out drawer/modal** 🆕
- [ ] Pinia stores setup
- [ ] Axios interceptors (error handling)
- [ ] **Skeleton loading components (list, card, table, form, chart, image)** 🆕
- [ ] **Skeleton animations (pulse/shimmer effect)** 🆕
- [ ] Loading states pattern
- [ ] Form validation setup

### Security & Authentication ✅
- [ ] JWT token generation/validation
- [ ] Environment variables (.env)
- [ ] Password hashing configuration
- [ ] Rate limiting setup
- [ ] CSRF protection

### Media & Files ✅
- [ ] Configure media paths
- [ ] Set up image upload directories
- [ ] Image optimization settings
- [ ] File size limits

### Notifications & Errors ✅
- [ ] Toast notification system (success, error, warning, info)
- [ ] Error message constants
- [ ] Success message constants
- [ ] Global exception handler (backend)
- [ ] Global error handler (frontend)
- [ ] Element Plus ElMessage setup

### Testing & Quality ✅
- [ ] Pytest configuration
- [ ] Test structure
- [ ] CI/CD setup (optional)
- [ ] Code quality tools (flake8, eslint)

### Documentation ✅
- [ ] README with setup instructions
- [ ] API documentation structure
- [ ] Architecture diagrams
- [ ] Development workflow guide

---

## 🚫 What NOT to Build Yet (But Prepare For)

❌ **Don't build these UIs yet:**
- Dark mode toggle button
- Language switcher UI
- Full translation files
- Theme customizer
- Font size controls
- Advanced preferences panel

✅ **But DO prepare the foundation:**
- CSS variables (ready for toggle)
- UserPreferences model (ready for UI)
- API endpoints (ready for consumption)

---

## 🎯 Summary: What's Missing From Your List

You listed 8 items. Add these 26 more early (including navigation):

9. **UserPreferences Database Model** ⚠️ **CRITICAL**
10. API Endpoint Structure
11. State Management Stores Setup
12. JWT Authentication
13. RBAC Decorators
14. Environment Variables (.env)
15. CORS Configuration
16. Error Handling Patterns
17. Loading States Pattern
18. Form Validation Setup
19. Media File Handling
20. API Versioning
21. Database Indexes
22. Audit Logging Fields
23. Time Zone Handling
24. API Serializer Structure
25. Testing Infrastructure
26. Image Optimization
27. Pagination Configuration
28. Soft Delete Pattern
29. Seed Data Scripts
30. **Toast/Pop-up Notification System** ⚠️ **CRITICAL** (You mentioned this!)
31. **Error Variables & Constants** (You mentioned this!)
32. Global Exception Handler
33. **Navigation Architecture** 🆕 (You mentioned this!)
34. **Skeleton Loading Components** ⚠️ **CRITICAL** (You mentioned this!)
35. Project Documentation Structure

**Total: 35 items to set up in Week 1-2 before building features.**

