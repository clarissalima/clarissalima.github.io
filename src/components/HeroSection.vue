<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-vue-next'
import { PROFILE } from '@/data/portfolio'
import { useCozyAudio } from '@/composables/useCozyAudio'

const { playClick } = useCozyAudio()
</script>

<template>
  <!-- Station 00 (LEFT): Monumental frameless Hero over morning sky; Farmhouse + Windmill + Chickens shine on RIGHT! -->
  <section
    id="inicio"
    class="flex min-h-[100svh] flex-col justify-between pt-24 pb-16 sm:pt-28 sm:pb-16"
  >
    <div class="station-panel-wide hero-scrim my-auto">
      <p
        class="pixel-panel font-pixel hero-fade-up mb-5 inline-flex items-center gap-2 px-3 py-1.5 text-[10px] tracking-wide text-ink sm:text-[11px]"
        style="animation-delay: 20ms"
      >
        <span>JOÃO PESSOA, PB</span>
        <span aria-hidden="true" class="text-gold">★</span>
        <span>UFPB 2026</span>
      </p>

      <h1
        class="font-display mb-4 text-[clamp(3rem,7.2vw,5.3rem)] leading-[0.96] font-semibold tracking-[-0.035em] text-ink drop-shadow-[0_2px_0_rgba(245,238,219,0.85)] dark-hero-shadow"
      >
        <span class="hero-mask">
          <span class="hero-line-reveal block" style="animation-delay: 60ms">
            {{ PROFILE.name }}
          </span>
        </span>
      </h1>

      <p
        class="font-display hero-fade-up mb-7 inline-block max-w-[34ch] rounded-xl bg-surface/72 px-3.5 py-2 text-[clamp(1.15rem,2vw,1.55rem)] leading-[1.3] italic text-ink backdrop-blur-[2px]"
        style="animation-delay: 110ms"
      >
        Engenheira de Software Full Stack construindo sistemas web, APIs REST e qualidade em produção.
      </p>

      <div
        class="hero-fade-up flex flex-wrap items-center gap-2.5 sm:gap-3"
        style="animation-delay: 160ms"
      >
        <a
          v-magnetic="4"
          href="#sobre"
          class="pixel-btn-primary inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2.5 font-pixel text-[10.5px] sm:text-[11px]"
          @click="playClick"
        >
          <span>Iniciar jornada</span>
          <ArrowDownRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <a
          href="#projetos"
          class="pixel-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-surface px-3.5 py-2.5 font-pixel text-[10.5px] text-ink sm:text-[11px]"
          @click="playClick"
        >
          <span>Projetos</span>
        </a>

        <a
          v-if="PROFILE.githubUrl"
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="pixel-btn inline-flex items-center gap-1 rounded-lg bg-surface/95 px-3 py-2 text-xs font-semibold text-ink"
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
          class="pixel-btn inline-flex items-center gap-1 rounded-lg bg-surface/95 px-3 py-2 text-xs font-semibold text-ink"
        >
          <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      <p
        class="hero-fade-up mt-6 inline-flex items-center gap-2 rounded-md bg-surface/80 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur-[2px]"
        style="animation-delay: 220ms"
      >
        <span aria-hidden="true" class="text-gold">★</span>
        <span>dica: clique no moinho ou nas galinhas ao lado</span>
      </p>
    </div>
  </section>
</template>
