<template>
  <div v-if="!campaign" class="mx-auto max-w-3xl px-4 py-20">
    <EmptyState icon="target" :title="t('campaign.notFound')" :description="t('campaign.notFoundDesc')">
      <template #action>
        <RouterLink to="/campanhas" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('nav.campaigns') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('nav.campaigns'), href: '/campanhas', icon: 'target' },
        { label: campaign.title },
      ]"
    />

    <div class="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      <!-- Main -->
      <div>
        <div class="relative overflow-hidden rounded-2xl">
          <img :src="campaign.image" :alt="campaign.title" class="aspect-[16/9] w-full object-cover" />
          <span class="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-heading backdrop-blur dark:bg-gray-900/80">
            <span :style="{ color: meta.color }">
              <IconBase :name="meta.icon" :size="14" :stroke-width="2.2" />
            </span>
            {{ t(`causes.${campaign.cause}`) }}
          </span>
        </div>

        <div class="mt-6 flex items-center gap-3">
          <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ campaign.title }}</h1>
          <StatusPill :status="campaign.status" kind="campaignStatus" />
        </div>

        <div class="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted">
          <span class="inline-flex items-center gap-1.5">
            <IconBase name="calendar" :size="15" />
            {{ t('campaign.deadline', { date: formatDate(campaign.deadline, lang) }) }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <IconBase name="users" :size="15" />
            {{ t('campaign.donorsCount', { count: campaign.donors }) }}
          </span>
        </div>

        <div class="prose-none mt-6 text-body">
          <h2 class="text-lg font-semibold text-heading">{{ t('campaign.aboutTitle') }}</h2>
          <p class="mt-2 leading-relaxed text-muted">{{ campaign.description }}</p>
          <p class="mt-3 leading-relaxed text-muted">{{ t('campaign.placeholderText') }}</p>
        </div>

        <!-- Recent donors -->
        <div class="mt-8">
          <h2 class="text-lg font-semibold text-heading">{{ t('campaign.recentDonors') }}</h2>
          <p v-if="recentDonors.length === 0" class="mt-3 text-sm text-muted">{{ t('campaign.noDonors') }}</p>
          <ul v-else class="mt-4 space-y-3">
            <li v-for="d in recentDonors" :key="d.id" class="surface-card flex items-center gap-3 rounded-xl border p-3">
              <Avatar :src="donorAvatar(d.donorId)" :name="d.donorName" size="sm" />
              <span class="flex-1 text-sm font-medium text-heading">{{ d.donorName }}</span>
              <span class="text-sm font-semibold text-brand-600 dark:text-brand-400">{{ formatCurrency(d.amount, lang) }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Donate sidebar -->
      <aside>
        <div class="surface-card sticky top-24 rounded-2xl border p-6 shadow-theme-sm">
          <GoalProgress :raised="campaign.raised" :goal="campaign.goal" :donors="campaign.donors" />

          <div class="mt-6 border-t border-themed pt-6">
            <h2 class="text-base font-semibold text-heading">{{ t('campaign.supportTitle') }}</h2>
            <div class="mt-4">
              <DonationForm
                :amount="amount"
                :recurrence="recurrence"
                compact
                @amount="amount = $event"
                @recurrence="recurrence = $event"
              />
            </div>
            <button
              type="button"
              :disabled="campaign.status !== 'ativa' || amount <= 0"
              class="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
              @click="goDonate"
            >
              <IconBase name="heart" :size="18" :stroke-width="2.2" />
              {{ campaign.status === 'ativa' ? t('campaign.donateAmount', { amount: formatCurrency(amount, lang) }) : t('campaign.closed') }}
            </button>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useNgoStore } from '@/stores/ngo'
import { useDonateStore } from '@/stores/donate'
import { findCampaign } from '@/data/query'
import { CAUSE_META } from '@/data/types'
import { formatCurrency, formatDate } from '@/lib/format'
import type { DonationType } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import GoalProgress from '@/components/ngo/GoalProgress.vue'
import StatusPill from '@/components/ngo/StatusPill.vue'
import DonationForm from '@/components/ngo/DonationForm.vue'
import Avatar from '@/components/ui/Avatar.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const route = useRoute()
const router = useRouter()

const store = useNgoStore()
const donate = useDonateStore()

const campaign = computed(() => {
  const slug = route.params.slug as string
  return slug ? findCampaign(store.campaigns, slug) : undefined
})

const amount = ref(100)
const recurrence = ref<DonationType>('unica')

usePageTitle(() => campaign.value?.title ?? t('nav.campaigns'))

const meta = computed(() => (campaign.value ? CAUSE_META[campaign.value.cause] : CAUSE_META.educacao))

const recentDonors = computed(() =>
  campaign.value
    ? store.donations.filter((d) => d.campaignId === campaign.value!.id && d.status === 'confirmada').slice(0, 6)
    : []
)

function donorAvatar(donorId: number) {
  return store.donors.find((x) => x.id === donorId)?.avatar
}

function goDonate() {
  if (!campaign.value) return
  donate.start({ amount: amount.value, recurrence: recurrence.value, campaignId: campaign.value.id })
  router.push(`/doar?c=${campaign.value.slug}`)
}
</script>
