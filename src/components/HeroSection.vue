<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-vue-next'
import { PROFILE } from '@/data/portfolio'
</script>

<template>
  <!-- Open fullscreen sky hero: floats directly over the living pixel-art Stardew world! -->
  <section
    id="inicio"
    class="flex min-h-[calc(100svh-4rem)] flex-col justify-between pt-10 pb-10 sm:pt-14 sm:pb-12"
  >
    <div class="max-w-2xl">
      <p
        class="pixel-panel font-pixel hero-fade-up mb-5 inline-flex items-center gap-2 px-3 py-1.5 text-[10px] tracking-wide text-ink sm:text-[11px]"
        style="animation-delay: 40ms"
      >
        <span>JOÃO PESSOA, PB</span>
        <span aria-hidden="true" class="text-gold">★</span>
        <span>UFPB 2026</span>
      </p>

      <h1
        class="font-display mb-3 text-[clamp(2.8rem,7vw,5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-ink drop-shadow-[0_2px_0_rgba(245,238,219,0.75)] dark-hero-shadow"
      >
        <span class="hero-mask">
          <span class="hero-line-reveal block" style="animation-delay: 110ms">
            {{ PROFILE.name }}
          </span>
        </span>
      </h1>

      <p
        class="hero-fade-up mb-7 inline-block rounded-lg bg-surface/80 px-3 py-1.5 text-base font-medium leading-relaxed text-ink backdrop-blur-[2px] sm:text-lg"
        style="animation-delay: 200ms"
      >
        Engenheira de Software Full Stack — <em class="font-display italic">Web, APIs &amp; Qualidade</em>.
      </p>

      <div
        class="hero-fade-up flex flex-wrap items-center gap-3"
        style="animation-delay: 290ms"
      >
        <a
          v-magnetic="4"
          href="#sobre"
          class="pixel-btn-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-pixel text-[11px] sm:text-xs"
        >
          <span>Iniciar jornada</span>
          <ArrowDownRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <a
          href="#projetos"
          class="pixel-btn inline-flex items-center gap-2 rounded-lg bg-surface px-4 py-2.5 font-pixel text-[11px] text-ink sm:text-xs"
        >
          <span>Ver projetos</span>
        </a>

        <a
          v-if="PROFILE.githubUrl"
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="pixel-btn inline-flex items-center gap-1 rounded-lg bg-surface/90 px-3 py-2 text-xs font-semibold text-ink"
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
          class="pixel-btn inline-flex items-center gap-1 rounded-lg bg-surface/90 px-3 py-2 text-xs font-semibold text-ink"
        >
          <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>

    <!-- Bottom floating cue leaving the living farm landscape unobstructed -->
    <div class="hero-fade-up flex items-end justify-end pt-12" style="animation-delay: 440ms">
      <p
        class="pixel-panel inline-flex items-center gap-2 px-3 py-1.5 font-pixel text-[9px] text-ink sm:text-[10px]"
      >
        <span>Role para mudar o cenário</span>
        <span aria-hidden="true" class="gentle-bob inline-block text-gold">↓</span>
      </p>
    </div>
  </section>
</template>
