<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import type { ProjectCase } from '@/types/portfolio'

const props = defineProps<{
  project: ProjectCase | null
}>()

const emit = defineEmits<{
  close: []
}>()

const dialogRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

function getFocusableElements(): HTMLElement[] {
  if (!dialogRef.value) return []
  return Array.from(dialogRef.value.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null,
  )
}

function handleKeydown(event: KeyboardEvent): void {
  if (!props.project) return

  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
    return
  }

  if (event.key === 'Tab') {
    const focusable = getFocusableElements()
    if (focusable.length === 0) {
      event.preventDefault()
      return
    }

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const active = document.activeElement as HTMLElement | null

    if (event.shiftKey) {
      if (!active || active === first || !dialogRef.value?.contains(active)) {
        event.preventDefault()
        last.focus()
      }
    } else if (!active || active === last || !dialogRef.value?.contains(active)) {
      event.preventDefault()
      first.focus()
    }
  }
}

function handleBackdropClick(event: MouseEvent): void {
  if (event.target === event.currentTarget) {
    emit('close')
  }
}

let previousBodyOverflow = ''

watch(
  () => props.project,
  async (currentProject) => {
    if (currentProject) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeydown)
      await nextTick()
      closeButtonRef.value?.focus()
    } else {
      document.body.style.overflow = previousBodyOverflow
      window.removeEventListener('keydown', handleKeydown)
    }
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = previousBodyOverflow
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-220 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-160 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="project"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[4px] sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        @click="handleBackdropClick"
      >
        <Transition
          appear
          enter-active-class="transition duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
          enter-from-class="opacity-0 translate-y-3 scale-[0.97]"
          enter-to-class="opacity-100 translate-y-0 scale-100"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 translate-y-2 scale-[0.98]"
        >
          <div
            ref="dialogRef"
            class="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
          >
          <div class="flex shrink-0 items-start justify-between gap-4 border-b border-line px-6 pt-6 pb-5 sm:px-9 sm:pt-8">
            <div>
              <p class="mb-2 flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.08em] text-subtle uppercase">
                <span class="tabular-nums">{{ project.index }}</span>
                <span aria-hidden="true" class="h-px w-4 bg-line-strong"></span>
                <span>{{ project.eyebrow }}</span>
              </p>
              <h3
                id="project-modal-title"
                class="font-display text-2xl font-normal tracking-[-0.02em] text-ink sm:text-[2rem] sm:leading-[1.15]"
              >
                {{ project.title }}
              </h3>
            </div>

            <button
              ref="closeButtonRef"
              type="button"
              aria-label="Fechar detalhes do case"
              class="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:bg-paper hover:text-ink"
              @click="emit('close')"
            >
              <X class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div class="overflow-y-auto px-6 py-6 sm:px-9 sm:py-7">
            <p class="mb-7 text-sm leading-[1.72] text-muted sm:text-[0.95rem]">
              {{ project.summary }}
            </p>

            <div class="mb-7 space-y-5">
              <div class="rounded-xl border border-line bg-paper p-5">
                <h4 class="mb-2 font-mono text-[11px] font-medium tracking-[0.08em] text-subtle uppercase">
                  Contexto e atuação
                </h4>
                <p class="text-sm leading-[1.68] text-ink">
                  {{ project.context }}
                </p>
              </div>

              <div class="rounded-xl border border-line bg-paper p-5">
                <h4 class="mb-3 font-mono text-[11px] font-medium tracking-[0.08em] text-subtle uppercase">
                  Principais entregas
                </h4>
                <ul class="space-y-2 text-sm leading-[1.65] text-ink">
                  <li
                    v-for="item in project.deliverables"
                    :key="item"
                    class="flex items-start gap-2.5"
                  >
                    <span class="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-subtle" aria-hidden="true"></span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h4 class="mb-3 font-mono text-[11px] font-medium tracking-[0.08em] text-subtle uppercase">
                Tecnologias e práticas
              </h4>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
