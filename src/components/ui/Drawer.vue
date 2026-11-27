<template>
  <Teleport to="body">
    <div :class="['fixed inset-0 z-[80]', open ? '' : 'pointer-events-none']" :aria-hidden="!open">
      <div
        :class="['absolute inset-0 bg-gray-900/50 transition-opacity', open ? 'opacity-100' : 'opacity-0']"
        @click="emit('close')"
      />
      <aside
        :class="[
          'surface-card absolute top-0 flex h-full w-full flex-col shadow-theme-xl transition-transform duration-300',
          width,
          side === 'right' ? 'right-0 border-l' : 'left-0 border-r',
          open ? 'translate-x-0' : side === 'right' ? 'translate-x-full' : '-translate-x-full',
        ]"
        role="dialog"
        :aria-label="title"
      >
        <header class="flex items-center justify-between border-b border-themed px-5 py-4">
          <h2 class="text-base font-semibold text-heading">{{ title }}</h2>
          <button
            type="button"
            class="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:text-heading"
            aria-label="Fechar"
            @click="emit('close')"
          >
            <IconBase name="x" :size="20" />
          </button>
        </header>
        <div class="flex-1 overflow-y-auto px-5 py-5">
          <slot />
        </div>
        <footer v-if="$slots.footer" class="border-t border-themed px-5 py-4">
          <slot name="footer" />
        </footer>
      </aside>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'
import IconBase from './IconBase.vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    side?: 'left' | 'right'
    width?: string
  }>(),
  { side: 'right', width: 'max-w-md' }
)

const emit = defineEmits<{ (e: 'close'): void }>()

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) emit('close')
}

watch(
  () => props.open,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  }
)

onMounted(() => document.addEventListener('keydown', onKey))
onUnmounted(() => {
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>
