# AVITRACK Clean Architecture & Refactoring Guide

## Philosophy: Build Simple, Refactor Smart

**Core Principles:**
1. **Start Simple** - Get it working first
2. **Refactor Regularly** - Clean up as you go
3. **Document Everything** - Know why, not just what
4. **Keep It Maintainable** - Future you will thank present you

---

## Directory Structure (Clean Architecture)

```
avitrack/
├── backend/                          # Django Backend
│   ├── avitrack/
│   │   ├── settings/
│   │   │   ├── base.py               # Base settings
│   │   │   ├── development.py        # Dev config
│   │   │   └── production.py         # Prod config
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── apps/                         # Django Apps (Domain-focused)
│   │   ├── users/                    # User management
│   │   │   ├── models/
│   │   │   │   └── user.py           # User model
│   │   │   ├── serializers/
│   │   │   │   └── user_serializer.py
│   │   │   ├── api/
│   │   │   │   └── views.py          # API views
│   │   │   ├── services/
│   │   │   │   └── auth_service.py   # Business logic
│   │   │   ├── admin.py
│   │   │   └── tests/
│   │   ├── fauna/                    # Species management
│   │   │   ├── models/
│   │   │   ├── serializers/
│   │   │   ├── api/
│   │   │   └── services/
│   │   ├── locations/                # Sites & Census
│   │   ├── image_processing/         # AI Processing
│   │   └── analytics/                # Reports & Charts
│   ├── core/                         # Shared utilities
│   │   ├── permissions/
│   │   ├── mixins/
│   │   └── utils/
│   ├── requirements.txt
│   └── manage.py
│
├── frontend/                          # Vue.js Frontend
│   ├── src/
│   │   ├── components/               # Reusable components
│   │   │   ├── common/               # Shared components
│   │   │   │   ├── Button.vue
│   │   │   │   ├── Card.vue
│   │   │   │   └── Modal.vue
│   │   │   ├── species/               # Species-specific
│   │   │   │   └── SpeciesCard.vue
│   │   │   └── census/                # Census-specific
│   │   ├── views/                     # Page components
│   │   │   ├── auth/
│   │   │   ├── species/
│   │   │   └── sites/
│   │   ├── stores/                   # Pinia stores
│   │   │   ├── auth.ts
│   │   │   ├── species.ts
│   │   │   └── userPreferences.ts
│   │   ├── services/                  # API services
│   │   │   ├── api.ts
│   │   │   └── apiClient.ts
│   │   ├── composables/               # Vue composables
│   │   ├── utils/                     # Helper functions
│   │   ├── router/
│   │   └── App.vue
│   ├── package.json
│   └── tailwind.config.js
│
├── docs/                              # Documentation
│   ├── architecture/
│   │   ├── clean-code-standards.md
│   │   └── refactoring-guide.md
│   ├── api/
│   │   └── endpoints.md
│   └── development/
│       └── setup.md
└── tests/                             # Integration tests
```

---

## Clean Code Standards

### 1. Backend (Django) - Separation of Concerns

#### Model Layer (Data Structure)
```python
# apps/users/models/user.py
from django.db import models
from django.contrib.auth.models import AbstractBaseUser

class User(AbstractBaseUser):
    """User model - handles authentication and basic user data"""
    employee_id = models.CharField(max_length=20, unique=True)
    email = models.EmailField()
    first_name = models.CharField(max_length=150)
    last_name = models.CharField(max_length=150)
    role = models.CharField(max_length=20)
    
    USERNAME_FIELD = 'employee_id'
    
    class Meta:
        db_table = 'users_user'
    
    def __str__(self):
        return f"{self.employee_id} - {self.first_name} {self.last_name}"
```

**What goes here**: Database structure, fields, relationships
**What doesn't**: Business logic, API logic, validation rules

---

