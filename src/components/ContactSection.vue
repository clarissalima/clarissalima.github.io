<script setup lang="ts">
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from 'lucide-vue-next'
import PixelBookStack from '@/components/PixelBookStack.vue'
import PixelIcons from '@/components/PixelIcons.vue'
import { PROFILE } from '@/data/portfolio'
import { useClipboard } from '@/composables/useClipboard'
import { useTheme } from '@/composables/useTheme'
import { useCozyAudio } from '@/composables/useCozyAudio'

const { copyText } = useClipboard()
const { isDark } = useTheme()
const { playClick } = useCozyAudio()

function handleCopyEmail(): void {
  playClick()
  void copyText(PROFILE.email, 'E-mail copiado!')
}
</script>

<template>
  <!-- Station 05 (CENTERED): Floats cleanly above the starlit crackling pixel Campfire! -->
  <section id="contato" class="world-station-center scroll-mt-12">
    <div v-reveal class="station-panel-contact pixel-panel relative mt-6 p-7 sm:p-9">
      <div class="absolute right-6 bottom-full -mb-[3px] sm:right-10" aria-hidden="true">
        <PixelBookStack :is-dark="isDark" :size="52" class="h-12 w-12 sm:h-[56px] sm:w-[56px]" />
      </div>

      <div class="mb-3 flex items-center justify-between gap-2.5">
        <div class="inline-flex items-center gap-2">
          <PixelIcons name="mailbox" :size="18" />
          <p class="font-pixel text-[10px] tracking-wider text-subtle uppercase sm:text-[11px]">
            05 · Contato
          </p>
        </div>
        <span class="font-pixel text-[9px] text-gold uppercase">Fogueira</span>
      </div>

      <h2
        class="font-display mb-3.5 text-[clamp(1.9rem,3.6vw,2.65rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
      >Vamos conversar sobre o seu próximo projeto ou <em class="italic text-accent">vaga</em>?</h2>

      <p class="mb-7 max-w-[54ch] text-sm leading-[1.7] text-muted sm:text-[0.96rem]">
        Disponível para oportunidades em Engenharia de Software, Front-end, Back-end ou Full Stack — remoto ou em João Pessoa.
      </p>

      <div class="flex flex-col flex-wrap gap-2.5 sm:flex-row sm:flex-nowrap sm:items-center">
        <a
          v-magnetic="4"
          :href="`mailto:${PROFILE.email}`"
          class="pixel-btn-primary inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-semibold sm:text-[0.82rem]"
          @click="playClick"
        >
          <Mail class="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{{ PROFILE.email }}</span>
        </a>

        <button
          type="button"
          class="pixel-btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-surface-subtle px-3.5 py-2.5 text-xs font-semibold text-ink sm:text-[0.82rem]"
          @click="handleCopyEmail"
        >
          <Copy class="h-3.5 w-3.5 shrink-0 text-subtle" aria-hidden="true" />
          <span>Copiar e-mail</span>
        </button>

        <a
          v-if="PROFILE.githubUrl"
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="pixel-btn inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-paper px-3 py-2.5 text-xs font-semibold text-ink sm:text-[0.82rem]"
        >
          <Github class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>GitHub</span>
          <ArrowUpRight class="h-3 w-3 shrink-0" aria-hidden="true" />
        </a>

        <a
          v-if="PROFILE.linkedinUrl"
          :href="PROFILE.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="pixel-btn inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-paper px-3 py-2.5 text-xs font-semibold text-ink sm:text-[0.82rem]"
        >
          <Linkedin class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3 w-3 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
