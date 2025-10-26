from rest_framework import serializers
from .models import User, UserPreferences, UserActivity


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model"""
    
    class Meta:
        model = User
        fields = [
            'employee_id',
            'email',
            'first_name',
            'last_name',
            'role',
            'is_active',
            'date_joined',
            'password_changed',
        ]
        read_only_fields = ['employee_id', 'date_joined']
    
    def to_representation(self, instance):
        """Customize response format"""
        data = super().to_representation(instance)
        # Don't include password or sensitive data
        return data


class UserPreferencesSerializer(serializers.ModelSerializer):
    """Serializer for UserPreferences model"""
    
    class Meta:
        model = UserPreferences
        fields = [
            'theme',
            'language',
            'sidebar_collapsed',
            'items_per_page',
            'timezone',
        ]
        read_only_fields = ['created_at', 'updated_at']


class UserActivitySerializer(serializers.ModelSerializer):
    """Serializer for UserActivity model"""
    
    user_employee_id = serializers.CharField(source='user.employee_id', read_only=True)
    
    class Meta:
        model = UserActivity
        fields = [
            'user_employee_id',
            'activity_type',
            'description',
            'ip_address',
            'created_at',
        ]
        read_only_fields = ['created_at']

