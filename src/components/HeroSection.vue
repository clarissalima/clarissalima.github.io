<script setup lang="ts">
import { ArrowDownRight, Github, Linkedin } from 'lucide-vue-next'
import PixelIcons from '@/components/PixelIcons.vue'
import { PROFILE } from '@/data/portfolio'
import { useCozyAudio } from '@/composables/useCozyAudio'

const { playClick } = useCozyAudio()
</script>

<template>
  <!-- Station 00 (LEFT): Sculpted Stardew Ex-Libris Hero Crest; Farmhouse + Windmill + Chickens shine unobstructed on RIGHT! -->
  <section
    id="inicio"
    class="flex min-h-[100svh] flex-col justify-between pt-24 pb-16 sm:pt-28 sm:pb-16"
  >
    <div class="station-panel hero-crest my-auto px-6 py-6 sm:px-7 sm:py-7">
      <!-- 4 subtle 16-bit antique brass corner studs -->
      <span aria-hidden="true" class="hero-crest-rivet top-2.5 left-2.5" />
      <span aria-hidden="true" class="hero-crest-rivet top-2.5 right-2.5" />
      <span aria-hidden="true" class="hero-crest-rivet bottom-2.5 left-2.5" />
      <span aria-hidden="true" class="hero-crest-rivet bottom-2.5 right-2.5" />

      <!-- Top editorial rail -->
      <div
        class="hero-fade-up mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3"
        style="animation-delay: 20ms"
      >
        <p class="font-pixel inline-flex items-center gap-2 text-[10px] tracking-[0.06em] text-subtle sm:text-[10.5px]">
          <PixelIcons name="sprout" :size="16" />
          <span>JOÃO PESSOA, PB</span>
          <span aria-hidden="true" class="text-gold">★</span>
          <span>UFPB 2026</span>
        </p>
        <span class="font-pixel text-[9.5px] tracking-wider text-accent uppercase">
          Full Stack
        </span>
      </div>

      <!-- Commanding Display Title -->
      <h1
        class="font-display hero-title-ink text-[clamp(2.8rem,5.4vw,4.35rem)] leading-[0.95] font-bold tracking-[-0.035em]"
      >
        <span class="hero-mask pb-1">
          <span class="hero-line-reveal block" style="animation-delay: 60ms">
            {{ PROFILE.name }}
          </span>
        </span>
      </h1>

      <!-- Handcrafted Stardew × Editorial ornament divider -->
      <div
        aria-hidden="true"
        class="hero-fade-up my-4 flex items-center gap-2.5"
        style="animation-delay: 95ms"
      >
        <span class="h-[3px] w-11 bg-accent" />
        <span class="h-1.5 w-1.5 bg-gold" />
        <span class="h-px flex-1 bg-line/75" />
      </div>

      <!-- Calm, readable positioning copy -->
      <p
        class="font-display hero-fade-up mb-6 max-w-[40ch] text-[clamp(1.04rem,1.5vw,1.22rem)] leading-[1.48] text-muted"
        style="animation-delay: 120ms"
      >
        <strong class="font-semibold text-ink">Engenheira de Software Full Stack</strong>{{ ' ' }}<span class="italic">construindo sistemas web, APIs REST e qualidade em produção.</span>
      </p>

      <!-- Tactile 16-bit CTAs -->
      <div
        class="hero-fade-up flex flex-wrap items-center gap-2"
        style="animation-delay: 165ms"
      >
        <a
          v-magnetic="4"
          href="#sobre"
          class="pixel-btn-primary inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 font-pixel text-[10px]"
          @click="playClick"
        >
          <span>Iniciar jornada</span>
          <ArrowDownRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <a
          href="#projetos"
          class="pixel-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-surface px-2.5 py-2 font-pixel text-[10px] text-ink"
          @click="playClick"
        >
          <span>Projetos</span>
        </a>

        <a
          v-if="PROFILE.githubUrl"
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="pixel-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-surface px-2.5 py-2 text-[11.5px] font-semibold text-ink"
        >
          <Github class="h-3.5 w-3.5" aria-hidden="true" />
          <span>GitHub</span>
        </a>

        <a
          v-if="PROFILE.linkedinUrl"
          :href="PROFILE.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="pixel-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-surface px-2.5 py-2 text-[11.5px] font-semibold text-ink"
        >
          <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
      </div>

      <!-- Quiet integrated interactive world hint -->
      <p
        class="hero-fade-up mt-5 flex items-center gap-2 border-t border-line/70 pt-3 font-mono text-[11px] text-subtle"
        style="animation-delay: 215ms"
      >
        <span aria-hidden="true" class="text-gold">★</span>
        <span>dica: clique no moinho, nas galinhas ou no gatinho</span>
      </p>
    </div>
  </section>
</template>