#### Serializer Layer (Data Transformation)
```python
# apps/users/serializers/user_serializer.py
from rest_framework import serializers
from apps.users.models import User

class UserSerializer(serializers.ModelSerializer):
    """Transforms User model data for API responses"""
    
    class Meta:
        model = User
        fields = ['id', 'employee_id', 'first_name', 'last_name', 'role']
        read_only_fields = ['id']
    
    def validate_role(self, value):
        """Business rule: Validate role"""
        valid_roles = ['SUPERADMIN', 'ADMIN', 'FIELD_WORKER']
        if value not in valid_roles:
            raise serializers.ValidationError(f"Role must be one of {valid_roles}")
        return value
```

**What goes here**: Data transformation, basic validation
**What doesn't**: Complex business logic

---

#### Service Layer (Business Logic)
```python
# apps/users/services/auth_service.py
from django.contrib.auth import authenticate
from django.utils import timezone

class AuthService:
    """Handles authentication business logic"""
    
    @staticmethod
    def login(employee_id: str, password: str) -> dict:
        """Authenticate user and return token"""
        user = authenticate(employee_id=employee_id, password=password)
        
        if not user:
            raise ValueError("Invalid credentials")
        
        if not user.is_active:
            raise ValueError("User account is disabled")
        
        # Log the activity
        UserActivity.objects.create(
            user=user,
            activity_type='LOGIN',
            description=f'User logged in'
        )
        
        return {
            'token': generate_jwt_token(user),
            'user': UserSerializer(user).data
        }
    
    @staticmethod
    def logout(user, token):
        """Handle logout and token invalidation"""
        # Implementation
        pass
```

**What goes here**: Complex business logic, orchestration
**What doesn't**: Database queries directly (use models)

---

#### API Layer (Interface)
```python
# apps/users/api/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from apps.users.services.auth_service import AuthService
from apps.users.serializers import UserSerializer

class LoginView(APIView):
    """Handles user login API requests"""
    
    def post(self, request):
        """POST /api/v1/auth/login/"""
        try:
            employee_id = request.data.get('employee_id')
            password = request.data.get('password')
            
            result = AuthService.login(employee_id, password)
            return Response(result, status=status.HTTP_200_OK)
            
        except ValueError as e:
            return Response(
                {'error': str(e)}, 
                status=status.HTTP_401_UNAUTHORIZED
            )
        except Exception as e:
            return Response(
                {'error': 'Internal server error'}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
```

**What goes here**: HTTP handling, request/response
**What doesn't**: Business logic (use services)

---

### 2. Frontend (Vue.js) - Component Hierarchy

#### Composables (Reusable Logic)
```typescript
// frontend/src/composables/useSpecies.ts
import { ref } from 'vue'
import axios from 'axios'

export function useSpecies() {
  const species = ref([])
  const loading = ref(false)
  const error = ref(null)
  
  async function fetchSpecies() {
    loading.value = true
    try {
      const response = await axios.get('/api/v1/species/')
      species.value = response.data
      error.value = null
    } catch (e) {
      error.value = 'Failed to load species'
      console.error(e)
    } finally {
      loading.value = false
    }
  }
  
  return {
    species,
    loading,
    error,
    fetchSpecies
  }
}
```

**What goes here**: Reusable logic, data fetching
**What doesn't**: UI rendering, component structure

---

#### Components (UI)
```vue
<!-- frontend/src/components/common/Card.vue -->
<template>
  <div 
    class="bg-white rounded-lg shadow-sm p-6"
    :class="$attrs.class"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
// Simple, reusable component
</script>
```

**What goes here**: Presentation, UI structure
**What doesn't**: Business logic, API calls (use composables)

---

#### Views (Pages)
```vue
<!-- frontend/src/views/species/SpeciesList.vue -->
<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold mb-8">Species</h1>
    
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <SpeciesCard 
        v-for="s in species" 
        :key="s.id" 
        :species="s" 
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import SpeciesCard from '@/components/species/SpeciesCard.vue'
import { useSpecies } from '@/composables/useSpecies'

const { species, loading, error, fetchSpecies } = useSpecies()
fetchSpecies()
</script>
```

