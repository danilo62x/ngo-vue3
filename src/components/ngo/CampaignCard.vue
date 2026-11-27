<template>
  <article class="surface-card group flex flex-col overflow-hidden rounded-2xl border shadow-theme-sm transition hover:shadow-theme-md">
    <RouterLink :to="`/campanhas/${campaign.slug}`" class="relative block aspect-[16/10] overflow-hidden">
      <img
        :src="campaign.image"
        :alt="campaign.title"
        loading="lazy"
        class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      />
      <span class="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-heading backdrop-blur dark:bg-gray-900/80">
        <span :style="{ color: meta.color }">
          <IconBase :name="meta.icon" :size="13" :stroke-width="2.2" />
        </span>
        {{ t(`causes.${campaign.cause}`) }}
      </span>
      <span class="absolute right-3 top-3">
        <StatusPill :status="campaign.status" kind="campaignStatus" />
      </span>
    </RouterLink>

    <div class="flex flex-1 flex-col p-5">
      <RouterLink :to="`/campanhas/${campaign.slug}`">
        <h3 class="text-lg font-semibold text-heading transition group-hover:text-brand-600">
          {{ campaign.title }}
        </h3>
      </RouterLink>
      <p class="mt-2 line-clamp-2 flex-1 text-sm text-muted">{{ campaign.description }}</p>

      <div class="mt-4">
        <GoalProgress :raised="campaign.raised" :goal="campaign.goal" :donors="campaign.donors" size="sm" />
      </div>

      <RouterLink
        :to="`/doar?c=${campaign.slug}`"
        class="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600"
      >
        <IconBase name="heart" :size="16" :stroke-width="2.2" />
        {{ t('common.donateNow') }}
      </RouterLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Campaign } from '@/data/types'
import { CAUSE_META } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'
import GoalProgress from './GoalProgress.vue'
import StatusPill from './StatusPill.vue'

const props = defineProps<{ campaign: Campaign }>()

const { t } = useI18n()
const meta = computed(() => CAUSE_META[props.campaign.cause])
</script>
