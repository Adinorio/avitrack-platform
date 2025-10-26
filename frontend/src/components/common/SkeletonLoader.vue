<template>
  <div class="skeleton-loader" :class="`skeleton-${variant}`">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  variant?: 'default' | 'card' | 'text' | 'avatar' | 'image'
}>()
</script>

<style scoped>
.skeleton-loader {
  animation: shimmer 1.5s ease-in-out infinite;
  background: linear-gradient(
    90deg,
    var(--color-surface) 0%,
    var(--color-surface-elevated) 50%,
    var(--color-surface) 100%
  );
  background-size: 200% 100%;
}

.dark .skeleton-loader {
  background: linear-gradient(
    90deg,
    var(--color-surface) 0%,
    var(--color-surface-elevated) 50%,
    var(--color-surface) 100%
  );
  background-size: 200% 100%;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.skeleton-card {
  border-radius: 8px;
}

.skeleton-text {
  border-radius: 4px;
}

.skeleton-avatar {
  border-radius: 50%;
}

.skeleton-image {
  border-radius: 8px;
}
</style>

