<template>
  <span
    class="flex items-center justify-center rounded-xl bg-brand-500 text-white shadow-theme-sm"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <IconBase name="hand-heart" :size="iconSize" :stroke-width="2" />
  </span>
</template>

<script setup lang="ts">
import IconBase from '@/components/ui/IconBase.vue'

withDefaults(
  defineProps<{
    size?: number
    iconSize?: number
  }>(),
  { size: 36, iconSize: 18 }
)
</script>
