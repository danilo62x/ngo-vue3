<template>
  <div>
    <PageHeader :title="t('dashboard.title')" :subtitle="t('dashboard.welcome', { name: user?.name ?? '' })" />

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard :title="t('dashboard.kpis.monthRaised')" :value="formatCurrency(m.monthRaised, lang)" icon="hand-heart" accent="brand" trend="up" trend-value="9%" />
      <KpiCard :title="t('dashboard.kpis.activeDonors')" :value="m.activeDonors" icon="users" accent="info" trend="up" trend-value="4%" />
      <KpiCard :title="t('dashboard.kpis.recurring')" :value="m.recurringDonations" icon="repeat" accent="success" trend="up" trend-value="6%" />
      <KpiCard :title="t('dashboard.kpis.goal')" :value="`${m.goalProgress}%`" icon="target" accent="warning" />
    </div>

    <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.raisedTitle') }}</h3>
        <div class="mt-4">
          <ApexChart type="area" :height="300" :series="[{ name: t('dashboard.raised'), data: PERIOD_SERIES.raised }]" :options="periodOptions" />
        </div>
      </div>

      <div class="surface-card rounded-2xl border p-5">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.byCauseTitle') }}</h3>
        <div class="mt-4">
          <ApexChart type="donut" :height="300" :series="causeData.map((c) => c.amount)" :options="causeOptions" />
        </div>
      </div>
    </div>

    <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-semibold text-heading">{{ t('dashboard.activeCampaigns') }}</h3>
          <RouterLink to="/app/campanhas" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
        </div>
        <div class="mt-4 space-y-5">
          <div v-for="c in active" :key="c.id">
            <div class="mb-1.5 flex items-center justify-between gap-3">
              <span class="truncate text-sm font-medium text-heading">{{ c.title }}</span>
              <span class="shrink-0 text-xs text-muted">{{ t(`causes.${c.cause}`) }}</span>
            </div>
            <GoalProgress :raised="c.raised" :goal="c.goal" size="sm" :show-labels="false" />
            <div class="mt-1 flex items-center justify-between text-xs text-muted">
              <span>{{ formatCurrency(c.raised, lang) }} / {{ formatCurrency(c.goal, lang) }}</span>
              <span>{{ t('campaign.donorsCount', { count: c.donors }) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="surface-card rounded-2xl border p-5">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-semibold text-heading">{{ t('dashboard.recentDonations') }}</h3>
          <RouterLink to="/app/doacoes" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
        </div>
        <div class="mt-2 divide-y divide-themed">
          <DonationRow v-for="d in recent" :key="d.id" :donation="d" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useNgoStore } from '@/stores/ngo'
import { PERIOD_SERIES } from '@/data/mock'
import { computeMetrics, byCause, activeCampaigns, recentDonations } from '@/data/query'
import { CAUSE_META } from '@/data/types'
import { formatCurrency, formatCompact } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import KpiCard from '@/components/ngo/KpiCard.vue'
import ApexChart from '@/components/ui/ApexChart.vue'
import GoalProgress from '@/components/ngo/GoalProgress.vue'
import DonationRow from '@/components/ngo/DonationRow.vue'

const { t, locale } = useI18n()
usePageTitle(() => t('dashboard.title'))
const lang = computed(() => locale.value)
const auth = useAuthStore()
const store = useNgoStore()
const user = computed(() => auth.user)

const m = computed(() => computeMetrics(store.campaigns, store.donations, store.donors)).value
const causeData = computed(() => byCause(store.campaigns))
const active = computed(() => activeCampaigns(store.campaigns).slice(0, 4))
const recent = computed(() => recentDonations(store.donations, 6))

const periodOptions: ApexOptions = {
  chart: { type: 'area' },
  xaxis: { categories: PERIOD_SERIES.categories },
  yaxis: { labels: { formatter: (v: number) => formatCompact(v, lang.value) } },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  colors: ['#465fff'],
}

const causeOptions = computed<ApexOptions>(() => ({
  labels: causeData.value.map((c) => t(`causes.${c.cause}`)),
  colors: causeData.value.map((c) => CAUSE_META[c.cause].color),
  legend: { position: 'bottom' },
  plotOptions: { pie: { donut: { size: '68%' } } },
  tooltip: { y: { formatter: (v: number) => formatCurrency(v, lang.value) } },
}))
</script>
