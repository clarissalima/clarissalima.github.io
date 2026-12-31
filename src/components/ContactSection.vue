<script setup lang="ts">
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from 'lucide-vue-next'
import { PROFILE } from '@/data/portfolio'
import { useClipboard } from '@/composables/useClipboard'

const { copyText } = useClipboard()

function handleCopyEmail(): void {
  void copyText(PROFILE.email, 'E-mail copiado para a área de transferência!')
}
</script>

<template>
  <section id="contato" class="scroll-mt-16 py-20 sm:py-28">
    <div class="rounded-3xl border border-line bg-surface p-8 sm:p-12 lg:p-14">
      <div class="max-w-2xl">
        <p class="mb-3 font-mono text-[11px] font-medium tracking-[0.12em] text-subtle uppercase">
          Contato
        </p>
        <h2
          class="font-display mb-4 text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.5rem] sm:leading-[1.12]"
        >Vamos conversar sobre o seu próximo projeto ou <em class="italic">vaga</em>?</h2>
        <p class="mb-9 max-w-[56ch] text-sm leading-[1.7] text-muted sm:text-base">
          Disponível para oportunidades em Engenharia de Software, Front-end, Back-end ou Full Stack — remoto ou em João Pessoa.
        </p>

        <div class="flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
          <a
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
