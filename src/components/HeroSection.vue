<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-vue-next'
import FarmHeroScene from '@/components/FarmHeroScene.vue'
import { PROFILE } from '@/data/portfolio'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()
</script>

<template>
  <section id="inicio" class="pt-6 pb-12 sm:pt-8 sm:pb-16">
    <!-- Cozy framed farm window: minimal text, maximum personality! -->
    <div class="pixel-panel overflow-hidden">
      <div class="px-6 pt-8 pb-7 sm:px-10 sm:pt-11 sm:pb-9 lg:px-12 lg:pt-12">
        <p
          class="font-pixel hero-fade-up mb-4 inline-flex items-center gap-2 rounded-md border border-line-strong/60 bg-surface-subtle px-2.5 py-1 text-[10px] tracking-wide text-muted sm:text-[11px]"
          style="animation-delay: 40ms"
        >
          <span>JOÃO PESSOA, PB</span>
          <span aria-hidden="true" class="text-gold">★</span>
          <span>UFPB 2026</span>
        </p>

        <h1
          class="font-display mb-3 text-[clamp(2.5rem,6vw,4.35rem)] leading-[1.04] font-medium tracking-[-0.025em] text-ink"
        >
          <span class="hero-mask">
            <span class="hero-line-reveal block" style="animation-delay: 110ms">
              {{ PROFILE.name }}
            </span>
          </span>
        </h1>

        <p
          class="hero-fade-up mb-7 max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg"
          style="animation-delay: 200ms"
        >
          Engenheira de Software Full Stack — <em class="font-display italic text-ink">Web, APIs &amp; Qualidade</em>.
        </p>

        <div
          class="hero-fade-up flex flex-wrap items-center gap-3"
          style="animation-delay: 290ms"
        >
          <a
            v-magnetic="4"
            href="#projetos"
            class="pixel-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-pixel text-[11px] sm:text-xs"
          >
            <span>Explorar projetos</span>
            <ArrowDownRight class="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href="#sobre"
            class="pixel-btn inline-flex items-center gap-2 rounded-lg bg-surface-subtle px-4 py-2.5 font-pixel text-[11px] text-ink sm:text-xs"
          >
            <span>Sobre mim</span>
          </a>

          <div class="flex items-center gap-2 sm:ml-2">
            <a
              v-if="PROFILE.githubUrl"
              :href="PROFILE.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-muted transition-colors hover:bg-surface-subtle hover:text-ink"
            >
              <Github class="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight class="h-3 w-3" aria-hidden="true" />
            </a>

            <a
              v-if="PROFILE.linkedinUrl"
              :href="PROFILE.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-muted transition-colors hover:bg-surface-subtle hover:text-ink"
            >
              <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight class="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <!-- Panoramic pixel-art Stardew farm scene -->
      <FarmHeroScene :is-dark="isDark" />
    </div>

    <!-- Subtle scroll cue pointing toward the rope cat -->
    <p
      class="hero-fade-up mt-4 flex items-center justify-end gap-2 font-mono text-[11px] text-subtle"
      style="animation-delay: 420ms"
    >
      <span>role a página para ver o frajola descer na cordinha</span>
      <span aria-hidden="true" class="text-gold">↓</span>
    </p>
  </section>
</template>
