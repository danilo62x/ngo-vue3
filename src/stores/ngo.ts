import { defineStore } from 'pinia'
import { ref } from 'vue'
import { CAMPAIGNS, DONATIONS, DONORS, PROJECTS, VOLUNTEERS } from '@/data/mock'
import type { Campaign, Donation, Donor, Project, Volunteer } from '@/data/types'
import type { CampaignFilters, DonationFilters } from '@/data/query'

let seq = 5000
const nextId = () => ++seq

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const DEFAULT_CAMPAIGN_FILTERS: CampaignFilters = { query: '', cause: '', status: '' }
const DEFAULT_DONATION_FILTERS: DonationFilters = {
  query: '',
  type: '',
  status: '',
  campaignId: null,
  period: 'all',
}

export const useNgoStore = defineStore(
  'ng-ngo',
  () => {
    const campaigns = ref<Campaign[]>([...CAMPAIGNS])
    const donations = ref<Donation[]>([...DONATIONS])
    const donors = ref<Donor[]>([...DONORS])
    const projects = ref<Project[]>([...PROJECTS])
    const volunteers = ref<Volunteer[]>([...VOLUNTEERS])

    // Persisted filters
    const campaignFilters = ref<CampaignFilters>({ ...DEFAULT_CAMPAIGN_FILTERS })
    const donationFilters = ref<DonationFilters>({ ...DEFAULT_DONATION_FILTERS })

    function setCampaignFilters(patch: Partial<CampaignFilters>) {
      campaignFilters.value = { ...campaignFilters.value, ...patch }
    }
    function setDonationFilters(patch: Partial<DonationFilters>) {
      donationFilters.value = { ...donationFilters.value, ...patch }
    }
    function resetCampaignFilters() {
      campaignFilters.value = { ...DEFAULT_CAMPAIGN_FILTERS }
    }
    function resetDonationFilters() {
      donationFilters.value = { ...DEFAULT_DONATION_FILTERS }
    }

    // Campaigns
    function createCampaign(c: Omit<Campaign, 'id' | 'slug' | 'raised' | 'donors'>): Campaign {
      const id = nextId()
      const campaign: Campaign = { ...c, id, slug: `${slugify(c.title)}-${id}`, raised: 0, donors: 0 }
      campaigns.value = [campaign, ...campaigns.value]
      return campaign
    }
    function updateCampaign(id: number, patch: Partial<Campaign>) {
      campaigns.value = campaigns.value.map((c) => (c.id === id ? { ...c, ...patch } : c))
    }
    function removeCampaign(id: number) {
      campaigns.value = campaigns.value.filter((c) => c.id !== id)
    }

    // Donations
    function addDonation(d: Omit<Donation, 'id' | 'date'>): Donation {
      const id = nextId()
      const donation: Donation = { ...d, id, date: new Date().toISOString().slice(0, 10) }
      donations.value = [donation, ...donations.value]
      // Reflect the contribution on its campaign totals.
      if (d.campaignId != null && d.status === 'confirmada') {
        campaigns.value = campaigns.value.map((c) =>
          c.id === d.campaignId ? { ...c, raised: c.raised + d.amount, donors: c.donors + 1 } : c
        )
      }
      return donation
    }

    // Projects
    function addProject(p: Omit<Project, 'id'>): Project {
      const id = nextId()
      const project: Project = { ...p, id }
      projects.value = [project, ...projects.value]
      return project
    }
    function updateProject(id: number, patch: Partial<Project>) {
      projects.value = projects.value.map((p) => (p.id === id ? { ...p, ...patch } : p))
    }

    function reset() {
      campaigns.value = [...CAMPAIGNS]
      donations.value = [...DONATIONS]
      donors.value = [...DONORS]
      projects.value = [...PROJECTS]
      volunteers.value = [...VOLUNTEERS]
      campaignFilters.value = { ...DEFAULT_CAMPAIGN_FILTERS }
      donationFilters.value = { ...DEFAULT_DONATION_FILTERS }
    }

    return {
      campaigns,
      donations,
      donors,
      projects,
      volunteers,
      campaignFilters,
      donationFilters,
      setCampaignFilters,
      setDonationFilters,
      resetCampaignFilters,
      resetDonationFilters,
      createCampaign,
      updateCampaign,
      removeCampaign,
      addDonation,
      addProject,
      updateProject,
      reset,
    }
  },
  {
    persist: {
      key: 'ng-ngo',
      pick: [
        'campaigns',
        'donations',
        'donors',
        'projects',
        'volunteers',
        'campaignFilters',
        'donationFilters',
      ],
    },
  }
)
