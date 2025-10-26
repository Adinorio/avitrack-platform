/**
 * User Preferences Store - Pinia
 */

import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import apiClient, { API_ENDPOINTS } from '@/services/api';

interface UserPreferences {
  theme: 'light' | 'dark';
  language: 'en' | 'tl' | 'es';
  sidebar_collapsed: boolean;
  items_per_page: number;
  timezone: string;
}

interface PreferencesResponse {
  success: boolean;
  data: UserPreferences;
}

export const useUserPreferencesStore = defineStore('userPreferences', () => {
  // Load initial theme from localStorage
  const getSavedTheme = (): 'light' | 'dark' => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedTheme = localStorage.getItem('theme');
      return (savedTheme === 'dark' || savedTheme === 'light') ? savedTheme : 'light';
    }
    return 'light';
  };

  // Auto-detect user's timezone from browser/system
  const getDetectedTimezone = (): string => {
    if (typeof window !== 'undefined' && window.Intl) {
      try {
        const detectedTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
        console.log('🌍 Auto-detected timezone:', detectedTZ);
        return detectedTZ;
      } catch (error) {
        console.warn('Failed to detect timezone, using fallback');
      }
    }
    return 'Asia/Manila'; // Fallback for SSR or if detection fails
  };

  // Sync theme with DOM
  const applyTheme = (theme: 'light' | 'dark') => {
    if (typeof window !== 'undefined') {
      const htmlElement = document.documentElement;
      htmlElement.classList.remove('light', 'dark');
      htmlElement.classList.add(theme);
      localStorage.setItem('theme', theme);
    }
  };

  // Initialize theme immediately
  const initialTheme = getSavedTheme();
  applyTheme(initialTheme);

  // State
  const preferences = ref<UserPreferences>({
    theme: initialTheme,
    language: 'en',
    sidebar_collapsed: true,
    items_per_page: 25,
    timezone: getDetectedTimezone(),
  });

  const loading = ref(false);
  const error = ref<string | null>(null);

  // Watch for theme changes and apply
  watch(
    () => preferences.value.theme,
    (newTheme) => {
      applyTheme(newTheme);
    },
    { immediate: true }
  );

  // Actions
  const fetchPreferences = async () => {
    loading.value = true;
    error.value = null;
    
    try {
      const response = await apiClient.get<PreferencesResponse>(
        API_ENDPOINTS.USER_PREFERENCES
      );
      
      const data = response.data;
      
      if (data.success) {
        preferences.value = data.data;
        return { success: true, preferences: data.data };
      }
      
      throw new Error('Failed to fetch preferences');
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message || 'Failed to fetch preferences';
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  const updatePreferences = async (updates: Partial<UserPreferences>) => {
    loading.value = true;
    error.value = null;
    
    try {
      const response = await apiClient.put(
        API_ENDPOINTS.USER_PREFERENCES,
        updates
      );
      
      const data = response.data;
      
      if (data.success) {
        preferences.value = { ...preferences.value, ...data.data };
        return { success: true, preferences: data.data };
      }
      
      throw new Error('Failed to update preferences');
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message || 'Failed to update preferences';
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  // Quick update methods
  const toggleTheme = async () => {
    const newTheme = preferences.value.theme === 'light' ? 'dark' : 'light';
    return updatePreferences({ theme: newTheme });
  };

  const toggleSidebar = async () => {
    return updatePreferences({ sidebar_collapsed: !preferences.value.sidebar_collapsed });
  };

  const setLanguage = async (language: 'en' | 'tl' | 'es') => {
    return updatePreferences({ language });
  };

  return {
    // State
    preferences,
    loading,
    error,
    
    // Actions
    fetchPreferences,
    updatePreferences,
    toggleTheme,
    toggleSidebar,
    setLanguage,
  };
});

