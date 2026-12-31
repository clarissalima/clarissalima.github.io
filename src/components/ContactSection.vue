<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from 'lucide-vue-next'
import PixelCat from '@/components/PixelCat.vue'
import PixelBookStack from '@/components/PixelBookStack.vue'
import { PROFILE } from '@/data/portfolio'
import { useClipboard } from '@/composables/useClipboard'
import { useTheme } from '@/composables/useTheme'

const { copyText } = useClipboard()
const { isDark } = useTheme()

const REST_QUIPS = ['hora de conversar!', 'manda um oi~', 'livros + código', 'purr...']
const quipIndex = ref(0)
const bubbleText = ref('')
const isHopping = ref(false)
let bubbleTimer: ReturnType<typeof setTimeout> | null = null
let hopTimer: ReturnType<typeof setTimeout> | null = null

function handleCopyEmail(): void {
  void copyText(PROFILE.email, 'E-mail copiado para a área de transferência!')
}

function handleCatClick(): void {
  bubbleText.value = REST_QUIPS[quipIndex.value % REST_QUIPS.length]
  quipIndex.value += 1

  isHopping.value = false
  requestAnimationFrame(() => {
    isHopping.value = true
  })

  if (hopTimer) clearTimeout(hopTimer)
  hopTimer = setTimeout(() => {
    isHopping.value = false
  }, 440)

  if (bubbleTimer) clearTimeout(bubbleTimer)
  bubbleTimer = setTimeout(() => {
    bubbleText.value = ''
  }, 2200)
}

onBeforeUnmount(() => {
  if (bubbleTimer) clearTimeout(bubbleTimer)
  if (hopTimer) clearTimeout(hopTimer)
})
</script>

<template>
  <section id="contato" class="scroll-mt-16 py-20 sm:py-28">
    <div v-reveal class="relative mt-10 rounded-3xl border border-line bg-surface p-8 sm:p-12 lg:p-14">
      <!-- Resting tuxedo cat + pixel book stack sitting atop the card border -->
      <div class="absolute right-6 bottom-full -mb-[6px] flex items-end gap-1 sm:right-10">
        <div class="relative">
          <Transition
            enter-active-class="transition duration-180 ease-out"
            enter-from-class="opacity-0 translate-y-1 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <span
              v-if="bubbleText"
              role="status"
              aria-live="polite"
              class="pointer-events-none absolute right-0 bottom-full mb-1 whitespace-nowrap rounded-lg border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-ink shadow-md"
            >
              {{ bubbleText }}
            </span>
          </Transition>

          <button
            type="button"
            class="cursor-pointer rounded-t-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Fazer carinho no gatinho frajola descansando"
            title="Clique no frajola!"
            @click="handleCatClick"
          >
            <div :class="[isHopping ? 'cat-hop' : '']">
              <PixelCat pose="resting" :is-dark="isDark" :size="60" class="h-14 w-14 sm:h-[64px] sm:w-[64px]" />
            </div>
          </button>
        </div>

        <PixelBookStack :is-dark="isDark" :size="48" class="-mb-[1px] h-11 w-11 sm:h-12 sm:w-12" />
      </div>

      <div class="max-w-2xl">
        <p class="mb-3 font-mono text-[11px] font-medium tracking-[0.12em] text-subtle uppercase">
          04 · Contato
        </p>
        <h2
          class="font-display mb-4 text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.5rem] sm:leading-[1.12]"
        >Vamos conversar sobre o seu próximo projeto ou <em class="italic">vaga</em>?</h2>
        <p class="mb-9 max-w-[56ch] text-sm leading-[1.7] text-muted sm:text-base">
          Disponível para oportunidades em Engenharia de Software, Front-end, Back-end ou Full Stack — remoto ou em João Pessoa.
        </p>

        <div class="flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
          <a
            v-magnetic="5"
            :href="`mailto:${PROFILE.email}`"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
          >
            <Mail class="h-4 w-4" aria-hidden="true" />
            <span>{{ PROFILE.email }}</span>
          </a>

          <button
            type="button"
            class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-line-strong bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            @click="handleCopyEmail"
          >
            <Copy class="h-4 w-4 text-subtle" aria-hidden="true" />
            <span>Copiar e-mail</span>
          </button>

          <a
            v-if="PROFILE.githubUrl"
            :href="PROFILE.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-paper px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Github class="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            v-if="PROFILE.linkedinUrl"
            :href="PROFILE.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-paper px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Linkedin class="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
