<template>
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h1 class="text-3xl font-bold text-heading sm:text-4xl">{{ t('campaigns.title') }}</h1>
      <p class="mt-3 text-muted">{{ t('campaigns.subtitle') }}</p>
    </div>

    <!-- Search -->
    <div class="mx-auto mt-8 max-w-md">
      <div class="relative">
        <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
          <IconBase name="search" :size="18" />
        </span>
        <input
          v-model="query"
          :placeholder="t('campaigns.searchPlaceholder')"
          class="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent pl-11 pr-3 text-sm text-body"
        />
      </div>
    </div>

    <!-- Cause filters -->
    <div class="mt-6 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition"
        :class="cause === '' ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:border-brand-300'"
        @click="cause = ''"
      >
        {{ t('campaigns.allCauses') }}
      </button>
      <button
        v-for="c in CAUSES"
        :key="c"
        type="button"
        class="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition"
        :class="cause === c ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:border-brand-300'"
        @click="cause = cause === c ? '' : c"
      >
        <IconBase :name="CAUSE_META[c].icon" :size="15" />
        {{ t(`causes.${c}`) }}
      </button>
    </div>

    <!-- Grid -->
    <div v-if="visible.length === 0" class="mt-10">
      <EmptyState icon="target" :title="t('campaigns.emptyTitle')" :description="t('campaigns.emptyDesc')" />
    </div>
    <div v-else class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <CampaignCard v-for="c in visible" :key="c.id" :campaign="c" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useNgoStore } from '@/stores/ngo'
import { filterCampaigns } from '@/data/query'
import { CAUSES, CAUSE_META, type Cause } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'
import CampaignCard from '@/components/ngo/CampaignCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const { t } = useI18n()
usePageTitle(() => t('nav.campaigns'))
const store = useNgoStore()
const cause = ref<Cause | ''>('')
const query = ref('')

const visible = computed(() =>
  filterCampaigns(store.campaigns, { cause: cause.value, query: query.value, status: '' }).filter(
    (c) => c.status !== 'rascunho'
  )
)
</script>
