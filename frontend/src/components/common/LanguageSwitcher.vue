<template>
  <el-dropdown @command="changeLanguage">
    <span class="language-switcher">
      <el-icon><Document /></el-icon>
      <span>{{ currentLanguage }}</span>
      <el-icon class="el-icon--right"><ArrowDown /></el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item 
          v-for="lang in languages" 
          :key="lang.code"
          :command="lang.code"
          :disabled="lang.code === currentLocale"
        >
          {{ lang.name }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useUserPreferencesStore } from '@/stores/userPreferences'
import { useNotificationStore } from '@/stores/notification'
import { Document, ArrowDown } from '@element-plus/icons-vue'

const { locale } = useI18n()
const preferencesStore = useUserPreferencesStore()
const notification = useNotificationStore()

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tl', name: 'Tagalog' },
  { code: 'es', name: 'Español' }
]

const currentLocale = computed(() => locale.value)
const currentLanguage = computed(() => {
  return languages.find(l => l.code === locale.value)?.name || 'English'
})

const changeLanguage = async (langCode: string) => {
  locale.value = langCode
  localStorage.setItem('language', langCode)
  await preferencesStore.setLanguage(langCode as 'en' | 'tl' | 'es')
  notification.success(`Language switched to ${languages.find(l => l.code === langCode)?.name}`)
}
</script>

<style scoped>
.language-switcher {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  color: var(--color-text);
}

.language-switcher:hover {
  background: var(--color-surface-elevated);
}
</style>

