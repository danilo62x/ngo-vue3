<template>
  <article class="surface-card flex flex-col rounded-2xl border p-5 shadow-theme-sm">
    <div class="flex items-start justify-between gap-3">
      <span
        class="flex h-11 w-11 items-center justify-center rounded-xl"
        :style="{ backgroundColor: `${meta.color}1a`, color: meta.color }"
      >
        <IconBase :name="meta.icon" :size="22" />
      </span>
      <StatusPill :status="project.status" kind="projectStatus" />
    </div>

    <h3 class="mt-4 font-semibold text-heading">{{ project.name }}</h3>
    <p class="mt-1.5 line-clamp-2 flex-1 text-sm text-muted">{{ project.description }}</p>

    <div class="mt-4 space-y-3">
      <div>
        <div class="mb-1.5 flex items-center justify-between text-xs">
          <span class="text-muted">{{ t('projects.progress') }}</span>
          <span class="font-medium text-heading">{{ project.progress }}%</span>
        </div>
        <ProgressBar :value="project.progress" :color="project.status === 'concluido' ? 'success' : 'brand'" />
      </div>

      <div class="flex items-center justify-between text-sm">
        <div>
          <p class="text-xs text-muted">{{ t('projects.budget') }}</p>
          <p class="font-semibold text-heading">{{ formatCurrency(project.budget, lang) }}</p>
        </div>
        <div class="text-right">
          <p class="text-xs text-muted">{{ t('projects.spent') }}</p>
          <p class="font-semibold text-heading">
            {{ formatCurrency(project.spent, lang) }}
            <span class="text-xs font-normal text-muted">({{ spentPct }}%)</span>
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2 border-t border-themed pt-3 text-xs text-muted">
        <IconBase name="users" :size="14" />
        {{ t('projects.volunteersCount', { count: project.volunteers }) }}
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Project } from '@/data/types'
import { CAUSE_META } from '@/data/types'
import { formatCurrency, percent } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import ProgressBar from './ProgressBar.vue'
import StatusPill from './StatusPill.vue'

const props = defineProps<{ project: Project }>()

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const meta = computed(() => CAUSE_META[props.project.cause])
const spentPct = computed(() => percent(props.project.spent, props.project.budget))
</script>
