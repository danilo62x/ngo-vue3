<template>
  <div>
    <PageHeader :title="t('settings.title')" :subtitle="t('settings.subtitle')" />
    <div class="surface-card rounded-2xl border p-6">
      <Tabs v-model="tab" :tabs="tabs">
        <!-- Profile -->
        <template #tab-0>
          <div class="max-w-xl space-y-5">
            <div class="flex items-center gap-4">
              <Avatar :name="name" size="xl" />
              <button type="button" class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                {{ t('settings.changePhoto') }}
              </button>
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.name') }}</label>
              <input v-model="name" type="text" :class="inputClass" />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.email') }}</label>
              <input v-model="email" type="email" :class="inputClass" />
            </div>
            <div class="flex items-center justify-between rounded-lg border border-themed p-4">
              <div>
                <p class="text-sm font-medium text-heading">{{ t('settings.darkMode') }}</p>
                <p class="text-xs text-muted">{{ t('settings.darkModeDesc') }}</p>
              </div>
              <SwitchToggle :model-value="ui.darkMode" @update:model-value="ui.setDarkMode($event)" />
            </div>
            <button type="button" class="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600" @click="saveProfile">
              {{ t('common.save') }}
            </button>
          </div>
        </template>

        <!-- Org -->
        <template #tab-1>
          <div class="max-w-xl space-y-5">
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.orgName') }}</label>
              <input v-model="org" type="text" :class="inputClass" />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.cnpj') }}</label>
              <input v-model="cnpj" type="text" :class="inputClass" />
            </div>
            <button type="button" class="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600" @click="ui.notifySuccess(t('settings.saved'))">
              {{ t('common.save') }}
            </button>
          </div>
        </template>

        <!-- Receipts -->
        <template #tab-2>
          <div class="max-w-xl space-y-4">
            <div class="flex items-center justify-between rounded-lg border border-themed p-4">
              <div>
                <p class="text-sm font-medium text-heading">{{ t('settings.autoReceipt') }}</p>
                <p class="text-xs text-muted">{{ t('settings.autoReceiptDesc') }}</p>
              </div>
              <SwitchToggle v-model="autoReceipt" />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('settings.receiptFooter') }}</label>
              <input :value="receiptFooter" type="text" readonly :class="inputClass" />
            </div>
          </div>
        </template>

        <!-- Notifications -->
        <template #tab-3>
          <div class="max-w-xl space-y-3">
            <div v-for="n in notifitems" :key="n.label" class="flex items-center justify-between rounded-lg border border-themed p-4">
              <p class="text-sm font-medium text-heading">{{ n.label }}</p>
              <SwitchToggle :model-value="n.value.value" @update:model-value="n.value.value = $event" />
            </div>
          </div>
        </template>
      </Tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import PageHeader from '@/components/app/PageHeader.vue'
import Tabs, { type TabItem } from '@/components/ui/Tabs.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'
import Avatar from '@/components/ui/Avatar.vue'

const { t } = useI18n()
usePageTitle(() => t('appNav.settings'))
const auth = useAuthStore()
const ui = useUiStore()

const inputClass = 'focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body'

const tab = ref(0)
const name = ref(auth.user?.name ?? '')
const email = ref(auth.user?.email ?? '')
const org = ref(auth.user?.org ?? 'Instituto Semear')
const cnpj = ref('12.345.678/0001-90')
const receiptFooter = 'Doação dedutível conforme Lei 9.249/95.'
const autoReceipt = ref(true)
const notifDonation = ref(true)
const notifGoal = ref(true)
const notifReport = ref(false)

const notifitems = computed(() => [
  { label: t('settings.notif.donation'), value: notifDonation },
  { label: t('settings.notif.goal'), value: notifGoal },
  { label: t('settings.notif.report'), value: notifReport },
])

const tabs = computed<TabItem[]>(() => [
  { label: t('settings.tabs.profile'), icon: 'user' },
  { label: t('settings.tabs.org'), icon: 'briefcase' },
  { label: t('settings.tabs.receipts'), icon: 'file-text' },
  { label: t('settings.tabs.notifications'), icon: 'bell' },
])

function saveProfile() {
  auth.updateProfile({ name: name.value, email: email.value })
  ui.notifySuccess(t('settings.saved'))
}
</script>
