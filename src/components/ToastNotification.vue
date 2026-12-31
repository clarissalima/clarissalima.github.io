<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { useClipboard } from '@/composables/useClipboard'

const { toastMessage, isToastVisible } = useClipboard()
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <div
      v-if="isToastVisible"
      role="status"
      aria-live="polite"
      class="pixel-panel fixed right-16 bottom-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 font-pixel text-[10px] text-ink sm:right-20 sm:text-[11px]"
    >
      <Check class="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      <span>{{ toastMessage }}</span>
    </div>
  </Transition>
</template>
