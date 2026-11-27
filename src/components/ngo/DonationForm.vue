<template>
  <div class="space-y-5">
    <div>
      <p class="mb-2 text-sm font-medium text-heading">{{ t('donate.chooseAmount') }}</p>
      <div class="grid gap-2" :class="compact ? 'grid-cols-3' : 'grid-cols-3 sm:grid-cols-5'">
        <button
          v-for="v in PRESET_AMOUNTS"
          :key="v"
          type="button"
          class="focus-ring rounded-lg border py-2.5 text-sm font-semibold transition"
          :class="
            amount === v
              ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/10'
              : 'border-themed text-body hover:border-brand-300'
          "
          @click="emit('amount', v)"
        >
          {{ formatCurrency(v, lang) }}
        </button>
      </div>
    </div>

    <div>
      <label for="custom-amount" class="mb-2 block text-sm font-medium text-heading">
        {{ t('donate.customAmount') }}
      </label>
      <div class="relative">
        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          <IconBase name="dollar" :size="18" />
        </span>
        <input
          id="custom-amount"
          type="number"
          :min="1"
          :value="isPreset ? '' : amount || ''"
          :placeholder="t('donate.customPlaceholder')"
          class="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent pl-10 pr-3 text-sm text-body"
          @input="emit('amount', Math.max(0, Number(($event.target as HTMLInputElement).value)))"
        />
      </div>
    </div>

    <div>
      <p class="mb-2 text-sm font-medium text-heading">{{ t('donate.frequency') }}</p>
      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="r in (['unica', 'recorrente'] as DonationType[])"
          :key="r"
          type="button"
          class="focus-ring flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition"
          :class="
            recurrence === r
              ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/10'
              : 'border-themed text-body hover:border-brand-300'
          "
          @click="emit('recurrence', r)"
        >
          <IconBase :name="r === 'recorrente' ? 'repeat' : 'heart'" :size="16" />
          {{ t(`donate.${r}`) }}
        </button>
      </div>
      <p v-if="recurrence === 'recorrente'" class="mt-2 text-xs text-muted">{{ t('donate.recurringHint') }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatCurrency } from '@/lib/format'
import { PRESET_AMOUNTS } from '@/stores/donate'
import type { DonationType } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(
  defineProps<{
    amount: number
    recurrence: DonationType
    compact?: boolean
  }>(),
  { compact: false }
)

const emit = defineEmits<{
  (e: 'amount', v: number): void
  (e: 'recurrence', r: DonationType): void
}>()

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const isPreset = computed(() => PRESET_AMOUNTS.includes(props.amount))
</script>
