<template>
  <div class="dashboard">
    <div class="welcome-card">
      <h2>{{ $t('dashboard.welcome') }}</h2>
      <p>{{ $t('dashboard.description') }}</p>
    </div>

    <div class="stats-grid">
      <el-card shadow="hover" class="stat-card">
        <template #header>
          <div class="card-header">
            <el-icon><Menu /></el-icon>
            <span>{{ $t('nav.species') }}</span>
          </div>
        </template>
        <div class="stat-content">
          <h3>--</h3>
          <p>{{ $t('dashboard.total_species') }}</p>
        </div>
      </el-card>

      <el-card shadow="hover" class="stat-card">
        <template #header>
          <div class="card-header">
            <el-icon><Location /></el-icon>
            <span>{{ $t('nav.sites') }}</span>
          </div>
        </template>
        <div class="stat-content">
          <h3>--</h3>
          <p>{{ $t('dashboard.active_sites') }}</p>
        </div>
      </el-card>

      <el-card shadow="hover" class="stat-card">
        <template #header>
          <div class="card-header">
            <el-icon><DataAnalysis /></el-icon>
            <span>{{ $t('nav.census') }}</span>
          </div>
        </template>
        <div class="stat-content">
          <h3>--</h3>
          <p>{{ $t('dashboard.recent_census') }}</p>
        </div>
      </el-card>

      <el-card shadow="hover" class="stat-card">
        <template #header>
          <div class="card-header">
            <el-icon><Picture /></el-icon>
            <span>{{ $t('nav.images') }}</span>
          </div>
        </template>
        <div class="stat-content">
          <h3>--</h3>
          <p>{{ $t('dashboard.processed_images') }}</p>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Menu, Location, DataAnalysis, Picture } from '@element-plus/icons-vue'
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Override Element Plus card colors for both themes */
:deep(.el-card) {
  background-color: var(--color-surface);
  border-color: var(--color-border);
  color: var(--color-text);
}

:deep(.el-card__header) {
  background-color: var(--color-surface-elevated);
  border-bottom-color: var(--color-border);
  color: var(--color-text);
}

:deep(.el-card__body) {
  background-color: transparent;
  color: var(--color-text) !important;
}

/* Dark mode specific */
.dark :deep(.el-card) {
  background-color: var(--color-card);
}

.dark :deep(.el-card__header) {
  background-color: var(--color-surface);
}

.welcome-card {
  background: var(--gradient-primary);
  color: var(--gradient-text);
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: var(--shadow-md);
}

.welcome-card h2 {
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
}

.welcome-card p {
  margin: 0;
  opacity: 0.9;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: var(--color-text);
}

.card-header span {
  color: var(--color-text);
}

.card-header .el-icon {
  color: var(--color-primary);
}

.stat-content h3 {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
  color: var(--color-primary);
}

.stat-content p {
  margin: 0.5rem 0 0 0;
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .welcome-card {
    padding: 1.5rem;
  }

  .welcome-card h2 {
    font-size: 1.5rem;
  }
}
</style>