**What goes here**: Page structure, composition
**What doesn't**: Complex logic (use composables/stores)

---

## Refactoring Strategy

### Phase 1: MVP (Weeks 1-8) - Get It Working

```python
# Start simple - this is OK for MVP
class SpeciesListView(APIView):
    def get(self, request):
        species = Species.objects.all()
        serializer = SpeciesSerializer(species, many=True)
        return Response(serializer.data)
```

**Note**: Don't over-engineer yet. Just get data flowing.

---

### Phase 2: Refactor (Week 9) - Add Service Layer

```python
# Refactor: Extract business logic to service
class SpeciesService:
    @staticmethod
    def get_all_species():
        return Species.objects.filter(is_archived=False)
    
    @staticmethod
    def create_species(data):
        # Validation, image processing, etc.
        pass

# View becomes thin
class SpeciesListView(APIView):
    def get(self, request):
        species = SpeciesService.get_all_species()
        serializer = SpeciesSerializer(species, many=True)
        return Response(serializer.data)
```

**When to refactor**: When you see duplicated logic, complex views

---

### Phase 3: Optimize (Week 12) - Add Caching, Pagination

```python
# Refactor: Add performance optimizations
from django.core.cache import cache
from rest_framework.pagination import PageNumberPagination

class SpeciesListView(APIView, PageNumberPagination):
    page_size = 25
    
    def get(self, request):
        cache_key = 'species_all'
        species = cache.get(cache_key)
        
        if not species:
            species = SpeciesService.get_all_species()
            cache.set(cache_key, species, 300)  # 5 min cache
        
        paginated = self.paginate_queryset(species, request)
        serializer = SpeciesSerializer(paginated, many=True)
        return self.get_paginated_response(serializer.data)
```

**When to optimize**: When performance becomes an issue

---

## Refactoring Checklist

### Backend Refactoring Points

1. **Extract Services** (When views get complex)
   ```python
   # Before
   def get(self, request):
       # 50 lines of business logic
       return Response(data)
   
   # After
   def get(self, request):
       data = MyService.get_data()
       return Response(data)
   ```

2. **Add Pagination** (When lists get long)
   ```python
   # Add pagination class
   class SpeciesPagination(PageNumberPagination):
       page_size = 25
   ```

3. **Add Caching** (When queries are slow)
   ```python
   # Cache expensive queries
   @cache_result(timeout=300)
   def get_species_stats():
       return expensive_query()
   ```

4. **Optimize Queries** (When N+1 problems occur)
   ```python
   # Use select_related/prefetch_related
   species = Species.objects.select_related('family')
   ```

5. **Add Permissions** (When security is needed)
   ```python
   # Add permission checks
   @permission_required('can_view_species')
   def get(self, request):
       pass
   ```

---

### Frontend Refactoring Points

1. **Extract Composables** (When component logic repeats)
   ```typescript
   // Before: Logic in component
   // After: Create useComposable.ts
   ```

2. **Create Shared Components** (When HTML repeats)
   ```vue
   <!-- Extract to common/Card.vue, common/Button.vue -->
   ```

3. **Add Loading States** (When UX needs improvement)
   ```vue
   <div v-if="loading">Loading...</div>
   ```

