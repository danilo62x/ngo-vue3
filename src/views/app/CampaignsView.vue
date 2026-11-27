<template>
  <div>
    <PageHeader :title="t('campaignsAdmin.title')" :subtitle="t('campaignsAdmin.subtitle')">
      <template #action>
        <button
          type="button"
          class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          @click="openCreate"
        >
          <IconBase name="plus" :size="16" />
          {{ t('campaignsAdmin.new') }}
        </button>
      </template>
    </PageHeader>

    <DataTable :columns="columns" :data="store.campaigns" :page-size="8" />

    <ModalBase
      v-model="modalOpen"
      :title="editing ? t('campaignsAdmin.editTitle') : t('campaignsAdmin.new')"
      size="lg"
    >
      <Form :validation-schema="schema" :initial-values="initialValues" @submit="onSubmit">
        <div class="space-y-4">
          <FormField name="title" :label="t('campaignsAdmin.form.title')" />
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="cause" as="select" :label="t('campaignsAdmin.form.cause')">
              <option v-for="c in CAUSES" :key="c" :value="c">{{ t(`causes.${c}`) }}</option>
            </FormField>
            <FormField name="status" as="select" :label="t('campaignsAdmin.form.status')">
              <option v-for="s in (['rascunho', 'ativa', 'concluida'] as CampaignStatus[])" :key="s" :value="s">
                {{ t(`campaignStatus.${s}`) }}
              </option>
            </FormField>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="goal" type="number" :label="t('campaignsAdmin.form.goal')" />
            <FormField name="deadline" type="date" :label="t('campaignsAdmin.form.deadline')" />
          </div>
          <FormField name="description" as="textarea" :rows="4" :label="t('campaignsAdmin.form.description')" />
          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              class="h-10 rounded-lg border border-themed px-4 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
              @click="modalOpen = false"
            >
              {{ t('common.cancel') }}
            </button>
            <button type="submit" class="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
              {{ t('common.save') }}
            </button>
          </div>
        </div>
      </Form>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { useI18n } from 'vue-i18n'
import { Form } from 'vee-validate'
import * as yup from 'yup'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { useNgoStore } from '@/stores/ngo'
import { useUiStore } from '@/stores/ui'
import { goalProgress } from '@/data/query'
import { CAUSES, type Campaign, type Cause, type CampaignStatus } from '@/data/types'
import { formatCurrency } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import ProgressBar from '@/components/ngo/ProgressBar.vue'
import StatusPill from '@/components/ngo/StatusPill.vue'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'

interface FormValues {
  title: string
  cause: Cause
  goal: number
  deadline: string
  status: CampaignStatus
  description: string
}

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
usePageTitle(() => t('appNav.campaigns'))
const store = useNgoStore()
const ui = useUiStore()

const modalOpen = ref(false)
const editing = ref<Campaign | null>(null)

function openCreate() {
  editing.value = null
  modalOpen.value = true
}
function openEdit(c: Campaign) {
  editing.value = c
  modalOpen.value = true
}

const columns = computed<ColumnDef<Campaign, any>[]>(() => [
  {
    header: t('campaignsAdmin.columns.title'),
    accessorKey: 'title',
    cell: (info) => {
      const c = info.row.original
      return h('div', { class: 'flex items-center gap-3' }, [
        h('img', { src: c.image, alt: '', class: 'h-10 w-14 rounded-md object-cover' }),
        h('div', {}, [
          h('p', { class: 'font-medium text-heading' }, c.title),
          h('p', { class: 'text-xs text-muted' }, t(`causes.${c.cause}`)),
        ]),
      ])
    },
  },
  {
    header: t('campaignsAdmin.columns.progress'),
    accessorFn: (c) => c.raised,
    id: 'progress',
    cell: (info) => {
      const c = info.row.original
      const pct = goalProgress(c)
      return h('div', { class: 'w-40' }, [
        h(ProgressBar, { value: pct, height: 'sm', color: c.status === 'concluida' ? 'success' : 'brand' }),
        h(
          'p',
          { class: 'mt-1 text-xs text-muted' },
          `${formatCurrency(c.raised, lang.value)} / ${formatCurrency(c.goal, lang.value)} (${pct}%)`
        ),
      ])
    },
  },
  {
    header: t('campaignsAdmin.columns.donors'),
    accessorKey: 'donors',
    cell: (info) => h('span', { class: 'text-body' }, info.getValue<number>()),
  },
  {
    header: t('campaignsAdmin.columns.status'),
    accessorKey: 'status',
    cell: (info) => h(StatusPill, { status: info.getValue<CampaignStatus>(), kind: 'campaignStatus' }),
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
          'aria-label': t('common.edit'),
          onClick: () => openEdit(info.row.original),
        },
        h(IconBase, { name: 'edit', size: 15 })
      ),
  },
])

const initialValues = computed<FormValues>(() =>
  editing.value
    ? {
        title: editing.value.title,
        cause: editing.value.cause,
        goal: editing.value.goal,
        deadline: editing.value.deadline,
        status: editing.value.status,
        description: editing.value.description,
      }
    : { title: '', cause: 'educacao', goal: 50000, deadline: '', status: 'rascunho', description: '' }
)

const schema = computed(() =>
  yup.object({
    title: yup.string().required(t('common.required')).min(3, t('common.minChars', { n: 3 })),
    goal: yup.number().required(t('common.required')).positive(t('common.positive')),
    deadline: yup.string().required(t('common.required')),
    description: yup.string().required(t('common.required')),
  })
)

function onSubmit(values: Record<string, any>) {
  const v = values as FormValues
  if (editing.value) {
    store.updateCampaign(editing.value.id, { ...v, goal: Number(v.goal) })
    ui.notifySuccess(t('campaignsAdmin.updated'))
  } else {
    store.createCampaign({
      ...v,
      goal: Number(v.goal),
      image: `https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&h=500&fit=crop&q=70&auto=format`,
    })
    ui.notifySuccess(t('campaignsAdmin.created'))
  }
  modalOpen.value = false
}
</script>
