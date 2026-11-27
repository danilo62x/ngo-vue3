<template>
  <div class="flex flex-col items-center text-center">
    <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
      <IconBase :name="icon" :size="26" />
    </span>
    <span class="mt-4 text-3xl font-bold text-heading sm:text-4xl">{{ value }}</span>
    <span class="mt-1 text-sm text-muted">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{
  value: string | number
  label: string
  icon: string
}>()
</script>
