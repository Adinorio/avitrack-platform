from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.views.decorators.csrf import csrf_exempt
from .models import User, UserPreferences
from .serializers import UserSerializer, UserPreferencesSerializer


@api_view(['GET'])
@permission_classes([AllowAny])
def health_check(request):
    """Health check endpoint - no auth required"""
    return Response({
        'success': True,
        'message': 'AVITRACK API is healthy',
        'version': '1.0.0'
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    """User login endpoint"""
    employee_id = request.data.get('employee_id')
    password = request.data.get('password')
    
    if not employee_id or not password:
        return Response({
            'success': False,
            'message': 'Employee ID and password are required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # Authenticate user
    try:
        user = User.objects.get(employee_id=employee_id)
        if not user.check_password(password):
            return Response({
                'success': False,
                'message': 'Invalid credentials'
            }, status=status.HTTP_401_UNAUTHORIZED)
    except User.DoesNotExist:
        return Response({
            'success': False,
            'message': 'Invalid credentials'
        }, status=status.HTTP_401_UNAUTHORIZED)
    
    # Check if user is active
    if not user.is_active:
        return Response({
            'success': False,
            'message': 'User account is disabled'
        }, status=status.HTTP_403_FORBIDDEN)
    
    # Generate JWT tokens
    refresh = RefreshToken.for_user(user)
    
    return Response({
        'success': True,
        'message': 'Login successful',
        'access_token': str(refresh.access_token),
        'refresh_token': str(refresh),
        'user': UserSerializer(user).data
    })


@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def user_preferences(request):
    """Get or update user preferences"""
    user = request.user
    
    # Get or create preferences
    preferences, created = UserPreferences.objects.get_or_create(user=user)
    
    if request.method == 'PUT':
        serializer = UserPreferencesSerializer(preferences, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                'success': True,
                'message': 'Preferences updated',
                'data': serializer.data
            })
        return Response({
            'success': False,
            'message': 'Validation error',
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # GET request
    serializer = UserPreferencesSerializer(preferences)
    return Response({
        'success': True,
        'data': serializer.data
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):
    """Get current authenticated user"""
    return Response({
        'success': True,
        'data': UserSerializer(request.user).data
    })

