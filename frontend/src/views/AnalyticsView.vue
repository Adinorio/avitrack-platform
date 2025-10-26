<template>
  <div class="analytics-view">
    <el-alert
      :title="$t('common.coming_soon')"
      :description="$t('coming_soon.analytics_description')"
      type="info"
      :closable="false"
    />
  </div>
</template>

<style scoped>
.analytics-view {
  background: var(--color-card);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-border);
}

/* Override Element Plus alert for theme-aware colors */
:deep(.el-alert) {
  background-color: var(--color-card);
  border-color: var(--color-border);
  color: var(--color-text);
}

:deep(.el-alert__title) {
  color: var(--color-text);
}

:deep(.el-alert__description) {
  color: var(--color-text-secondary);
}
</style>

