<script setup lang="ts">
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from 'lucide-vue-next'
import PixelBookStack from '@/components/PixelBookStack.vue'
import PixelIcons from '@/components/PixelIcons.vue'
import { PROFILE } from '@/data/portfolio'
import { useClipboard } from '@/composables/useClipboard'
import { useTheme } from '@/composables/useTheme'

const { copyText } = useClipboard()
const { isDark } = useTheme()

function handleCopyEmail(): void {
  void copyText(PROFILE.email, 'E-mail copiado!')
}
</script>

<template>
  <section id="contato" class="scroll-mt-20 pt-20 pb-28 sm:pt-28 sm:pb-36">
    <div v-reveal class="pixel-panel relative mt-8 p-7 sm:p-11 lg:p-12">
      <!-- Cozy pixel book stack resting on top edge (single continuous rope cat lands right nearby!) -->
      <div class="absolute right-6 bottom-full -mb-[3px] sm:right-10" aria-hidden="true">
        <PixelBookStack :is-dark="isDark" :size="52" class="h-12 w-12 sm:h-[56px] sm:w-[56px]" />
      </div>

      <div class="max-w-3xl">
        <div class="mb-3 flex items-center gap-2.5">
          <PixelIcons name="mailbox" :size="18" />
          <p class="font-pixel text-[11px] tracking-wider text-subtle uppercase">
            05 · Contato
          </p>
        </div>

        <h2
          class="font-display mb-4 text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.45rem] sm:leading-[1.12]"
        >Vamos conversar sobre o seu próximo projeto ou <em class="italic text-accent">vaga</em>?</h2>

        <p class="mb-8 max-w-[56ch] text-sm leading-[1.7] text-muted sm:text-base">
          Disponível para oportunidades em Engenharia de Software, Front-end, Back-end ou Full Stack — remoto ou em João Pessoa.
        </p>

        <div class="flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
          <a
            v-magnetic="4"
            :href="`mailto:${PROFILE.email}`"
            class="pixel-btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
          >
            <Mail class="h-4 w-4" aria-hidden="true" />
            <span>{{ PROFILE.email }}</span>
          </a>

          <button
            type="button"
            class="pixel-btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-surface-subtle px-5 py-3 text-sm font-semibold text-ink"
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
            class="pixel-btn inline-flex items-center justify-center gap-1.5 rounded-lg bg-paper px-4 py-3 text-sm font-semibold text-ink"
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
            class="pixel-btn inline-flex items-center justify-center gap-1.5 rounded-lg bg-paper px-4 py-3 text-sm font-semibold text-ink"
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
