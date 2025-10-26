# Essential Early Setup for AVITRACK

## What You Should Do NOW

### 1. Database Schema for User Preferences

```python
# Add this model early (Week 1)
# apps/users/models.py

class UserPreferences(models.Model):
    """Store user UI preferences - add early!"""
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    
    # Theme (will be used later)
    theme = models.CharField(
        max_length=10, 
        default='light',
        choices=[('light', 'Light'), ('dark', 'Dark')]
    )
    
    # Language (will be used later if needed)
    language = models.CharField(max_length=10, default='en')
    
    # UI State
    sidebar_collapsed = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'users_preferences'
```

**Why**: Once users start creating accounts, you can't add this field without migrating all existing users.

---

### 2. CSS Variables System

```css
/* Add this early - frontend/src/assets/styles/variables.css */

:root {
  /* Color palette - foundation for themes */
  --color-primary: #2563eb;
  --color-secondary: #64748b;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  
  /* Backgrounds - foundation for dark mode */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #f1f5f9;
  
  /* Text colors - foundation for dark mode */
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-tertiary: #94a3b8;
  
  /* Spacing - responsive aware */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Breakpoints - used by media queries */
  --breakpoint-mobile: 768px;
  --breakpoint-tablet: 1024px;
  --breakpoint-desktop: 1280px;
}

/* Dark mode variables - add structure now, implement later */
[data-theme="dark"] {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
}
```

**Why**: You can toggle themes later if variables exist. Hard to retrofit.

---

### 3. Responsive Design from Day 1

```vue
<!-- Base Layout Component -->
<template>
  <!-- Desktop Layout -->
  <div class="desktop-container">
    <aside class="sidebar">
      <!-- Desktop sidebar -->
    </aside>
    <main class="main-content">
      <!-- Main content -->
    </main>
  </div>

  <!-- Mobile Layout (different structure) -->
  <div class="mobile-container">
    <header class="mobile-header">
      <!-- Mobile header with hamburger -->
    </header>
    <main class="mobile-content">
      <!-- Main content -->
    </main>
    <nav class="bottom-navigation">
      <!-- Mobile bottom nav -->
    </nav>
  </div>
</template>

<style scoped>
/* Desktop layout */
.desktop-container {
  display: grid;
  grid-template-columns: 250px 1fr;
  height: 100vh;
}

/* Mobile layout - completely different! */
.mobile-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

@media (max-width: 768px) {
  .desktop-container {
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

**Why**: Mobile and desktop have different navigation patterns. Hard to change later.

---

### 4. API Endpoint for Preferences

```python
# apps/users/api_views.py

class UserPreferencesViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]
    
    @action(detail=False, methods=['get', 'put'])
    def preferences(self, request):
        """Get or update user preferences"""
        prefs, created = UserPreferences.objects.get_or_create(
            user=request.user
        )
        
        if request.method == 'PUT':
            serializer = UserPreferencesSerializer(prefs, data=request.data)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data)
        
        serializer = UserPreferencesSerializer(prefs)
        return Response(serializer.data)
```

**Why**: API structure is easier to add early than retrofit.

---

## What You DON'T Need to Build Yet

### ❌ Skip These for Now:

1. **Dark mode UI toggle** - Build later when users ask
2. **Language switcher UI** - Build later if needed
3. **Full translation files** - Add translations when needed
4. **Theme customizer** - Future feature
5. **Font size controls** - Future feature

---

## The Development Phases

### Phase 1: Week 1-2 (Setup)
```bash
✅ Add UserPreferences model to database
✅ Create CSS variables file
✅ Make all layouts responsive
✅ Create preferences API endpoint
✅ Add migration
```

### Phase 2: Week 3-8 (Core Features)
```bash
✅ Authentication
✅ Species management
✅ Census data entry
✅ Image processing
✅ Analytics dashboard
✅ Mobile field worker app
```

### Phase 3: Week 9-12 (User Feedback)
```bash
✅ If users want dark mode:
   - Toggle shows "dark" option
   - CSS variables handle it
   - Model stores preference

✅ If users need Tagalog:
   - Add translation files
   - Language switcher appears
   - Model stores preference
```

---

## Mobile vs Web Considerations

### Desktop Navigation
```html
<Sidebar> <!-- Always visible -->
  Navigation Links
</Sidebar>
```

### Mobile Navigation
```html
<Header>
  Hamburger Menu → Drawer
</Header>

<BottomNav> <!-- Thumb-friendly -->
  Home | Species | Census | Profile
</BottomNav>
```

**Key Difference**: Mobile needs bottom navigation (thumb zone), desktop uses sidebar.

---

## Database Migration to Add NOW

```python
# Create this migration early (Week 1)
# Even though you won't use it until later

from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    dependencies = [
        ('users', '0001_initial'),
    ]

    operations = [
        migrations.CreateModel(
            name='UserPreferences',
            fields=[
                ('id', models.AutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('theme', models.CharField(default='light', max_length=10)),
                ('language', models.CharField(default='en', max_length=10)),
                ('sidebar_collapsed', models.BooleanField(default=False)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('user', models.OneToOneField(on_delete=django.db.models.deletion.CASCADE, to='users.User')),
            ],
        ),
    ]
```

---

## Summary

### ✅ You're Right - Do These Early:
1. **Database schema** for user preferences
2. **CSS variables** for theming
3. **Responsive layouts** for mobile vs web
4. **API endpoints** structure

### ❌ But Don't Build Yet:
1. Dark mode toggle UI
2. Language switcher
3. Translation files
4. Advanced preferences UI

**Build the foundation now. Add features when users ask.**

---

## Next Steps

Would you like me to:
1. **Create the UserPreferences model** and migration?
2. **Set up the CSS variables file**?
3. **Create responsive layout components**?
4. **Set up the preferences API endpoint**?

These are the "smart" things to do early - foundation without over-engineering!

