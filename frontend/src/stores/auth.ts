/**
 * Authentication Store - Pinia
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import apiClient, { API_ENDPOINTS } from '@/services/api';

interface User {
  employee_id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  is_active: boolean;
  date_joined: string;
  password_changed: boolean;
}

interface LoginResponse {
  success: boolean;
  message: string;
  access_token: string;
  refresh_token: string;
  user: User;
}

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null);
  const isAuthenticated = ref(false);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Actions
  const login = async (employeeId: string, password: string) => {
    loading.value = true;
    error.value = null;
    
    try {
      console.log('Calling API:', API_ENDPOINTS.LOGIN, { employee_id: employeeId });
      const response = await apiClient.post(
        API_ENDPOINTS.LOGIN,
        { employee_id: employeeId, password }
      );
      
      console.log('✅ API Response Status:', response.status);
      console.log('✅ API Response Data:', response.data);
      
      const data = response.data;
      
      // Handle both possible response structures
      const accessToken = data?.access_token || data?.data?.access_token;
      const refreshToken = data?.refresh_token || data?.data?.refresh_token;
      const userData = data?.user || data?.data?.user;
      const isSuccess = data?.success !== undefined ? data.success : true;
      
      if (accessToken && refreshToken) {
        console.log('✅ Tokens received, storing...');
        
        // Store tokens
        localStorage.setItem('access_token', accessToken);
        localStorage.setItem('refresh_token', refreshToken);
        
        // Update state
        if (userData) {
          user.value = userData;
          console.log('✅ User data stored:', userData);
        }
        isAuthenticated.value = true;
        
        console.log('✅ Login successful!');
        return { success: true, user: userData };
      }
      
      console.error('❌ Login failed - no tokens in response:', data);
      throw new Error(data?.message || 'Login failed - no access token received');
    } catch (err: any) {
      console.group('🔴 Login Error Details');
      console.error('Error Object:', err);
      console.error('Error Response:', err.response);
      console.error('Error Status:', err.response?.status);
      console.error('Error Data:', err.response?.data);
      console.error('Error Message:', err.message);
      console.groupEnd();
      
      error.value = err.response?.data?.message || 
                    err.response?.data?.error || 
                    err.message || 
                    'Login failed';
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    // Clear tokens
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    
    // Reset state
    user.value = null;
    isAuthenticated.value = false;
    error.value = null;
    
    // Redirect to login
    window.location.href = '/';
  };

  const checkAuth = () => {
    const token = localStorage.getItem('access_token');
    isAuthenticated.value = !!token;
    return isAuthenticated.value;
  };

  return {
    // State
    user,
    isAuthenticated,
    loading,
    error,
    
    // Actions
    login,
    logout,
    checkAuth,
  };
});

