<template>
  <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <span class="inline-flex items-center gap-2 rounded-full bg-success-50 px-3 py-1 text-xs font-medium text-success-700 dark:bg-success-500/15">
        <IconBase name="shield-check" :size="14" />
        {{ t('transparency.badge') }}
      </span>
      <h1 class="mt-4 text-3xl font-bold text-heading sm:text-4xl">{{ t('transparency.title') }}</h1>
      <p class="mt-3 text-muted">{{ t('transparency.subtitle') }}</p>
    </div>

    <div class="mt-12 grid gap-6 lg:grid-cols-2">
      <div class="surface-card rounded-2xl border p-6">
        <h2 class="text-base font-semibold text-heading">{{ t('transparency.useTitle') }}</h2>
        <p class="mt-1 text-sm text-muted">{{ t('transparency.useSubtitle') }}</p>
        <ApexChart type="donut" :height="300" :series="USE_OF_FUNDS.map((u) => u.value)" :options="useOptions" />
      </div>

      <div class="surface-card rounded-2xl border p-6">
        <h2 class="text-base font-semibold text-heading">{{ t('transparency.byCauseTitle') }}</h2>
        <p class="mt-1 text-sm text-muted">{{ t('transparency.byCauseSubtitle', { total: formatCurrency(totalRaised, lang) }) }}</p>
        <ApexChart type="donut" :height="300" :series="causeData.map((c) => c.amount)" :options="causeOptions" />
      </div>
    </div>

    <div class="surface-card mt-6 rounded-2xl border p-6">
      <h2 class="text-base font-semibold text-heading">{{ t('transparency.evolutionTitle') }}</h2>
      <ApexChart type="area" :height="300" :series="[{ name: t('transparency.raised'), data: PERIOD_SERIES.raised }]" :options="periodOptions" />
    </div>

    <!-- Reports -->
    <div class="mt-12">
      <h2 class="text-xl font-bold text-heading">{{ t('transparency.reportsTitle') }}</h2>
      <div class="mt-5 grid gap-4 sm:grid-cols-2">
        <a
          v-for="r in REPORTS"
          :key="r.key"
          href="#"
          class="surface-card flex items-center gap-4 rounded-2xl border p-4 transition hover:shadow-theme-md"
        >
          <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-error-50 text-error-500 dark:bg-error-500/15">
            <IconBase name="file-text" :size="20" />
          </span>
          <div class="flex-1">
            <p class="text-sm font-medium text-heading">{{ t(`transparency.reports.${r.key}`) }}</p>
            <p class="text-xs text-muted">PDF · {{ r.size }}</p>
          </div>
          <IconBase name="download" :size="18" class="text-muted" />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/composables/usePageTitle'
import { useNgoStore } from '@/stores/ngo'
import { byCause } from '@/data/query'
import { PERIOD_SERIES } from '@/data/mock'
import { CAUSE_META } from '@/data/types'
import { formatCompact, formatCurrency } from '@/lib/format'
import ApexChart from '@/components/ui/ApexChart.vue'
import IconBase from '@/components/ui/IconBase.vue'

const USE_OF_FUNDS = [
  { key: 'programs', value: 78, color: '#465fff' },
  { key: 'operations', value: 14, color: '#0ba5ec' },
  { key: 'fundraising', value: 8, color: '#f79009' },
]

const REPORTS = [
  { key: 'annual2025', size: '2.4 MB' },
  { key: 'financial2025', size: '1.1 MB' },
  { key: 'impact2025', size: '3.8 MB' },
  { key: 'bylaws', size: '320 KB' },
]

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
usePageTitle(() => t('nav.transparency'))
const store = useNgoStore()

const causeData = computed(() => byCause(store.campaigns))
const totalRaised = computed(() => causeData.value.reduce((s, c) => s + c.amount, 0))

const causeOptions = computed<ApexOptions>(() => ({
  labels: causeData.value.map((c) => t(`causes.${c.cause}`)),
  colors: causeData.value.map((c) => CAUSE_META[c.cause].color),
  legend: { position: 'bottom' },
  plotOptions: { pie: { donut: { size: '68%' } } },
  tooltip: { y: { formatter: (v: number) => formatCurrency(v, lang.value) } },
}))

const useOptions = computed<ApexOptions>(() => ({
  labels: USE_OF_FUNDS.map((u) => t(`transparency.use.${u.key}`)),
  colors: USE_OF_FUNDS.map((u) => u.color),
  legend: { position: 'bottom' },
  dataLabels: { enabled: true, formatter: (v: number) => `${Math.round(Number(v))}%` },
}))

const periodOptions = computed<ApexOptions>(() => ({
  chart: { type: 'area' },
  xaxis: { categories: PERIOD_SERIES.categories },
  yaxis: { labels: { formatter: (v: number) => formatCompact(v, lang.value) } },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  colors: ['#465fff'],
}))
</script>
