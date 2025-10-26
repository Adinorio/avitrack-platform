<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()

const menuItems = computed(() => [
  { path: '/app/dashboard', icon: 'HomeFilled', label: t('nav.dashboard'), key: 'dashboard' },
  { path: '/app/species', icon: 'Menu', label: t('nav.species'), key: 'species' },
  { path: '/app/sites', icon: 'Location', label: t('nav.sites'), key: 'sites' },
  { path: '/app/analytics', icon: 'TrendCharts', label: t('nav.analytics'), key: 'analytics' },
])

const navigate = (path: string) => {
  router.push(path)
}

const isActive = (path: string) => {
  return route.path === path || (path === '/app/dashboard' && route.path === '/app')
}
</script>

<template>
  <nav class="bottom-navbar">
    <div
      v-for="item in menuItems"
      :key="item.key"
      class="nav-item"
      :class="{ active: isActive(item.path) }"
      @click="navigate(item.path)"
    >
      <el-icon size="24"><component :is="item.icon" /></el-icon>
      <span class="nav-label">{{ item.label }}</span>
    </div>
  </nav>
</template>

<style scoped>
.bottom-navbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: var(--color-card);
  border-top: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0.5rem 0;
  z-index: 1000;
  box-shadow: var(--shadow-md);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  color: var(--color-text-secondary);
  border-radius: 8px;
  transition: color 0.2s, background 0.2s;
}

.nav-item:hover {
  color: var(--color-primary);
  background: rgba(74, 144, 226, 0.1);
}

.nav-item.active {
  color: var(--color-primary);
}

.nav-label {
  font-size: 0.625rem;
  font-weight: 500;
}
</style>

<script lang="ts">
import {
  HomeFilled,
  Location,
  TrendCharts,
  Menu
} from '@element-plus/icons-vue'

export default {
  components: {
    HomeFilled,
    Location,
    TrendCharts,
    Menu
  }
}
</script>

