<template>
  <div class="skeleton-card">
    <div class="skeleton-card-header">
      <SkeletonLoader variant="avatar" class="skeleton-avatar-small" />
      <div class="skeleton-card-title">
        <SkeletonLoader variant="text" class="skeleton-line-title" />
      </div>
    </div>
    <div class="skeleton-card-content">
      <SkeletonLoader variant="text" class="skeleton-line" />
      <SkeletonLoader variant="text" class="skeleton-line" />
      <SkeletonLoader variant="text" class="skeleton-line-short" />
    </div>
  </div>
</template>

<script setup lang="ts">
import SkeletonLoader from './SkeletonLoader.vue'
</script>

<style scoped>
.skeleton-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 1.5rem;
}

.skeleton-card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.skeleton-avatar-small {
  width: 48px;
  height: 48px;
}

.skeleton-card-title {
  flex: 1;
}

.skeleton-line-title {
  height: 24px;
  width: 60%;
}

.skeleton-line {
  height: 16px;
  margin-bottom: 0.75rem;
  width: 100%;
}

.skeleton-line-short {
  height: 16px;
  width: 50%;
}
</style>

