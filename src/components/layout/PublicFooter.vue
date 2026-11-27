<template>
  <footer class="border-t border-themed bg-card-bg surface-card">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="flex flex-col items-start justify-between gap-8 lg:flex-row">
        <div class="max-w-sm">
          <RouterLink to="/" class="flex items-center gap-2.5">
            <BrandMark />
            <span class="text-lg font-bold text-heading">{{ t('brand') }}</span>
          </RouterLink>
          <p class="mt-4 text-sm text-muted">{{ t('footer.tagline') }}</p>
          <RouterLink
            to="/doar"
            class="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="heart" :size="16" :stroke-width="2.2" />
            {{ t('common.donateNow') }}
          </RouterLink>
        </div>
        <div class="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-3">
          <RouterLink to="/campanhas" class="text-muted transition hover:text-brand-600">{{ t('nav.campaigns') }}</RouterLink>
          <RouterLink to="/transparencia" class="text-muted transition hover:text-brand-600">{{ t('nav.transparency') }}</RouterLink>
          <RouterLink to="/sobre" class="text-muted transition hover:text-brand-600">{{ t('nav.about') }}</RouterLink>
          <RouterLink to="/contato" class="text-muted transition hover:text-brand-600">{{ t('nav.contact') }}</RouterLink>
          <RouterLink to="/login" class="text-muted transition hover:text-brand-600">{{ t('nav.login') }}</RouterLink>
          <a href="#" class="text-muted transition hover:text-brand-600">{{ t('footer.privacy') }}</a>
        </div>
      </div>
      <div class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-themed pt-6 sm:flex-row">
        <p class="text-xs text-muted">© {{ year }} {{ t('brand') }}. {{ t('footer.rights') }}</p>
        <div class="flex items-center gap-3">
          <a
            v-for="icon in ['globe', 'mail', 'phone']"
            :key="icon"
            href="#"
            :aria-label="icon"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-themed text-muted transition hover:text-brand-500"
          >
            <IconBase :name="icon" :size="16" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'
import BrandMark from './BrandMark.vue'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>
