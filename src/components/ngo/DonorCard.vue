<template>
  <button
    type="button"
    class="surface-card flex w-full items-center gap-4 rounded-2xl border p-4 text-left shadow-theme-sm transition hover:shadow-theme-md"
    @click="emit('click')"
  >
    <Avatar :src="donor.avatar" :name="donor.name" size="lg" />
    <div class="min-w-0 flex-1">
      <div class="flex items-center gap-2">
        <p class="truncate font-semibold text-heading">{{ donor.name }}</p>
        <Badge v-if="donor.recurring" color="brand" icon="repeat">{{ t('donors.recurring') }}</Badge>
      </div>
      <p class="mt-0.5 truncate text-xs text-muted">{{ donor.email }}</p>
      <p class="mt-1 text-xs text-muted">{{ t('donors.since', { date: formatDate(donor.since, lang) }) }}</p>
    </div>
    <div class="text-right">
      <p class="text-base font-bold text-brand-600 dark:text-brand-400">{{ formatCurrency(donor.totalDonated, lang) }}</p>
      <p class="text-xs text-muted">{{ t('donors.donationsCount', { count: donor.donationCount }) }}</p>
    </div>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Donor } from '@/data/types'
import { formatCurrency, formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'

defineProps<{ donor: Donor }>()
const emit = defineEmits<{ (e: 'click'): void }>()

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
</script>
