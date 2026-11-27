<template>
  <!-- Confirmation screen -->
  <div v-if="step === 'done'" class="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
    <span class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success-50 text-success-500 dark:bg-success-500/15">
      <IconBase name="check-circle" :size="40" />
    </span>
    <h1 class="mt-6 text-2xl font-bold text-heading sm:text-3xl">{{ t('donate.confirmTitle') }}</h1>
    <p class="mt-3 text-muted">
      {{ t('donate.confirmText', { amount: formatCurrency(donate.amount, lang), recurrence: t(`donate.${donate.recurrence}`).toLowerCase() }) }}
    </p>
    <p v-if="campaign" class="mt-1 text-sm text-muted">{{ t('donate.confirmCampaign', { campaign: campaign.title }) }}</p>
    <div class="mt-8 flex justify-center gap-3">
      <RouterLink to="/campanhas" class="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600">
        {{ t('nav.campaigns') }}
      </RouterLink>
      <RouterLink
        to="/"
        class="inline-flex h-11 items-center gap-2 rounded-lg border border-themed px-5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
        @click="donate.reset()"
      >
        <IconBase name="home" :size="16" />
        {{ t('notFound.home') }}
      </RouterLink>
    </div>
  </div>

  <div v-else class="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="text-center text-3xl font-bold text-heading sm:text-4xl">{{ t('donate.title') }}</h1>
    <p class="mt-2 text-center text-muted">{{ t('donate.subtitle') }}</p>

    <!-- Stepper -->
    <div class="mx-auto mt-8 flex max-w-md items-center">
      <div v-for="(s, i) in ['amount', 'data', 'payment']" :key="s" class="flex flex-1 items-center last:flex-none">
        <div class="flex items-center gap-2">
          <span
            class="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition"
            :class="i < stepIndex ? 'bg-success-500 text-white' : i === stepIndex ? 'bg-brand-500 text-white' : 'border border-themed text-muted'"
          >
            <IconBase v-if="i < stepIndex" name="check" :size="16" />
            <template v-else>{{ i + 1 }}</template>
          </span>
          <span class="hidden text-sm font-medium sm:block" :class="i === stepIndex ? 'text-heading' : 'text-muted'">
            {{ t(`donate.steps.${s}`) }}
          </span>
        </div>
        <span v-if="i < 2" class="mx-3 h-px flex-1" :class="i < stepIndex ? 'bg-success-500' : 'bg-gray-200 dark:bg-gray-700'" />
      </div>
    </div>

    <div class="surface-card mt-8 rounded-2xl border p-6 sm:p-8">
      <!-- Step: amount -->
      <div v-if="step === 'amount'" class="space-y-6">
        <div>
          <label class="mb-2 block text-sm font-medium text-heading">{{ t('donate.selectCampaign') }}</label>
          <select
            :value="donate.campaignId ?? ''"
            class="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body"
            @change="donate.setCampaign(($event.target as HTMLSelectElement).value ? Number(($event.target as HTMLSelectElement).value) : null)"
          >
            <option value="">{{ t('donate.generalFund') }}</option>
            <option v-for="c in activeCampaigns" :key="c.id" :value="c.id">{{ c.title }}</option>
          </select>
        </div>
        <DonationForm
          :amount="donate.amount"
          :recurrence="donate.recurrence"
          @amount="donate.setAmount($event)"
          @recurrence="donate.setRecurrence($event)"
        />
        <button
          type="button"
          :disabled="donate.amount <= 0"
          class="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600 disabled:opacity-50"
          @click="stepIndex = 1"
        >
          {{ t('common.continue') }}
          <IconBase name="arrow-right" :size="16" />
        </button>
      </div>

      <!-- Step: data / payment -->
      <Form v-else :validation-schema="schema" :initial-values="initialValues" @submit="onSubmit">
        <div class="space-y-5">
          <template v-if="step === 'data'">
            <h2 class="text-lg font-semibold text-heading">{{ t('donate.yourData') }}</h2>
            <FormField name="name" :label="t('donate.name')" />
            <FormField name="email" type="email" :label="t('donate.email')" />
            <FormField name="cpf" :label="t('donate.cpf')" placeholder="000.000.000-00" />
          </template>

          <template v-if="step === 'payment'">
            <h2 class="text-lg font-semibold text-heading">{{ t('donate.payment') }}</h2>
            <div class="grid grid-cols-3 gap-2">
              <button
                v-for="m in (['pix', 'card', 'boleto'] as PaymentMethod[])"
                :key="m"
                type="button"
                class="flex flex-col items-center gap-2 rounded-lg border px-3 py-4 text-sm font-medium transition"
                :class="payment === m ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/10' : 'border-themed text-body'"
                @click="payment = m"
              >
                <IconBase :name="m === 'card' ? 'credit-card' : m === 'pix' ? 'zap' : 'list'" :size="22" />
                {{ t(`donate.methods.${m}`) }}
              </button>
            </div>
            <div v-if="payment === 'card'" class="space-y-4 pt-2">
              <FormField name="cardNumber" :label="t('donate.cardNumber')" placeholder="0000 0000 0000 0000" />
              <FormField name="cardName" :label="t('donate.cardName')" />
              <div class="grid grid-cols-2 gap-4">
                <FormField name="cardExpiry" :label="t('donate.cardExpiry')" placeholder="MM/AA" />
                <FormField name="cardCvv" :label="t('donate.cardCvv')" placeholder="123" />
              </div>
            </div>
            <p v-if="payment === 'pix'" class="rounded-lg bg-blue-light-50 p-4 text-sm text-blue-light-700 dark:bg-blue-light-500/10">{{ t('donate.pixInfo') }}</p>
            <p v-if="payment === 'boleto'" class="rounded-lg bg-warning-50 p-4 text-sm text-warning-700 dark:bg-warning-500/10">{{ t('donate.boletoInfo') }}</p>
          </template>

          <!-- Summary -->
          <div class="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3 text-sm dark:bg-white/5">
            <span class="text-muted">{{ t('donate.summary') }}</span>
            <span class="font-semibold text-heading">{{ formatCurrency(donate.amount, lang) }} · {{ t(`donate.${donate.recurrence}`) }}</span>
          </div>

          <div class="flex items-center justify-between gap-3">
            <button
              type="button"
              class="flex h-11 items-center gap-2 rounded-lg border border-themed px-5 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
              @click="stepIndex -= 1"
            >
              <IconBase name="arrow-left" :size="16" />
              {{ t('common.back') }}
            </button>
            <button
              type="submit"
              class="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600 sm:flex-none"
            >
              {{ step === 'payment' ? t('donate.confirmDonation') : t('common.continue') }}
              <IconBase name="arrow-right" :size="16" />
            </button>
          </div>
        </div>
      </Form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Form } from 'vee-validate'
