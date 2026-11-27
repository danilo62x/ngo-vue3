<template>
  <Badge :color="COLOR[status]" dot>
    {{ t(`${kind}.${status}`) }}
  </Badge>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Badge from '@/components/ui/Badge.vue'
import type { CampaignStatus, DonationStatus, ProjectStatus } from '@/data/types'

type AnyStatus = CampaignStatus | DonationStatus | ProjectStatus

defineProps<{
  status: AnyStatus
  kind: 'campaignStatus' | 'donationStatus' | 'projectStatus'
}>()

const { t } = useI18n()

const COLOR: Record<AnyStatus, 'brand' | 'success' | 'warning' | 'error' | 'gray'> = {
  // campaigns
  ativa: 'brand',
  concluida: 'success',
  rascunho: 'gray',
  // donations
  confirmada: 'success',
  pendente: 'warning',
  falha: 'error',
  // projects
  andamento: 'brand',
  planejado: 'warning',
  concluido: 'success',
}
</script>
