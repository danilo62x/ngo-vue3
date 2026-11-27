<template>
  <div class="flex items-center gap-3 py-3">
    <Avatar :name="donation.donorName" size="sm" />
    <div class="min-w-0 flex-1">
      <p class="truncate text-sm font-medium text-heading">{{ donation.donorName }}</p>
      <p class="truncate text-xs text-muted">{{ donation.campaignTitle }}</p>
    </div>
    <div class="flex flex-col items-end gap-1">
      <span class="flex items-center gap-1 text-sm font-semibold text-heading">
        <IconBase v-if="donation.type === 'recorrente'" name="repeat" :size="13" class="text-brand-500" />
        {{ formatCurrency(donation.amount, lang) }}
      </span>
      <span class="text-[11px] text-muted">{{ formatDate(donation.date, lang) }}</span>
    </div>
    <div class="hidden sm:block">
      <StatusPill :status="donation.status" kind="donationStatus" />
    </div>
    <span class="sr-only">{{ t(`donationStatus.${donation.status}`) }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Donation } from '@/data/types'
import { formatCurrency, formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from './StatusPill.vue'

defineProps<{ donation: Donation }>()

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
</script>
