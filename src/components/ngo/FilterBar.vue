<template>
  <div class="flex flex-wrap items-center gap-3">
    <div v-if="search" class="relative min-w-[200px] flex-1">
      <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
        <IconBase name="search" :size="16" />
      </span>
      <input
        :value="search.value"
        :placeholder="search.placeholder ?? t('common.search')"
        class="focus-ring h-10 w-full rounded-lg border border-themed bg-transparent pl-9 pr-3 text-sm text-body"
        @input="search.onChange(($event.target as HTMLInputElement).value)"
      />
    </div>
    <select
      v-for="(s, i) in selects"
      :key="i"
      :value="s.value"
      class="focus-ring h-10 rounded-lg border border-themed bg-transparent px-3 text-sm text-body"
      @change="s.onChange(($event.target as HTMLSelectElement).value)"
    >
      <option value="">{{ s.placeholder }}</option>
      <option v-for="o in s.options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
    <slot />
    <button
      v-if="onReset"
      type="button"
      class="focus-ring inline-flex h-10 items-center gap-1.5 rounded-lg border border-themed px-3 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
      @click="onReset"
    >
      <IconBase name="refresh-cw" :size="15" />
      {{ t('common.clear') }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

interface SelectConfig {
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  placeholder: string
}

withDefaults(
  defineProps<{
    search?: { value: string; onChange: (v: string) => void; placeholder?: string }
    selects?: SelectConfig[]
    onReset?: () => void
  }>(),
  { selects: () => [] }
)

const { t } = useI18n()
</script>
