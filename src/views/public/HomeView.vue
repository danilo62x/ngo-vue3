<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50 via-white to-success-50/40 dark:from-brand-500/10 dark:via-gray-dark dark:to-success-500/5" />
      <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28 lg:px-8">
        <div>
          <span class="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/15">
            <IconBase name="hand-heart" :size="14" />
            {{ t('home.badge') }}
          </span>
          <h1 class="mt-5 text-4xl font-bold leading-tight text-heading sm:text-5xl">{{ t('home.heroTitle') }}</h1>
          <p class="mt-5 text-lg text-muted">{{ t('home.heroSubtitle') }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <RouterLink to="/doar" class="inline-flex h-12 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white transition hover:bg-brand-600">
              <IconBase name="heart" :size="18" :stroke-width="2.2" />
              {{ t('common.donateNow') }}
            </RouterLink>
            <RouterLink to="/campanhas" class="inline-flex h-12 items-center gap-2 rounded-lg border border-themed px-6 text-sm font-semibold text-body transition hover:bg-white dark:hover:bg-gray-800">
              {{ t('home.exploreCampaigns') }}
              <IconBase name="arrow-right" :size="16" />
            </RouterLink>
          </div>
        </div>
        <div class="relative">
          <img
            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=720&h=560&fit=crop&q=70&auto=format"
            alt=""
            class="w-full rounded-3xl object-cover shadow-theme-xl"
            loading="lazy"
          />
          <div class="surface-card absolute -bottom-6 -left-6 hidden rounded-2xl border p-5 shadow-theme-lg sm:block">
            <p class="text-2xl font-bold text-brand-600">{{ formatCompact(totalRaised, lang) }}</p>
            <p class="text-xs text-muted">{{ t('home.totalRaised') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Impact -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 gap-8 lg:grid-cols-4">
        <ImpactStat icon="hand-heart" :value="formatCompact(totalRaised, lang)" :label="t('home.impact.raised')" />
        <ImpactStat icon="users" :value="`${donors.length}+`" :label="t('home.impact.donors')" />
        <ImpactStat icon="target" :value="campaigns.length" :label="t('home.impact.campaigns')" />
        <ImpactStat icon="sprout" :value="projects.length" :label="t('home.impact.projects')" />
      </div>
    </section>

    <!-- Featured campaigns -->
    <section class="bg-gray-50/60 dark:bg-white/[0.02]">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between">
          <div>
            <h2 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('home.featuredTitle') }}</h2>
            <p class="mt-2 text-muted">{{ t('home.featuredSubtitle') }}</p>
          </div>
          <RouterLink to="/campanhas" class="hidden text-sm font-medium text-brand-600 hover:text-brand-700 sm:block">
            {{ t('common.viewAll') }}
          </RouterLink>
        </div>
        <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CampaignCard v-for="c in featured" :key="c.id" :campaign="c" />
        </div>
      </div>
    </section>

    <!-- How to help -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 class="text-center text-2xl font-bold text-heading sm:text-3xl">{{ t('home.howTitle') }}</h2>
      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <div v-for="(s, i) in HOW_STEPS" :key="s.key" class="relative surface-card rounded-2xl border p-8 text-center">
          <span class="absolute right-5 top-5 text-4xl font-bold text-gray-100 dark:text-gray-800">{{ i + 1 }}</span>
          <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase :name="s.icon" :size="26" />
          </span>
          <h3 class="mt-5 text-lg font-semibold text-heading">{{ t(`home.how.${s.key}.title`) }}</h3>
          <p class="mt-2 text-sm text-muted">{{ t(`home.how.${s.key}.text`) }}</p>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="bg-gray-50/60 dark:bg-white/[0.02]">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 class="text-center text-2xl font-bold text-heading sm:text-3xl">{{ t('home.testimonialsTitle') }}</h2>
        <div class="mt-10 grid gap-6 md:grid-cols-3">
          <figure v-for="tm in TESTIMONIALS" :key="tm.id" class="surface-card rounded-2xl border p-6">
            <IconBase name="quote" :size="28" class="text-brand-200 dark:text-brand-500/40" />
            <blockquote class="mt-3 text-sm text-body">{{ t(tm.quoteKey) }}</blockquote>
            <figcaption class="mt-5 flex items-center gap-3">
              <Avatar :src="tm.avatar" :name="tm.name" size="sm" />
              <div>
                <p class="text-sm font-medium text-heading">{{ tm.name }}</p>
                <p class="text-xs text-muted">{{ t(`causes.${tm.role}`) }}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="overflow-hidden rounded-3xl bg-brand-500 px-8 py-14 text-center text-white">
        <h2 class="text-3xl font-bold sm:text-4xl">{{ t('home.ctaTitle') }}</h2>
        <p class="mx-auto mt-3 max-w-xl text-white/80">{{ t('home.ctaSubtitle') }}</p>
        <RouterLink to="/doar" class="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-brand-600 transition hover:bg-brand-50">
          <IconBase name="heart" :size="18" :stroke-width="2.2" />
          {{ t('common.donateNow') }}
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useNgoStore } from '@/stores/ngo'
import { featuredCampaigns } from '@/data/query'
import { formatCompact } from '@/lib/format'
import { TESTIMONIALS } from '@/data/mock'
import IconBase from '@/components/ui/IconBase.vue'
import CampaignCard from '@/components/ngo/CampaignCard.vue'
import ImpactStat from '@/components/ngo/ImpactStat.vue'
import Avatar from '@/components/ui/Avatar.vue'

const HOW_STEPS = [
  { icon: 'target', key: 'choose' },
  { icon: 'hand-heart', key: 'donate' },
  { icon: 'sprout', key: 'transform' },
]

const { t, locale } = useI18n()
usePageTitle()
const lang = computed(() => locale.value)
const store = useNgoStore()
const campaigns = computed(() => store.campaigns)
const donors = computed(() => store.donors)
const projects = computed(() => store.projects)

const featured = computed(() => featuredCampaigns(campaigns.value).slice(0, 3))
const totalRaised = computed(() => campaigns.value.reduce((s, c) => s + c.raised, 0))
</script>
