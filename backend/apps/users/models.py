from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager
from django.utils import timezone
import random
import string


class CustomUserManager(BaseUserManager):
    """Custom user manager for AVITRACK"""
    
    def create_user(self, employee_id, password=None, **extra_fields):
        """Create and save a regular user"""
        if not employee_id:
            raise ValueError('Employee ID is required')
        user = self.model(employee_id=employee_id, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user
    
    def create_superuser(self, employee_id, password=None, **extra_fields):
        """Create and save a superuser"""
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('role', 'SUPERADMIN')
        
        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser must have is_staff=True')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser must have is_superuser=True')
        
        return self.create_user(employee_id, password, **extra_fields)
    
    def generate_employee_id(self):
        """Generate unique employee ID in format YY-MMDD-NNN"""
        year = timezone.now().strftime('%y')
        month_day = timezone.now().strftime('%m%d')
        
        # Check for existing IDs today
        existing_ids = User.objects.filter(
            employee_id__startswith=f"{year}-{month_day}-"
        ).count()
        
        sequence = str(existing_ids + 1).zfill(3)
        return f"{year}-{month_day}-{sequence}"


class User(AbstractBaseUser):
    """Custom user model for AVITRACK"""
    
    ROLE_CHOICES = [
        ('SUPERADMIN', 'Super Admin'),
        ('ADMIN', 'Admin'),
        ('FIELD_WORKER', 'Field Worker'),
    ]
    
    # Required fields
    id = models.AutoField(primary_key=True)
    employee_id = models.CharField(max_length=20, unique=True)
    email = models.EmailField(unique=True, null=True, blank=True)
    first_name = models.CharField(max_length=150)
    last_name = models.CharField(max_length=150)
    
    # Role and permissions
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='FIELD_WORKER')
    
    # Status fields
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    is_superuser = models.BooleanField(default=False)
    
    # Timestamps
    date_joined = models.DateTimeField(auto_now_add=True)
    last_login = models.DateTimeField(null=True, blank=True)
    password_changed = models.BooleanField(default=False)
    
    # Soft delete
    is_archived = models.BooleanField(default=False)
    archived_at = models.DateTimeField(null=True, blank=True)
    
    # Manager
    objects = CustomUserManager()
    
    USERNAME_FIELD = 'employee_id'
    REQUIRED_FIELDS = ['first_name', 'last_name']
    
    class Meta:
        app_label = 'users'
        db_table = 'users_user'
        verbose_name = 'User'
        verbose_name_plural = 'Users'
        ordering = ['-date_joined']
    
    def __str__(self):
        return f"{self.employee_id} - {self.first_name} {self.last_name}"
    
    def has_perm(self, perm, obj=None):
        """Check if user has specific permission"""
        return self.is_superuser
    
    def has_module_perms(self, app_label):
        """Check if user has permissions for app"""
        return self.is_superuser


class UserPreferences(models.Model):
    """User UI and system preferences - CRITICAL: Store early!"""
    
    user = models.OneToOneField(
        User, 
        on_delete=models.CASCADE, 
        related_name='preferences'
    )
    
    # Theme preferences
    theme = models.CharField(
        max_length=10, 
        default='light',
        choices=[('light', 'Light'), ('dark', 'Dark')]
    )
    
    # Language preferences (for future i18n)
    language = models.CharField(
        max_length=10, 
        default='en',
        choices=[
            ('en', 'English'),
            ('tl', 'Tagalog'),
            ('es', 'Spanish'),
        ]
    )
    
    # UI state
    sidebar_collapsed = models.BooleanField(default=True)  # Default collapsed
    items_per_page = models.IntegerField(default=25)
    
    # Timezone (for future implementation)
    timezone = models.CharField(max_length=50, default='Asia/Manila')
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        app_label = 'users'
        db_table = 'users_preferences'
        verbose_name = 'User Preferences'
        verbose_name_plural = 'User Preferences'
    
    def __str__(self):
        return f"{self.user.employee_id} - Preferences"


class UserActivity(models.Model):
    """Audit log for user actions"""
    
    ACTIVITY_TYPES = [
        ('LOGIN', 'Login'),
        ('LOGOUT', 'Logout'),
        ('CREATE', 'Create'),
        ('UPDATE', 'Update'),
        ('DELETE', 'Delete'),
        ('VIEW', 'View'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='activities')
    activity_type = models.CharField(max_length=20, choices=ACTIVITY_TYPES)
    description = models.TextField()
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        app_label = 'users'
        db_table = 'users_activity'
        verbose_name = 'User Activity'
        verbose_name_plural = 'User Activities'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.employee_id} - {self.activity_type}"
