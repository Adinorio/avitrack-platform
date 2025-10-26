<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useUserPreferencesStore } from '@/stores/userPreferences'
import TopNavbar from './TopNavbar.vue'
import Sidebar from './Sidebar.vue'
import BottomNavbar from './BottomNavbar.vue'

const preferencesStore = useUserPreferencesStore()

const isMobile = ref(window.innerWidth < 768)
const sidebarVisible = ref(false)

const updateMobile = () => {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  window.addEventListener('resize', updateMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateMobile)
})
</script>

<template>
  <div class="main-layout">
    <!-- Top Navigation Bar (Always Visible) -->
      <TopNavbar 
        @toggleSidebar="sidebarVisible = !sidebarVisible"
      />

    <div class="layout-container" :class="{ 'sidebar-collapsed': preferencesStore.preferences.sidebar_collapsed }">
      <!-- Sidebar (Desktop) -->
      <aside 
        v-if="!isMobile" 
        class="sidebar-desktop"
        :class="{ 'collapsed': preferencesStore.preferences.sidebar_collapsed }"
      >
        <Sidebar />
      </aside>

      <!-- Main Content Area -->
      <main class="main-content">
        <router-view />
      </main>
    </div>

    <!-- Sidebar Drawer (Mobile) -->
    <el-drawer
      v-model="sidebarVisible"
      :title="$t('nav.menu')"
      direction="rtl"
      size="auto"
      class="mobile-sidebar-drawer"
    >
      <Sidebar @item-click="sidebarVisible = false" />
    </el-drawer>

    <!-- Bottom Navigation (Mobile) -->
    <BottomNavbar v-if="isMobile" />
  </div>
</template>

<style scoped>
.main-layout {
  min-height: 100vh;
  background-color: var(--color-background);
}

.layout-container {
  display: flex;
  padding-top: 60px; /* Height of top navbar */
}

.main-content {
  flex: 1;
  padding: 2rem;
  margin-left: 250px; /* Sidebar width */
  transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.layout-container.sidebar-collapsed .main-content {
  margin-left: 70px; /* Collapsed sidebar width */
}

/* Desktop Sidebar */
.sidebar-desktop {
  position: fixed;
  left: 0;
  top: 60px; /* Below top nav */
  height: calc(100vh - 60px);
  width: 250px;
  background: var(--color-card);
  border-right: 1px solid var(--color-border);
  overflow-y: auto;
  overflow-x: hidden;
  z-index: 100;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.sidebar-desktop.collapsed {
  width: 70px;
}

/* Mobile drawer styles */
:deep(.mobile-sidebar-drawer) {
  height: 100vh;
  min-width: 280px;
  max-width: 320px;
}

:deep(.mobile-sidebar-drawer .el-drawer__body) {
  background: var(--color-card);
  color: var(--color-text);
  height: 100%;
  padding: 0;
}

:deep(.mobile-sidebar-drawer .el-drawer__header) {
  background: var(--color-card);
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text);
  margin-bottom: 0;
  padding: 1rem 1.5rem;
}

:deep(.mobile-sidebar-drawer .el-drawer__title) {
  color: var(--color-text);
  font-weight: 600;
}

:deep(.mobile-sidebar-drawer .el-drawer__close-btn) {
  color: var(--color-text);
}

/* Mobile Styles */
@media (max-width: 767px) {
  .main-content {
    margin-left: 0;
    padding: 1rem;
    padding-bottom: 80px; /* Space for bottom nav */
  }

  .layout-container.sidebar-collapsed .main-content {
    margin-left: 0;
  }
}
</style>

