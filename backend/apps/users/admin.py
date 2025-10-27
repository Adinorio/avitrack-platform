from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, UserPreferences, UserActivity


@admin.register(User)
class CustomUserAdmin(admin.ModelAdmin):
    """Admin interface for User model"""
    
    list_display = ['employee_id', 'email', 'first_name', 'last_name', 'role', 'is_active', 'date_joined']
    list_filter = ['role', 'is_active', 'is_superuser', 'date_joined']
    search_fields = ['employee_id', 'email', 'first_name', 'last_name']
    ordering = ['-date_joined']
    readonly_fields = ['date_joined', 'last_login']
    
    fieldsets = (
        (None, {
            'fields': ('employee_id', 'password')
        }),
        ('Personal Info', {
            'fields': ('first_name', 'last_name', 'email')
        }),
        ('Permissions', {
            'fields': ('role', 'is_active', 'is_staff', 'is_superuser')
        }),
        ('Status', {
            'fields': ('password_changed', 'is_archived', 'archived_at')
        }),
        ('Timestamps', {
            'fields': ('date_joined', 'last_login')
        }),
    )


@admin.register(UserPreferences)
class UserPreferencesAdmin(admin.ModelAdmin):
    """Admin interface for UserPreferences"""
    
    list_display = ['user', 'theme', 'language', 'sidebar_collapsed', 'items_per_page', 'updated_at']
    list_filter = ['theme', 'language']
    search_fields = ['user__employee_id', 'user__first_name', 'user__last_name']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('User', {
            'fields': ('user',)
        }),
        ('Preferences', {
            'fields': ('theme', 'language', 'timezone')
        }),
        ('UI Settings', {
            'fields': ('sidebar_collapsed', 'items_per_page')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at')
        }),
    )


@admin.register(UserActivity)
class UserActivityAdmin(admin.ModelAdmin):
    """Admin interface for UserActivity (read-only)"""
    
    list_display = ['user', 'activity_type', 'description', 'created_at', 'ip_address']
    list_filter = ['activity_type', 'created_at']
    search_fields = ['user__employee_id', 'description']
    readonly_fields = ['user', 'activity_type', 'description', 'ip_address', 'user_agent', 'created_at']
    ordering = ['-created_at']
    
    def has_add_permission(self, request):
        """Prevent manual creation of activity logs"""
        return False
    
    def has_change_permission(self, request, obj=None):
        """Prevent editing of activity logs"""
        return False
