<template>
  <div>
    <PageHeader :title="t('donationsAdmin.title')" :subtitle="t('donationsAdmin.subtitle')" />

    <div class="mb-5">
      <FilterBar
        :search="{ value: store.donationFilters.query ?? '', onChange: (v: string) => store.setDonationFilters({ query: v }), placeholder: t('donationsAdmin.searchPlaceholder') }"
        :selects="[
          {
            value: store.donationFilters.type ?? '',
            onChange: (v: string) => store.setDonationFilters({ type: v as DonationType | '' }),
            placeholder: t('donationsAdmin.allTypes'),
            options: [
              { value: 'unica', label: t('donationType.unica') },
              { value: 'recorrente', label: t('donationType.recorrente') },
            ],
          },
          {
            value: store.donationFilters.status ?? '',
            onChange: (v: string) => store.setDonationFilters({ status: v as DonationStatus | '' }),
            placeholder: t('donationsAdmin.allStatuses'),
            options: [
              { value: 'confirmada', label: t('donationStatus.confirmada') },
              { value: 'pendente', label: t('donationStatus.pendente') },
              { value: 'falha', label: t('donationStatus.falha') },
            ],
          },
          {
            value: store.donationFilters.period ?? 'all',
            onChange: (v: string) => store.setDonationFilters({ period: v as 'all' | '30' | '90' | '365' }),
            placeholder: t('donationsAdmin.allPeriods'),
            options: [
              { value: '30', label: t('donationsAdmin.last30') },
              { value: '90', label: t('donationsAdmin.last90') },
              { value: '365', label: t('donationsAdmin.lastYear') },
            ],
          },
        ]"
        :on-reset="() => store.resetDonationFilters()"
      />
    </div>

    <DataTable :columns="columns" :data="filtered" :page-size="10" :searchable="false" />

    <Drawer :open="selected !== null" :title="t('donationsAdmin.detailTitle')" @close="selected = null">
      <div v-if="selected" class="space-y-5">
        <div class="flex items-center gap-3">
          <Avatar :name="selected.donorName" size="lg" />
          <div>
            <p class="font-semibold text-heading">{{ selected.donorName }}</p>
            <StatusPill :status="selected.status" kind="donationStatus" />
          </div>
        </div>
        <dl class="space-y-3 text-sm">
          <div
            v-for="row in detailRows"
            :key="row.k"
            class="flex items-center justify-between border-b border-themed pb-3"
          >
            <dt class="text-muted">{{ row.k }}</dt>
            <dd class="font-medium text-heading">{{ row.v }}</dd>
          </div>
        </dl>
      </div>
    </Drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { useNgoStore } from '@/stores/ngo'
import { filterDonations } from '@/data/query'
import type { Donation, DonationStatus, DonationType } from '@/data/types'
import { formatCurrency, formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import FilterBar from '@/components/ngo/FilterBar.vue'
import StatusPill from '@/components/ngo/StatusPill.vue'
import Badge from '@/components/ui/Badge.vue'
import Drawer from '@/components/ui/Drawer.vue'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
usePageTitle(() => t('appNav.donations'))
const store = useNgoStore()

const selected = ref<Donation | null>(null)

const filtered = computed(() => filterDonations(store.donations, store.donationFilters))

const detailRows = computed(() => {
  if (!selected.value) return []
  const d = selected.value
  return [
    { k: t('donationsAdmin.columns.amount'), v: formatCurrency(d.amount, lang.value) },
    { k: t('donationsAdmin.columns.campaign'), v: d.campaignTitle },
    { k: t('donationsAdmin.columns.type'), v: t(`donationType.${d.type}`) },
    { k: t('donationsAdmin.method'), v: t(`donate.methods.${d.method}`) },
    { k: t('donationsAdmin.columns.date'), v: formatDate(d.date, lang.value) },
  ]
})

const columns = computed<ColumnDef<Donation, any>[]>(() => [
  {
    header: t('donationsAdmin.columns.donor'),
    accessorKey: 'donorName',
    cell: (info) =>
      h('div', { class: 'flex items-center gap-3' }, [
        h(Avatar, { name: info.getValue<string>(), size: 'sm' }),
        h('span', { class: 'font-medium text-heading' }, info.getValue<string>()),
      ]),
  },
  {
    header: t('donationsAdmin.columns.campaign'),
    accessorKey: 'campaignTitle',
    cell: (info) => h('span', { class: 'text-muted' }, info.getValue<string>()),
  },
  {
    header: t('donationsAdmin.columns.type'),
    accessorKey: 'type',
    cell: (info) => {
      const type = info.getValue<DonationType>()
      return h(
        Badge,
        { color: type === 'recorrente' ? 'brand' : 'gray', icon: type === 'recorrente' ? 'repeat' : 'heart' },
        () => t(`donationType.${type}`)
      )
    },
  },
  {
    header: t('donationsAdmin.columns.amount'),
    accessorKey: 'amount',
    cell: (info) => h('span', { class: 'font-semibold text-heading' }, formatCurrency(info.getValue<number>(), lang.value)),
  },
  {
    header: t('donationsAdmin.columns.date'),
    accessorKey: 'date',
    cell: (info) => h('span', { class: 'text-muted' }, formatDate(info.getValue<string>(), lang.value)),
  },
  {
    header: t('donationsAdmin.columns.status'),
    accessorKey: 'status',
    cell: (info) => h(StatusPill, { status: info.getValue<DonationStatus>(), kind: 'donationStatus' }),
  },
  {
    header: '',
    id: 'actions',
    enableSorting: false,
    cell: (info) =>
      h(
        'button',
        {
          type: 'button',
          class: 'flex h-8 w-8 items-center justify-center rounded-lg border border-themed text-muted hover:text-brand-500',
          'aria-label': t('common.view'),
          onClick: () => (selected.value = info.row.original),
        },
        h(IconBase, { name: 'eye', size: 15 })
      ),
  },
])
</script>
