# Correct AVITRACK Architecture

## Your Questions Answered

> **"Won't Vue be the frontend?"**

**YES!** Vue.js IS the frontend framework. Here's the correct architecture:

---

## Architecture: Vue.js 3 Frontend + Django Backend

```
┌─────────────────────────────────────┐
│         Vue.js 3 Frontend           │
│  (What users interact with)         │
├─────────────────────────────────────┤
│ ✅ Vue Router (Navigation)           │
│ ✅ Pinia (State Management)         │
│ ✅ Tailwind CSS (Styling)            │
│ ✅ Axios (API calls to Django)       │
│ ✅ Vue Components (UI)               │
└─────────────────────────────────────┘
                  ↕ API Calls
┌─────────────────────────────────────┐
│      Django + DRF Backend           │
│  (Business logic & data)            │
├─────────────────────────────────────┤
│ ✅ Django REST Framework            │
│ ✅ PostgreSQL Database              │
│ ✅ JWT Authentication               │
│ ✅ API Endpoints                     │
└─────────────────────────────────────┘
```

---

## What to Build

### Frontend: Vue.js 3 + Tailwind CSS

```bash
frontend/
├── src/
│   ├── main.ts                 # Vue app entry
│   ├── App.vue                  # Root component
│   ├── router/
│   │   └── index.ts             # Vue Router
│   ├── stores/
│   │   ├── auth.ts              # Pinia auth store
│   │   └── userPreferences.ts  # Pinia preferences store
│   ├── views/
│   │   ├── auth/
│   │   │   └── Login.vue
│   │   ├── admin/
│   │   │   └── Dashboard.vue
│   │   ├── species/
│   │   │   ├── SpeciesList.vue
│   │   │   └── SpeciesDetail.vue
│   │   ├── sites/
│   │   │   └── SiteManagement.vue
│   │   └── census/
│   │       └── CensusData.vue
│   ├── components/
│   │   ├── layouts/
│   │   │   ├── AppLayout.vue
│   │   │   └── MobileLayout.vue
│   │   ├── species/
│   │   │   └── SpeciesCard.vue
│   │   └── analytics/
│   │       └── ChartCard.vue
│   ├── services/
│   │   └── api.ts               # Axios API calls
│   └── styles/
│       ├── tailwind.css
│       └── custom.css
└── package.json
```

**Tech Stack:**
- ✅ **Vue.js 3** (Composition API)
- ✅ **Tailwind CSS** (NOT Element Plus)
- ✅ **Pinia** (State management)
- ✅ **Vue Router** (Navigation)
- ✅ **Axios** (API calls)

---

### Backend: Django REST API

```bash
backend/
├── avitrack/
│   ├── settings.py
│   └── urls.py
├── apps/
│   ├── users/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   └── api_views.py
│   ├── fauna/
│   │   ├── models.py         # Species model
│   │   ├── serializers.py
│   │   └── api_views.py
│   ├── locations/
│   │   ├── models.py         # Site, Census models
│   │   └── api_views.py
│   ├── image_processing/
│   └── analytics/
├── manage.py
└── requirements.txt
```

**Tech Stack:**
- ✅ **Django 5.0+**
- ✅ **Django REST Framework**
- ✅ **PostgreSQL**
- ✅ **JWT Authentication**

---

## How They Work Together

### 1. User Opens App (Vue.js)

```vue
<!-- frontend/src/views/auth/Login.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">AVITRACK</h1>
      
      <form @submit.prevent="login">
        <input 
          v-model="employeeId" 
          type="text" 
          placeholder="Employee ID"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4"
        />
        <input 
          v-model="password" 
          type="password" 
          placeholder="Password"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg mb-6"
        />
        <button 
          type="submit"
          class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const router = useRouter()
const authStore = useAuthStore()

const employeeId = ref('')
const password = ref('')

async function login() {
  try {
    // Vue calls Django API
    const response = await axios.post('http://localhost:8000/api/v1/auth/login/', {
      employee_id: employeeId.value,
      password: password.value
    })
    
    // Store token
    authStore.setToken(response.data.token)
    authStore.setUser(response.data.user)
    
    // Redirect based on role
    if (response.data.user.role === 'SUPERADMIN') {
      router.push('/admin')
    } else {
      router.push('/dashboard')
    }
  } catch (error) {
    alert('Invalid credentials')
  }
}
</script>
```

### 2. Django API Handles Request

```python
# backend/apps/users/api_views.py
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate
import jwt

@api_view(['POST'])
def login(request):
    employee_id = request.data.get('employee_id')
    password = request.data.get('password')
    
    # Authenticate user
    user = authenticate(employee_id=employee_id, password=password)
    
    if user:
        # Generate JWT token
        token = generate_jwt_token(user)
        return Response({
            'token': token,
            'user': {
                'id': user.id,
                'employee_id': user.employee_id,
                'role': user.role,
                'first_name': user.first_name,
                'last_name': user.last_name
            }
        })
    
    return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
```

### 3. Vue Shows Data

```vue
<!-- frontend/src/views/species/SpeciesList.vue -->
<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold text-gray-900 mb-8">Bird Species</h1>
    
    <!-- Grid of species cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <SpeciesCard 
        v-for="species in speciesList"
        :key="species.id"
        :species="species"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import SpeciesCard from '@/components/species/SpeciesCard.vue'

const speciesList = ref([])

async function loadSpecies() {
  // Vue calls Django API
  const response = await axios.get('http://localhost:8000/api/v1/species/')
  speciesList.value = response.data
}

onMounted(() => {
  loadSpecies()
})
</script>
```

---

## Why This Architecture Works

### ✅ Separation of Concerns
- **Vue.js** handles UI, user interaction, routing
- **Django** handles data, business logic, authentication

### ✅ Scalability
- Frontend and backend can be deployed separately
- API can serve mobile app, web app, admin panel

### ✅ Development Speed
- Vue.js for modern, reactive UI
- Django for quick API development
- Tailwind CSS for fast styling

### ✅ Cornell Lab Aesthetic
- Tailwind CSS enables clean, scientific look
- Vue components are reusable and maintainable
- Large image support for bird photography

---

## Summary: What You're Building

```
Backend (Django):
├── REST API endpoints
├── Database (PostgreSQL)
├── Authentication
└── Business logic

Frontend (Vue.js):
├── User interface
├── User interaction
├── Routing
└── API communication

Styling (Tailwind CSS):
├── Cornell Lab aesthetic
├── Scientific look
├── Mobile responsive
└── Fast development
```

**This is the correct architecture!**

Vue.js IS the frontend framework. Django IS the backend API. Tailwind CSS IS the styling solution (not Element Plus).

