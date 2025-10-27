from django.urls import path
from . import api_views

app_name = 'users'

urlpatterns = [
    path('health/', api_views.health_check, name='health_check'),
    path('login/', api_views.login, name='login'),
    path('me/', api_views.current_user, name='current_user'),
    path('preferences/', api_views.user_preferences, name='preferences'),
]

