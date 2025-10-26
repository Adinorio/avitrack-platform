<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { computed, ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useUserPreferencesStore } from '@/stores/userPreferences'

const router = useRouter()
const route = useRoute()
const preferencesStore = useUserPreferencesStore()
const { t } = useI18n()

const emit = defineEmits<{
  itemClick: []
}>()

const isMobile = ref(window.innerWidth < 768)

onMounted(() => {
  const updateMobile = () => {
    isMobile.value = window.innerWidth < 768
  }
  window.addEventListener('resize', updateMobile)
})

const menuItems = computed(() => [
  { path: '/app', icon: 'HomeFilled', label: t('nav.dashboard'), key: 'dashboard' },
  { path: '/app/species', icon: 'Menu', label: t('nav.species'), key: 'species' },
  { path: '/app/sites', icon: 'Location', label: t('nav.sites'), key: 'sites' },
  { path: '/app/census', icon: 'DataAnalysis', label: t('nav.census'), key: 'census' },
  { path: '/app/images', icon: 'Picture', label: t('nav.images'), key: 'images' },
  { path: '/app/analytics', icon: 'TrendCharts', label: t('nav.analytics'), key: 'analytics' },
])

const isActive = (path: string) => {
  return route.path === path
}

const isCollapsed = computed(() => preferencesStore.preferences.sidebar_collapsed)

const navigate = (path: string) => {
  router.push(path)
  emit('itemClick')
}
</script>

<template>
  <div class="sidebar" :class="{ collapsed: isCollapsed, mobile: isMobile }">
    <nav class="sidebar-nav">
      <div
        v-for="item in menuItems"
        :key="item.key"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
        @click="navigate(item.path)"
      >
        <el-icon class="nav-icon"><component :is="item.icon" /></el-icon>
        <span class="nav-label">{{ item.label }}</span>
      </div>
    </nav>
  </div>
</template>

<script lang="ts">
import {
  HomeFilled,
  Location,
  DataAnalysis,
  Picture,
  TrendCharts,
  Menu
} from '@element-plus/icons-vue'

export default {
  components: {
    HomeFilled,
    Location,
    DataAnalysis,
    Picture,
    TrendCharts,
    Menu
  }
}
</script>

<style scoped>
.sidebar {
  height: 100%;
  width: 100%;
  overflow-x: hidden; /* Prevent text from spilling during animation */
}

.sidebar-nav {
  padding: 1rem 0;
}

.sidebar.mobile .sidebar-nav {
  padding: 0.5rem 0;
}

.nav-item {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0.75rem 0;
  padding-left: 23px; /* Fixed position - same as collapsed center */
  color: var(--color-text-secondary);
  cursor: pointer;
  border-right: 3px solid transparent;
  position: relative;
  min-height: 48px;
  transition: border-color 0.3s ease;
}

.nav-item:hover {
  background: rgba(74, 144, 226, 0.1);
  color: var(--color-primary);
}

.nav-item.active {
  background: rgba(74, 144, 226, 0.15);
  color: var(--color-primary);
  border-right-color: var(--color-primary);
  font-weight: 600;
}

.nav-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 23px; /* Always at this position */
}

.nav-label {
  font-size: 0.875rem;
  white-space: nowrap;
  margin-left: 0.75rem;
  padding-left: 28px; /* 24px icon + 4px gap */
  opacity: 1;
  max-width: 200px;
  /* Slower fade for smoother feel */
  transition: opacity 0.5s ease-out, max-width 0s, margin 0s, padding 0s;
}

/* Collapsed state */
.sidebar.collapsed .nav-item {
  padding-left: 23px; /* Icon stays at 23px from left */
}

.sidebar.collapsed .nav-label {
  opacity: 0;
  max-width: 0;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

/* Mobile: Show icons + labels in drawer */
.sidebar.mobile .nav-item {
  justify-content: flex-start;
  padding: 1rem 1.5rem;
  padding-left: 1.5rem;
  align-items: center;
}

.sidebar.mobile .nav-icon {
  position: static;
  margin-right: 0.75rem;
  flex-shrink: 0;
}

.sidebar.mobile .nav-label {
  display: block;
  opacity: 1;
  max-width: none;
  margin: 0;
  padding: 0;
  font-size: 0.95rem;
}

.sidebar.mobile .nav-item.active {
  border-right: none;
  background: rgba(74, 144, 226, 0.15);
  font-weight: 600;
}

.sidebar.mobile .nav-item:hover {
  background: rgba(74, 144, 226, 0.1);
}

.sidebar.mobile .nav-item:active {
  background: rgba(74, 144, 226, 0.2);
  transform: scale(0.98);
}
</style>
