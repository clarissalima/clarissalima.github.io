<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-vue-next'
import PixelCat, { type CatPose } from '@/components/PixelCat.vue'
import { HIGHLIGHTS, PROFILE } from '@/data/portfolio'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'

const { scrollY } = useScrollProgress()
const { isDark } = useTheme()

const HERO_QUIPS = ['segurando!', 'miau!', 'ui, tá descendo', 'soltei não~']
const quipIndex = ref(0)
const bubbleText = ref('')
const isHopping = ref(false)
let bubbleTimer: ReturnType<typeof setTimeout> | null = null
let hopTimer: ReturnType<typeof setTimeout> | null = null

const isStraining = computed(() => scrollY.value >= 24 && scrollY.value < 190)
const hasLetGo = computed(() => scrollY.value >= 190)

const catPose = computed<CatPose>(() => {
  if (hasLetGo.value) return 'falling'
  if (isStraining.value) return 'straining'
  return 'hanging'
})

const catTransformStyle = computed(() => {
  if (hasLetGo.value) {
    return {
      transform: 'translate3d(0, 40px, 0) scale(0.92)',
      opacity: '0',
    }
  }
  if (isStraining.value) {
    const progress = (scrollY.value - 24) / (190 - 24)
    const dropPx = progress * 22
    const stretchY = 1 + progress * 0.09
    return {
      transform: `translate3d(0, ${dropPx.toFixed(1)}px, 0) scaleY(${stretchY.toFixed(3)})`,
      opacity: '1',
    }
  }
  return {
    transform: 'translate3d(0, 0, 0) scaleY(1)',
    opacity: '1',
  }
})

function handleCatClick(): void {
  if (hasLetGo.value) return
  bubbleText.value = HERO_QUIPS[quipIndex.value % HERO_QUIPS.length]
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
  }, 1900)
}

onBeforeUnmount(() => {
  if (bubbleTimer) clearTimeout(bubbleTimer)
  if (hopTimer) clearTimeout(hopTimer)
})
</script>

<template>
  <!-- Fixed cat gripping the bottom edge of the sticky header so it stays visible while straining! -->
  <div
    class="pointer-events-none fixed inset-x-0 top-16 z-30"
    :aria-hidden="hasLetGo"
  >
    <div class="relative mx-auto max-w-5xl px-5 sm:px-8">
      <div
        class="absolute top-0 right-4 -mt-[4px] origin-top transition-[transform,opacity] duration-300 ease-out sm:right-8"
        :style="catTransformStyle"
      >
        <div class="relative flex flex-col items-end">
          <button
            type="button"
            class="cursor-pointer rounded-b-xl p-0.5 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            :class="hasLetGo ? 'pointer-events-none' : 'pointer-events-auto'"
            :tabindex="hasLetGo ? -1 : 0"
            aria-label="Gatinho frajola segurando a página — clique para interagir"
            title="Miau! Role a página para ver"
            @click="handleCatClick"
          >
            <div :class="[isHopping ? 'cat-hop' : '']">
              <PixelCat :pose="catPose" :is-dark="isDark" :size="64" class="h-14 w-14 sm:h-[72px] sm:w-[72px]" />
            </div>
          </button>

          <Transition
            enter-active-class="transition duration-180 ease-out"
            enter-from-class="opacity-0 -translate-y-1 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <span
              v-if="bubbleText && !hasLetGo"
              role="status"
              aria-live="polite"
              class="pointer-events-none absolute top-3 right-full mr-2 whitespace-nowrap rounded-lg border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-ink shadow-md"
            >
              {{ bubbleText }}
            </span>
          </Transition>

          <span
            v-if="!bubbleText && isStraining"
            aria-hidden="true"
            class="pointer-events-none absolute top-3 right-full mr-2 hidden whitespace-nowrap rounded-lg border border-line bg-surface/95 px-2 py-0.5 font-mono text-[10px] text-subtle shadow-sm sm:inline-block"
          >
            segurando...
          </span>
        </div>
      </div>
    </div>
  </div>

  <section id="inicio" class="relative border-b border-line pt-12 pb-14 sm:pt-14 sm:pb-16 lg:pt-16">
    <div class="max-w-3xl pr-16 sm:pr-24 lg:pr-10">
      <p
        class="hero-fade-up mb-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tracking-wide text-subtle uppercase"
        style="animation-delay: 40ms"
      >
        <span>{{ PROFILE.location }}</span>
        <span aria-hidden="true" class="text-line-strong">/</span>
        <span>{{ PROFILE.educationShort }}</span>
      </p>

      <h1
        class="font-display mb-6 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.025em] text-ink"
      >
        <span class="hero-mask">
          <span class="hero-line-reveal block" style="animation-delay: 110ms">
            {{ PROFILE.headline }}
          </span>
        </span>
        <span class="hero-mask">
          <span class="hero-line-reveal block" style="animation-delay: 200ms">
            <em class="font-display font-normal italic">{{ PROFILE.headlineEmphasis }}</em>
            {{ PROFILE.headlineSuffix }}
          </span>
        </span>
      </h1>

      <p
        class="hero-fade-up mb-8 max-w-[62ch] text-base leading-[1.68] text-muted sm:text-[1.05rem]"
        style="animation-delay: 290ms"
      >
        {{ PROFILE.summary }}
      </p>

      <div
        class="hero-fade-up flex flex-wrap items-center gap-3"
        style="animation-delay: 380ms"
      >
        <a
          v-magnetic="5"
          href="#projetos"
          class="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
        >
          <span>Ver projetos e cases</span>
          <ArrowDownRight class="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          :href="`mailto:${PROFILE.email}`"
          class="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
        >
          <Mail class="h-4 w-4 text-subtle" aria-hidden="true" />
          <span>Enviar e-mail</span>
        </a>

        <a
          v-if="PROFILE.githubUrl"
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 rounded-full border border-transparent px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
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
          class="inline-flex items-center gap-1.5 rounded-full border border-transparent px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
        >
          <Linkedin class="h-4 w-4" aria-hidden="true" />
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>

    <!-- Drawn hairline + Editorial Metadata Strip -->
    <div
      class="hairline-draw mt-10 h-px w-full bg-line sm:mt-12"
      style="animation-delay: 440ms"
      aria-hidden="true"
    ></div>

    <dl
      class="hero-fade-up grid grid-cols-2 gap-x-6 gap-y-6 pt-7 sm:grid-cols-4 sm:gap-x-8 sm:pt-8"
      style="animation-delay: 480ms"
    >
      <div v-for="item in HIGHLIGHTS" :key="item.label" class="space-y-1.5">
        <dt class="font-mono text-[11px] font-medium tracking-[0.08em] text-subtle uppercase">
          {{ item.label }}
        </dt>
        <dd class="text-sm font-medium text-ink">
          {{ item.value }}
        </dd>
      </div>
    </dl>
  </section>
</template>
