<template>
  <div>
    <PageHeader :title="t('projectsAdmin.title')" :subtitle="t('projectsAdmin.subtitle')">
      <template #action>
        <button
          type="button"
          class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          @click="modalOpen = true"
        >
          <IconBase name="plus" :size="16" />
          {{ t('projectsAdmin.new') }}
        </button>
      </template>
    </PageHeader>

    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <ProjectCard v-for="p in store.projects" :key="p.id" :project="p" />
    </div>

    <!-- Volunteers -->
    <div class="mt-8">
      <h2 class="text-lg font-semibold text-heading">{{ t('projectsAdmin.volunteersTitle') }}</h2>
      <p class="mt-1 text-sm text-muted">{{ t('projectsAdmin.volunteersSubtitle') }}</p>
      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="v in store.volunteers" :key="v.id" class="surface-card flex items-center gap-3 rounded-2xl border p-4">
          <Avatar :src="v.avatar" :name="v.name" size="md" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-heading">{{ v.name }}</p>
            <p class="text-xs text-muted">{{ v.area }}</p>
            <div class="mt-1.5 flex items-center gap-2">
              <Badge :color="AVAIL_COLOR[v.availability]">{{ t(`volunteers.availability.${v.availability}`) }}</Badge>
              <span class="text-xs text-muted">{{ t('volunteers.hours', { count: v.hours }) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ModalBase v-model="modalOpen" :title="t('projectsAdmin.new')" size="lg">
      <Form :validation-schema="schema" :initial-values="initialValues" @submit="onSubmit">
        <div class="space-y-4">
          <FormField name="name" :label="t('projectsAdmin.form.name')" />
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="cause" as="select" :label="t('projectsAdmin.form.cause')">
              <option v-for="c in CAUSES" :key="c" :value="c">{{ t(`causes.${c}`) }}</option>
            </FormField>
            <FormField name="status" as="select" :label="t('projectsAdmin.form.status')">
              <option v-for="s in (['planejado', 'andamento', 'concluido'] as ProjectStatus[])" :key="s" :value="s">
                {{ t(`projectStatus.${s}`) }}
              </option>
            </FormField>
          </div>
          <FormField name="budget" type="number" :label="t('projectsAdmin.form.budget')" />
          <FormField name="description" as="textarea" :rows="3" :label="t('projectsAdmin.form.description')" />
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
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Form } from 'vee-validate'
import * as yup from 'yup'
import { usePageTitle } from '@/composables/usePageTitle'
import { useNgoStore } from '@/stores/ngo'
import { useUiStore } from '@/stores/ui'
import { CAUSES, type Cause, type ProjectStatus } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import ProjectCard from '@/components/ngo/ProjectCard.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'

interface FormValues {
  name: string
  cause: Cause
  budget: number
  description: string
  status: ProjectStatus
}

const AVAIL_COLOR: Record<string, 'success' | 'warning' | 'gray'> = {
  integral: 'success',
  parcial: 'warning',
  eventual: 'gray',
}

const { t } = useI18n()
usePageTitle(() => t('appNav.projects'))
const store = useNgoStore()
const ui = useUiStore()

const modalOpen = ref(false)

const initialValues: FormValues = {
  name: '',
  cause: 'educacao',
  budget: 50000,
  description: '',
  status: 'planejado',
}

const schema = computed(() =>
  yup.object({
    name: yup.string().required(t('common.required')).min(3, t('common.minChars', { n: 3 })),
    budget: yup.number().required(t('common.required')).positive(t('common.positive')),
    description: yup.string().required(t('common.required')),
  })
)

function onSubmit(values: Record<string, any>) {
  const v = values as FormValues
  store.addProject({
    ...v,
    budget: Number(v.budget),
    spent: 0,
    progress: 0,
    volunteers: 0,
    startDate: new Date().toISOString().slice(0, 10),
  })
  ui.notifySuccess(t('projectsAdmin.created'))
  modalOpen.value = false
}
</script>
