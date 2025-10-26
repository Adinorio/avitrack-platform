# AVITRACK Implementation Priority Order

> **Purpose**: What to build first, in order

---

## 🎯 Phase 0: Setup Week (Start Here)

### **Day 1-2: Project Initialization** (MUST DO FIRST)

```bash
# Step 1: Initialize Django Backend
cd backend/
python -m venv venv
venv\Scripts\activate
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers pillow
pip freeze > requirements.txt

django-admin startproject avitrack .
python manage.py startapp users
python manage.py startapp fauna
python manage.py startapp locations
python manage.py startapp image_processing
python manage.py startapp analytics
python manage.py startapp admin_system

# Step 2: Initialize Vue.js Frontend
cd ../frontend/
npm create vue@latest .
# Select: Router, Pinia, TypeScript, ESLint
npm install axios element-plus @element-plus/icons-vue pinia vue-router
```

---

## 🎯 Phase 1: Critical Foundation (Week 1)

### **Priority 1: Database Models** (MOST CRITICAL - Build First)

#### **1.1 User Model** (Day 1)
```python
# backend/apps/users/models.py
- User model (employee_id, role, password, etc.)
- UserPreferences model (theme, language, sidebar_collapsed, etc.)
- Create migrations
- Run migrations
```

**Why First**: Can't build anything else without users.

#### **1.2 Django Settings** (Day 1)
```python
# backend/avitrack/settings.py
- DATABASES configuration (PostgreSQL/SQLite)
- INSTALLED_APPS (all apps)
- MIDDLEWARE (CORS, i18n, security)
- STATIC_FILES, MEDIA_FILES
- TIME_ZONE, USE_I18N settings
```

**Why**: Foundation configuration.

---

### **Priority 2: API Infrastructure** (Day 2)

#### **2.1 API Structure** (Day 2)
```python
# backend/apps/users/api_views.py
- Login endpoint
- User preferences endpoint
- Base API response format (success, message, data, errors)
- Global exception handler
```

#### **2.2 JWT Authentication** (Day 2)
```python
# backend/apps/users/utils/auth.py
- Generate JWT token
- Validate JWT token
- Token refresh logic
```

#### **2.3 CORS Configuration** (Day 2)
```python
# settings.py
CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]
CORS_ALLOW_CREDENTIALS = True
```

---

### **Priority 3: Frontend Foundation** (Day 3-4)

#### **3.1 CSS Variables** (Day 3)
```css
# frontend/src/assets/styles/variables.css
- Light theme variables
- Dark theme variables
- Font size variables
- Spacing variables
- Color variables
```

#### **3.2 Top Navigation Bar** (Day 3)
```vue
# frontend/src/components/layouts/TopNavbar.vue
- Cornell Lab style navigation
- Logo, nav items, user menu
- Sidebar toggle button
```

#### **3.3 Layout Structure** (Day 3)
```vue
# frontend/src/App.vue
- Desktop layout with right sidebar
- Mobile layout (hamburger + bottom nav)
- Responsive breakpoints
```

#### **3.4 Pinia Stores** (Day 4)
```typescript
# frontend/src/stores/
- authStore.ts (authentication state)
- userPreferencesStore.ts (theme, language, sidebar state)
- themeStore.ts (theme switching)
- notificationStore.ts (snackbar/toasts)
```

---

### **Priority 4: Core UI Components** (Day 5)

#### **4.1 Skeleton Loading** (Day 5)
```vue
# frontend/src/components/common/Skeleton.vue
- Reusable skeleton component
- Card skeleton
- List skeleton
- Table skeleton
- Image skeleton
```

#### **4.2 Snackbar/Toast System** (Day 5)
```typescript
# frontend/src/stores/notificationStore.ts
- Success messages
- Error messages
- Warning messages
- Info messages
```

#### **4.3 Error Handling** (Day 5)
```typescript
# frontend/src/utils/errorHandler.ts
- Global axios interceptors
- Consistent error messages
- User-friendly error display
```

---

## 🎯 Phase 2: Core Features (Week 2-4)

### **Authentication System** (Week 2)
1. Login page (Vue.js)
2. JWT token storage
3. Role-based redirects (SUPERADMIN → Admin Portal, others → Main App)
4. Protected routes

### **User Management** (Week 2)
1. User list page
2. Create user
3. Edit user
4. Archive user
5. User preferences UI

---

## 🎯 Phase 3: Data Management (Week 5-8)

### **Species Management** (Week 3)
1. Species list page
2. Create/edit species
3. Species images
4. Family management

### **Sites & Census** (Week 4-5)
1. Site management
2. Census data entry
3. Hierarchical navigation (Year → Month → Census)

### **Image Processing** (Week 6-7)
1. Upload workflow
2. AI processing integration
3. Review workflow
4. Allocation workflow

### **Analytics** (Week 8)
1. Dashboard views
2. Charts (Chart.js)
3. Reports export

---

## 📊 Week-by-Week Breakdown

```
WEEK 1: Foundation (Set up all infrastructure)
├── Day 1-2: Django backend setup + models
├── Day 3: API infrastructure (JWT, CORS, endpoints)
├── Day 4: Frontend CSS variables + navigation
└── Day 5: UI components (skeletons, snackbars, error handling)

WEEK 2: Authentication + User Management
├── Login system
├── JWT integration
├── User CRUD operations
└── Preferences management

WEEK 3-8: Core Features
├── Species management
├── Sites & census
├── Image processing
└── Analytics
```

---

## 🎯 Immediate Next Steps (Right Now)

**Option A: Start with Backend**
```bash
# Do this NOW:
1. Initialize Django project
2. Create User and UserPreferences models
3. Run migrations
4. Test database connection
```

**Option B: Start with Frontend**
```bash
# Do this NOW:
1. Initialize Vue.js project
2. Set up CSS variables
3. Create top navigation bar
4. Set up Pinia stores
```

**Option C: I'll Do Both** (Recommended)
```
I'll set up everything in the correct order.
Starting with Django backend, then Vue.js frontend.
```

---

## ✅ What You Should Do Right Now

**Choose one:**

1. **"Start with Django backend"** — I'll create the project structure, models, and API
2. **"Start with Vue.js frontend"** — I'll set up the UI components and navigation
3. **"Do everything in order"** — I'll implement all 35 foundation items step by step
4. **"Let me review the checklist first"** — You want to understand what we're building

**Which option do you prefer?** 

I recommend **Option 3** (everything in order) for the best starting point.

