import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { DonationType } from '@/data/types'

/** Suggested donation amounts shown as preset chips. */
export const PRESET_AMOUNTS = [25, 50, 100, 250, 500]

export interface DonationDraft {
  amount: number
  recurrence: DonationType
  campaignId: number | null
}

const DEFAULT: DonationDraft = { amount: 100, recurrence: 'unica', campaignId: null }

export const useDonateStore = defineStore(
  'ng-donate',
  () => {
    const amount = ref(DEFAULT.amount)
    const recurrence = ref<DonationType>(DEFAULT.recurrence)
    const campaignId = ref<number | null>(DEFAULT.campaignId)

    function setAmount(v: number) {
      amount.value = v
    }
    function setRecurrence(r: DonationType) {
      recurrence.value = r
    }
    function setCampaign(id: number | null) {
      campaignId.value = id
    }
    /** Seed the draft (e.g. coming from a campaign's suggested amount). */
    function start(patch: Partial<DonationDraft>) {
      if (patch.amount !== undefined) amount.value = patch.amount
      if (patch.recurrence !== undefined) recurrence.value = patch.recurrence
      if (patch.campaignId !== undefined) campaignId.value = patch.campaignId
    }
    function reset() {
      amount.value = DEFAULT.amount
      recurrence.value = DEFAULT.recurrence
      campaignId.value = DEFAULT.campaignId
    }

    return { amount, recurrence, campaignId, setAmount, setRecurrence, setCampaign, start, reset }
  },
  {
    persist: { key: 'ng-donate' },
  }
)
