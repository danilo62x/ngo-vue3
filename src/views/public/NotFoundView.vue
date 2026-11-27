<template>
  <div class="flex min-h-screen flex-col items-center justify-center px-4 text-center" :style="{ backgroundColor: 'var(--tx-body-bg)' }">
    <BrandMark :size="56" :icon-size="28" />
    <p class="mt-8 text-7xl font-bold text-brand-500">404</p>
    <h1 class="mt-4 text-2xl font-bold text-heading">{{ t('notFound.title') }}</h1>
    <p class="mt-2 max-w-md text-sm text-muted">{{ t('notFound.desc') }}</p>
    <div class="mt-8 flex gap-3">
      <RouterLink to="/" class="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
        <IconBase name="home" :size="16" />
        {{ t('notFound.home') }}
      </RouterLink>
      <RouterLink to="/campanhas" class="inline-flex h-11 items-center gap-2 rounded-lg border border-themed px-5 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800">
        {{ t('nav.campaigns') }}
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import IconBase from '@/components/ui/IconBase.vue'
import BrandMark from '@/components/layout/BrandMark.vue'

const { t } = useI18n()
usePageTitle('404')
</script>
