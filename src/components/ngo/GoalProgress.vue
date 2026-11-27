<template>
  <div>
    <div v-if="showLabels" class="flex items-end justify-between gap-2">
      <span class="font-bold text-heading" :class="size === 'sm' ? 'text-base' : 'text-lg'">
        {{ formatCurrency(raised, lang) }}
      </span>
      <span class="text-xs text-muted">
        {{ t('campaign.ofGoal', { goal: formatCurrency(goal, lang) }) }}
      </span>
    </div>
    <div
      class="mt-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"
      :class="size === 'sm' ? 'h-1.5' : 'h-2.5'"
    >
      <div
        class="h-full rounded-full transition-all"
        :class="complete ? 'bg-success-500' : 'bg-brand-500'"
        :style="{ width: `${pct}%` }"
      />
    </div>
    <div v-if="showLabels" class="mt-2 flex items-center justify-between text-xs">
      <span class="font-medium text-brand-600 dark:text-brand-400">{{ t('campaign.percentRaised', { pct }) }}</span>
      <span v-if="donors != null" class="text-muted">{{ t('campaign.donorsCount', { count: donors }) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatCurrency, percent } from '@/lib/format'

const props = withDefaults(
  defineProps<{
    raised: number
    goal: number
    donors?: number
    size?: 'sm' | 'md'
    showLabels?: boolean
  }>(),
  { size: 'md', showLabels: true }
)

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const pct = computed(() => percent(props.raised, props.goal))
const complete = computed(() => pct.value >= 100)
</script>
