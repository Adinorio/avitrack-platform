<template>
  <div class="skeleton-list">
    <div v-for="i in count" :key="i" class="skeleton-list-item">
      <SkeletonLoader variant="avatar" class="skeleton-avatar-medium" />
      <div class="skeleton-item-content">
        <SkeletonLoader variant="text" class="skeleton-line-medium" />
        <SkeletonLoader variant="text" class="skeleton-line-short" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SkeletonLoader from './SkeletonLoader.vue'

defineProps<{
  count?: number
}>()
</script>

<style scoped>
.skeleton-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.skeleton-list-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--color-card);
  border-radius: 8px;
  border: 1px solid var(--color-border);
}

.skeleton-avatar-medium {
  width: 40px;
  height: 40px;
}

.skeleton-item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skeleton-line-medium {
  height: 18px;
  width: 70%;
}

.skeleton-line-short {
  height: 14px;
  width: 40%;
}
</style>

