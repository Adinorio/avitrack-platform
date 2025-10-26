<script setup lang="ts">
import { useUserPreferencesStore } from '@/stores/userPreferences'
import { useAuthStore } from '@/stores/auth'
import { useI18n } from 'vue-i18n'

const preferencesStore = useUserPreferencesStore()
const authStore = useAuthStore()
const { t } = useI18n()

const emit = defineEmits<{
  toggleSidebar: []
}>()

const toggleSidebar = () => {
  preferencesStore.toggleSidebar()
}

const toggleTheme = () => {
  preferencesStore.toggleTheme()
}

const handleLogout = async () => {
  await authStore.logout()
}
</script>

<template>
  <nav class="top-navbar">
    <div class="navbar-left">
      <!-- Mobile Menu Button -->
      <el-button
        text
        @click="$emit('toggleSidebar')"
        class="mobile-menu-btn"
      >
        <el-icon size="20"><Menu /></el-icon>
      </el-button>

      <!-- Desktop Collapse Button -->
      <el-button
        text
        @click="toggleSidebar"
        class="collapse-btn"
        :title="preferencesStore.preferences.sidebar_collapsed ? $t('preferences.expand_sidebar') : $t('preferences.collapse_sidebar')"
      >
        <el-icon size="18"><Expand v-if="preferencesStore.preferences.sidebar_collapsed" /><Fold v-else /></el-icon>
      </el-button>

      <!-- Logo & Title -->
      <div class="navbar-brand">
        <h2>{{ $t('common.app_name') }}</h2>
      </div>
    </div>

    <div class="navbar-right">
      <!-- Theme Toggle -->
      <el-button
        text
        circle
        class="theme-toggle-btn"
        @click="toggleTheme"
        :title="preferencesStore.preferences.theme === 'dark' ? $t('theme.switch_to_light') : $t('theme.switch_to_dark')"
      >
        <el-icon size="20">
          <Sunny v-if="preferencesStore.preferences.theme === 'dark'" />
          <Moon v-else />
        </el-icon>
      </el-button>

      <!-- User Menu -->
      <el-dropdown trigger="click">
        <span class="user-dropdown">
          <el-avatar :size="32">{{ authStore.user?.first_name?.[0] || 'U' }}</el-avatar>
          <span class="user-name">{{ authStore.user?.first_name }} {{ authStore.user?.last_name }}</span>
          <el-icon><ArrowDown /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>
              <el-icon><User /></el-icon>
              {{ $t('preferences.profile') }}
            </el-dropdown-item>
            <el-dropdown-item>
              <el-icon><Setting /></el-icon>
              {{ $t('preferences.settings') }}
            </el-dropdown-item>
            <el-dropdown-item divided @click="handleLogout">
              <el-icon><SwitchButton /></el-icon>
              {{ $t('common.logout') }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </nav>
</template>

<script lang="ts">
import {
  Menu,
  Fold,
  Expand,
  Sunny,
  Moon,
  User,
  Setting,
  SwitchButton,
  ArrowDown
} from '@element-plus/icons-vue'

export default {
  components: {
    Menu,
    Fold,
    Expand,
    Sunny,
    Moon,
    User,
    Setting,
    SwitchButton,
    ArrowDown
  }
}
</script>

<style scoped>
.top-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: var(--color-card);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  z-index: 1000;
  box-shadow: var(--shadow-sm);
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.navbar-brand {
  margin-left: 0.5rem; /* Extra space after collapse button */
}

.navbar-brand h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-primary);
  margin: 0;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  transition: background 0.2s;
}

.user-dropdown:hover {
  background: var(--color-surface-elevated);
}

.user-name {
  font-size: 0.875rem;
  color: var(--color-text);
  font-weight: 500;
}

/* Button hover states - simplified with Element Plus dark mode */
:deep(.el-button--text:hover) {
  background-color: rgba(74, 144, 226, 0.1);
}

:deep(.el-button.is-circle:hover) {
  background-color: rgba(74, 144, 226, 0.1);
}

/* Hide mobile menu button on desktop */
@media (min-width: 768px) {
  .mobile-menu-btn {
    display: none;
  }
}

/* Hide collapse button on mobile */
@media (max-width: 767px) {
  .collapse-btn {
    display: none;
  }
}

/* Avatar theming */
:deep(.el-avatar) {
  background-color: var(--color-primary);
  color: white;
}

/* Icon colors - Element Plus handles dark mode automatically */
.navbar-left .el-icon,
.navbar-right .el-icon,
.user-dropdown .el-icon {
  color: var(--color-text);
}
</style>