4. **Add Error Handling** (When errors aren't handled)
   ```typescript
   try {
     await fetchData()
   } catch (error) {
     showError(error.message)
   }
   ```

5. **Optimize Performance** (When app is slow)
   ```vue
   <!-- Use v-once for static content -->
   <!-- Use computed for derived data -->
   ```

---

## Documentation Standards

### 1. Code Comments

```python
# Good: Explains WHY, not WHAT
def get_species_count():
    """
    Returns total species count for analytics.
    
    Cached for 5 minutes to improve dashboard performance.
    Uses COUNT query instead of fetching all records.
    
    Returns:
        int: Total number of non-archived species
    """
    pass

# Bad: States the obvious
def get_species_count():
    """Gets species count"""  # ❌ This is obvious from function name
    pass
```

---

### 2. Docstrings for Functions

```python
class SpeciesService:
    @staticmethod
    def create_species(data: dict, user: User) -> Species:
        """
        Create a new species record with validation and image optimization.
        
        Args:
            data: Dict containing species data (name, scientific_name, etc.)
            user: User creating the record (for audit trail)
        
        Returns:
            Species: Created species instance
        
        Raises:
            ValueError: If species name already exists
            ValidationError: If data fails validation rules
        
        Example:
            >>> species = SpeciesService.create_species({
            ...     'name': 'Great Egret',
            ...     'scientific_name': 'Ardea alba'
            ... }, user)
        """
        # Implementation
        pass
```

---

### 3. README Files

Each app gets its own README:

```markdown
# apps/fauna/README.md

## Species Management Module

Handles bird species catalog, including CRUD operations and image management.

### Models
- `Species`: Main species data model
- `BirdFamily`: Taxonomic family classification

### API Endpoints
- `GET /api/v1/species/` - List all species
- `POST /api/v1/species/` - Create species
- `GET /api/v1/species/{id}/` - Get species details

### Services
- `SpeciesService`: Business logic for species operations
- `ImageOptimizer`: Handles species image optimization

### Tests
Run tests with: `pytest apps/fauna/tests/`
```

---

### 4. API Documentation

```python
# OpenAPI schema for API documentation
from drf_spectacular.utils import extend_schema

class SpeciesViewSet(viewsets.ModelViewSet):
    @extend_schema(
        summary="List all species",
        description="Returns paginated list of bird species",
        responses={200: SpeciesSerializer(many=True)}
    )
    def list(self, request):
        pass
```

Auto-generates documentation at `/api/docs/`

---

## Keep It Simple - Rules of Thumb

### When to Split vs. Keep Together

#### ✅ Keep Together:
- Related models in same file
- Simple utility functions
- One-purpose components

```python
# OK to keep together
class Site(models.Model):
    pass

class Census(models.Model):
    site = models.ForeignKey(Site)
```

#### ❌ Split Up:
- Complex logic (extract to service)
- Reusable components (extract to common)
- Utility functions used in multiple places

```python
# Split: Extract to service
class LocationService:
    @staticmethod
    def validate_coordinates(lat, lon):
        """Used in multiple views"""
        pass
```

---

### File Size Limits

- **Python files**: Max 300 lines
- **Vue components**: Max 250 lines
- **TypeScript files**: Max 300 lines

**Why**: Easier to read, maintain, test

---

### Naming Conventions

```python
# Models: PascalCase
class BirdSpecies(models.Model):
    pass

# Services: PascalCase + Service suffix
class BirdSpeciesService:
    pass

# Functions: snake_case
def get_species_count():
    pass

# Constants: UPPER_SNAKE_CASE
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB
```

---

## Testing Strategy

### Simple Tests First

```python
# apps/fauna/tests/test_models.py
from django.test import TestCase
from apps.fauna.models import Species

class SpeciesModelTest(TestCase):
    def test_create_species(self):
        species = Species.objects.create(
            name='Great Egret',
            scientific_name='Ardea alba'
        )
        self.assertEqual(species.name, 'Great Egret')
```

---

### Integration Tests (Later)

```python
# apps/fauna/tests/test_api.py
from rest_framework.test import APITestCase

class SpeciesAPITest(APITestCase):
    def test_list_species(self):
        response = self.client.get('/api/v1/species/')
        self.assertEqual(response.status_code, 200)
```

---

## Summary: Building Clean AVITRACK

### ✅ Start Simple
- Get it working
- Don't over-engineer
- Add features incrementally

### ✅ Refactor Regularly
- Extract services when views get complex
- Create components when HTML repeats
- Add caching when queries are slow

### ✅ Document Always
- Explain WHY in comments
- Add docstrings to functions
- Maintain README files

### ✅ Keep It Maintainable
- Single responsibility
- Small file sizes
- Clear naming
- Simple tests

**Build simple, refactor smart, document everything!**

