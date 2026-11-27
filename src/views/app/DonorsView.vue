<template>
  <div>
    <PageHeader :title="t('donorsAdmin.title')" :subtitle="t('donorsAdmin.subtitle')" />

    <div class="mb-5">
      <FilterBar
        :search="{ value: query, onChange: (v: string) => (query = v), placeholder: t('donorsAdmin.searchPlaceholder') }"
      />
    </div>

    <DataTable :columns="columns" :data="filtered" :page-size="10" :searchable="false" />

    <Drawer :open="selected !== null" :title="t('donorsAdmin.detailTitle')" @close="selected = null">
      <div v-if="selected" class="space-y-6">
        <div class="flex items-center gap-4">
          <Avatar :src="selected.avatar" :name="selected.name" size="xl" />
          <div class="min-w-0">
            <p class="truncate font-semibold text-heading">{{ selected.name }}</p>
            <p class="truncate text-sm text-muted">{{ selected.email }}</p>
            <p class="text-sm text-muted">{{ selected.phone }}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl border border-themed p-4">
            <p class="text-xs text-muted">{{ t('donorsAdmin.columns.total') }}</p>
            <p class="mt-1 text-lg font-bold text-brand-600 dark:text-brand-400">{{ formatCurrency(selected.totalDonated, lang) }}</p>
          </div>
          <div class="rounded-xl border border-themed p-4">
            <p class="text-xs text-muted">{{ t('donorsAdmin.columns.donations') }}</p>
            <p class="mt-1 text-lg font-bold text-heading">{{ selected.donationCount }}</p>
          </div>
        </div>

        <Badge v-if="selected.recurring" color="brand" icon="repeat">{{ t('donors.recurringDonor') }}</Badge>

        <div>
          <h3 class="text-sm font-semibold text-heading">{{ t('donorsAdmin.history') }}</h3>
          <div class="mt-2 divide-y divide-themed">
            <p v-if="history.length === 0" class="py-4 text-sm text-muted">{{ t('donorsAdmin.noHistory') }}</p>
            <DonationRow v-for="d in history" v-else :key="d.id" :donation="d" />
          </div>
        </div>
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
import { donationsByDonor, searchDonors } from '@/data/query'
import type { Donor } from '@/data/types'
import { formatCurrency, formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import Badge from '@/components/ui/Badge.vue'
import Drawer from '@/components/ui/Drawer.vue'
import Avatar from '@/components/ui/Avatar.vue'
import DonationRow from '@/components/ngo/DonationRow.vue'
import FilterBar from '@/components/ngo/FilterBar.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
usePageTitle(() => t('appNav.donors'))
const store = useNgoStore()

const query = ref('')
const selected = ref<Donor | null>(null)

const filtered = computed(() => searchDonors(store.donors, query.value))
const history = computed(() => (selected.value ? donationsByDonor(store.donations, selected.value.id) : []))

const columns = computed<ColumnDef<Donor, any>[]>(() => [
  {
    header: t('donorsAdmin.columns.name'),
    accessorKey: 'name',
    cell: (info) => {
      const d = info.row.original
      return h('div', { class: 'flex items-center gap-3' }, [
        h(Avatar, { src: d.avatar, name: d.name, size: 'sm' }),
        h('div', {}, [
          h('p', { class: 'font-medium text-heading' }, d.name),
          h('p', { class: 'text-xs text-muted' }, d.email),
        ]),
      ])
    },
  },
  {
    header: t('donorsAdmin.columns.total'),
    accessorKey: 'totalDonated',
    cell: (info) => h('span', { class: 'font-semibold text-heading' }, formatCurrency(info.getValue<number>(), lang.value)),
  },
  {
    header: t('donorsAdmin.columns.donations'),
    accessorKey: 'donationCount',
    cell: (info) => h('span', { class: 'text-body' }, info.getValue<number>()),
  },
  {
    header: t('donorsAdmin.columns.recurring'),
    accessorKey: 'recurring',
    cell: (info) =>
      info.getValue<boolean>()
        ? h(Badge, { color: 'brand', icon: 'repeat' }, () => t('donors.recurring'))
        : h(Badge, { color: 'gray' }, () => t('donorsAdmin.oneTime')),
  },
  {
    header: t('donorsAdmin.columns.since'),
    accessorKey: 'since',
    cell: (info) => h('span', { class: 'text-muted' }, formatDate(info.getValue<string>(), lang.value)),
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
