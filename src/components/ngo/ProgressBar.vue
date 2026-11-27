<template>
  <div
    class="w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"
    :class="height === 'sm' ? 'h-1.5' : 'h-2'"
  >
    <div class="h-full rounded-full transition-all" :class="FILL[color]" :style="{ width: `${pct}%` }" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    color?: 'brand' | 'success' | 'warning'
    height?: 'sm' | 'md'
  }>(),
  { color: 'brand', height: 'md' }
)

const FILL = {
  brand: 'bg-brand-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
}

const pct = computed(() => Math.min(100, Math.max(0, props.value)))
</script>