import * as yup from 'yup'
import { usePageTitle } from '@/composables/usePageTitle'
import { useNgoStore } from '@/stores/ngo'
import { useDonateStore } from '@/stores/donate'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { findCampaign } from '@/data/query'
import { formatCurrency } from '@/lib/format'
import type { PaymentMethod } from '@/data/types'
import FormField from '@/components/ui/FormField.vue'
import DonationForm from '@/components/ngo/DonationForm.vue'
import IconBase from '@/components/ui/IconBase.vue'

const STEPS = ['amount', 'data', 'payment', 'done'] as const
type Step = (typeof STEPS)[number]

interface DonorValues {
  name: string
  email: string
  cpf: string
  cardNumber: string
  cardName: string
  cardExpiry: string
  cardCvv: string
}

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
usePageTitle(() => t('donate.title'))
const route = useRoute()
const router = useRouter()

const store = useNgoStore()
const donate = useDonateStore()
const auth = useAuthStore()
const ui = useUiStore()

const stepIndex = ref(0)
const step = computed<Step>(() => STEPS[stepIndex.value])
const payment = ref<PaymentMethod>('pix')

// Seed the campaign from the ?c=slug query param.
onMounted(() => {
  const slug = route.query.c as string | undefined
  if (slug) {
    const c = findCampaign(store.campaigns, slug)
    if (c) donate.setCampaign(c.id)
  }
})
watch(
  () => route.query.c,
  (slug) => {
    if (slug) {
      const c = findCampaign(store.campaigns, slug as string)
      if (c) donate.setCampaign(c.id)
    }
  }
)

const campaign = computed(() =>
  donate.campaignId != null ? store.campaigns.find((c) => c.id === donate.campaignId) : undefined
)
const activeCampaigns = computed(() => store.campaigns.filter((c) => c.status === 'ativa'))

const initialValues = computed<DonorValues>(() => ({
  name: auth.user?.name ?? '',
  email: auth.user?.email ?? '',
  cpf: '',
  cardNumber: '',
  cardName: '',
  cardExpiry: '',
  cardCvv: '',
}))

const schema = computed(() => {
  const req = t('donate.validation.required')
  return yup.object({
    name: yup.string().required(req).min(3, t('donate.validation.min')),
    email: yup.string().email(t('donate.validation.email')).required(req),
    cpf: yup.string().required(req),
    cardNumber: payment.value === 'card' ? yup.string().required(req).min(13, t('donate.validation.card')) : yup.string(),
    cardName: payment.value === 'card' ? yup.string().required(req) : yup.string(),
    cardExpiry: payment.value === 'card' ? yup.string().required(req) : yup.string(),
    cardCvv: payment.value === 'card' ? yup.string().required(req).min(3, t('donate.validation.cvv')) : yup.string(),
  })
})

function onSubmit(values: Record<string, any>) {
  if (step.value === 'data') {
    stepIndex.value = 2
    return
  }
  // payment step -> record the donation
  store.addDonation({
    donorId: auth.user?.id ?? 0,
    donorName: values.name,
    campaignId: campaign.value?.id ?? null,
    campaignTitle: campaign.value?.title ?? t('donate.generalFund'),
    amount: donate.amount,
    type: donate.recurrence,
    status: 'confirmada',
    method: payment.value,
  })
  ui.notifySuccess(t('donate.thankYou'))
  stepIndex.value = 3
}
</script>
