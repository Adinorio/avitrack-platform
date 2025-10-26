/**
 * Axios API Client for AVITRACK
 */

import axios from 'axios';
import type { AxiosInstance } from 'axios';
import API_CONFIG, { API_ENDPOINTS } from '@/config/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    // Handle 401 Unauthorized (token expired)
    if (error.response?.status === 401) {
      // Try to refresh token or redirect to login
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/';
    }
    
    // Handle other errors
    return Promise.reject(error);
  }
);

export default apiClient;
export { API_ENDPOINTS };

