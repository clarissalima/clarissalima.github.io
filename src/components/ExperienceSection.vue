<script setup lang="ts">
import { computed, ref } from 'vue'
import PixelIcons from '@/components/PixelIcons.vue'
import { EDUCATION, EXPERIENCES } from '@/data/portfolio'
import { useScrollProgress } from '@/composables/useScrollProgress'

const { scrollY } = useScrollProgress()
const timelineRef = ref<HTMLElement | null>(null)

const lineProgress = computed(() => {
  void scrollY.value
  const el = timelineRef.value
  if (!el || typeof window === 'undefined') return 0
  const rect = el.getBoundingClientRect()
  const triggerPoint = window.innerHeight * 0.72
  const traveled = triggerPoint - rect.top
  return Math.min(1, Math.max(0, traveled / Math.max(1, rect.height)))
})
</script>

<template>
  <section id="experiencia" class="scroll-mt-20 border-b border-line py-16 sm:py-20">
    <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-4">
        <div v-reveal class="lg:sticky lg:top-28">
          <div class="mb-2.5 flex items-center gap-2.5">
            <PixelIcons name="book" :size="18" />
            <p class="font-pixel text-[11px] tracking-wider text-subtle uppercase">
              03 · Trajetória
            </p>
          </div>
          <h2
            class="font-display mb-4 text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.35rem] sm:leading-[1.12]"
          >
            Experiência &amp; <em class="italic text-accent">Formação</em>
          </h2>
          <p class="max-w-[34ch] text-sm leading-[1.7] text-muted">
            Desenvolvimento de sistemas web em produção aliado à pesquisa aplicada em observabilidade de alto volume e engenharia de qualidade.
          </p>
        </div>
      </div>

      <div class="lg:col-span-8">
        <div ref="timelineRef" class="relative pl-6 sm:pl-8">
          <!-- Scroll-drawn vertical green vine/wood rule -->
          <div class="absolute top-0 bottom-0 left-0 w-[3px] rounded-full bg-line" aria-hidden="true">
            <div
              class="h-full w-full origin-top rounded-full bg-accent transition-transform duration-150"
              :style="{ transform: `scaleY(${lineProgress.toFixed(4)})` }"
            ></div>
          </div>

          <div class="divide-y divide-line border-t-2 border-b-2 border-line">
            <article
              v-for="(experience, idx) in EXPERIENCES"
              :key="experience.id"
              v-reveal="idx * 70"
              class="relative py-7 sm:py-8"
            >
              <span
                class="absolute top-8.5 -left-[28px] h-2.5 w-2.5 border-2 border-ink bg-gold sm:-left-[36px]"
                aria-hidden="true"
              ></span>

              <div class="mb-2.5 flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                <h3 class="text-base font-bold tracking-tight text-ink sm:text-[1.05rem]">
                  {{ experience.company }}
                  <span class="font-normal text-subtle"> — </span>
                  <span class="font-medium text-ink">{{ experience.role }}</span>
                </h3>
                <span class="shrink-0 rounded bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-subtle tabular-nums">
                  {{ experience.period }}
                </span>
              </div>

              <p class="max-w-[65ch] text-sm leading-[1.72] text-muted">
                {{ experience.summary }}
              </p>

              <ul
                v-if="experience.highlights && experience.highlights.length > 0"
                class="mt-4 space-y-2 text-sm leading-[1.65] text-muted"
              >
                <li
                  v-for="highlight in experience.highlights"
                  :key="highlight"
                  class="flex items-start gap-2.5"
                >
                  <span class="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true"></span>
                  <span>{{ highlight }}</span>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <!-- Education & Community Block -->
        <div
          v-reveal="120"
          class="pixel-panel mt-8 p-6 sm:p-7"
        >
          <p class="font-pixel mb-3 text-[10px] tracking-wider text-accent uppercase">
            ★ Formação &amp; Comunidade
          </p>
          <div class="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 class="font-display text-xl font-medium text-ink">
              {{ EDUCATION.institution }}
            </h3>
            <span class="shrink-0 rounded bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-subtle tabular-nums">
              {{ EDUCATION.period }}
            </span>
          </div>
          <p class="mb-2 text-sm font-semibold text-ink">
            {{ EDUCATION.degree }}
          </p>
          <p class="text-sm leading-[1.68] text-muted">
            {{ EDUCATION.activities }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
