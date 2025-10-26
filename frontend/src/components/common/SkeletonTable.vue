<template>
  <div class="skeleton-table">
    <div class="skeleton-table-header">
      <SkeletonLoader variant="text" 
        v-for="i in columns" 
        :key="i" 
        class="skeleton-header-cell" 
      />
    </div>
    <div class="skeleton-table-body">
      <div 
        v-for="i in rows" 
        :key="i" 
        class="skeleton-table-row"
      >
        <SkeletonLoader 
          v-for="j in columns" 
          :key="j" 
          variant="text" 
          class="skeleton-table-cell" 
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SkeletonLoader from './SkeletonLoader.vue'

defineProps<{
  columns?: number
  rows?: number
}>()
</script>

<style scoped>
.skeleton-table {
  width: 100%;
}

.skeleton-table-header {
  display: grid;
  grid-template-columns: repeat(var(--cols, 4), 1fr);
  gap: 1rem;
  padding: 1rem;
  background: var(--color-surface-elevated);
  border-radius: 8px 8px 0 0;
}

.skeleton-header-cell {
  height: 20px;
  width: 100%;
}

.skeleton-table-body {
  display: flex;
  flex-direction: column;
}

.skeleton-table-row {
  display: grid;
  grid-template-columns: repeat(var(--cols, 4), 1fr);
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.skeleton-table-cell {
  height: 18px;
  width: 80%;
}
</style>

