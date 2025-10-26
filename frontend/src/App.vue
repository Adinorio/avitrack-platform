<script setup lang="ts">
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import { ElConfigProvider } from 'element-plus'
import { useUserPreferencesStore } from '@/stores/userPreferences'

const preferencesStore = useUserPreferencesStore()

// Computed property to determine if dark mode is active
const isDark = computed(() => preferencesStore.preferences.theme === 'dark')
</script>

<template>
  <el-config-provider :z-index="3000">
    <RouterView />
  </el-config-provider>
</template>

<style scoped>
/* App styles are in main.css */
</style>
