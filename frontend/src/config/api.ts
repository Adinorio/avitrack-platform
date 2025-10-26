/**
 * API Configuration for AVITRACK
 */

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  API_VERSION: 'v1',
  TIMEOUT: 10000, // 10 seconds
} as const;

export const API_ENDPOINTS = {
  // Health
  HEALTH: `/api/${API_CONFIG.API_VERSION}/users/health/`,
  
  // Authentication
  LOGIN: `/api/${API_CONFIG.API_VERSION}/users/login/`,
  LOGOUT: `/api/${API_CONFIG.API_VERSION}/users/logout/`,
  
  // User
  CURRENT_USER: `/api/${API_CONFIG.API_VERSION}/users/me/`,
  USER_PREFERENCES: `/api/${API_CONFIG.API_VERSION}/users/preferences/`,
  
  // Future endpoints
  SPECIES: `/api/${API_CONFIG.API_VERSION}/fauna/species/`,
  SITES: `/api/${API_CONFIG.API_VERSION}/locations/sites/`,
  CENSUS: `/api/${API_CONFIG.API_VERSION}/fauna/census/`,
} as const;

export default API_CONFIG;

