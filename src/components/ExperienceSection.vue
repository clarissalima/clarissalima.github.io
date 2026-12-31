<script setup lang="ts">
import { computed, ref } from 'vue'
import { EDUCATION, EXPERIENCES } from '@/data/portfolio'
import { useScrollProgress } from '@/composables/useScrollProgress'

const { scrollY } = useScrollProgress()
const timelineRef = ref<HTMLElement | null>(null)

const lineProgress = computed(() => {
  // Re-evaluate reactively as scrollY changes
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
  <section id="experiencia" class="scroll-mt-16 border-b border-line py-20 sm:py-24">
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
      <div class="lg:col-span-4">
        <div v-reveal class="lg:sticky lg:top-28">
          <p class="mb-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-subtle uppercase">
            02 · Trajetória
          </p>
          <h2
            class="font-display mb-4 text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.35rem] sm:leading-[1.12]"
          >
            Experiência &amp; <em class="italic">Formação</em>
          </h2>
          <p class="max-w-[34ch] text-sm leading-[1.7] text-muted">
            Desenvolvimento de sistemas web em produção aliado à pesquisa aplicada em observabilidade de alto volume e engenharia de qualidade.
          </p>
        </div>
      </div>

      <div class="lg:col-span-8">
        <div ref="timelineRef" class="relative pl-6 sm:pl-8">
          <!-- Scroll-drawn vertical editorial rule -->
          <div class="absolute top-0 bottom-0 left-0 w-px bg-line" aria-hidden="true">
            <div
              class="h-full w-full origin-top bg-ink/65 transition-transform duration-150"
              :style="{ transform: `scaleY(${lineProgress.toFixed(4)})` }"
            ></div>
          </div>

          <div class="divide-y divide-line border-t border-b border-line">
            <article
              v-for="(experience, idx) in EXPERIENCES"
              :key="experience.id"
              v-reveal="idx * 70"
              class="relative py-7 sm:py-8"
            >
              <span
                class="absolute top-9 -left-[27px] h-1.5 w-1.5 rounded-full border border-ink/60 bg-paper sm:-left-[35px]"
                aria-hidden="true"
              ></span>

              <div class="mb-2.5 flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                <h3 class="text-base font-semibold tracking-tight text-ink sm:text-[1.05rem]">
                  {{ experience.company }}
                  <span class="font-normal text-subtle"> — </span>
                  <span class="font-medium text-ink">{{ experience.role }}</span>
                </h3>
                <span class="shrink-0 font-mono text-xs text-subtle tabular-nums">
                  {{ experience.period }}
                </span>
              </div>

              <p class="max-w-[65ch] text-sm leading-[1.7] text-muted">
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
                  <span class="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-line-strong" aria-hidden="true"></span>
                  <span>{{ highlight }}</span>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <!-- Education & Community Block -->
        <div
          v-reveal="120"
          class="mt-10 rounded-2xl border border-line bg-surface-subtle/60 p-6 sm:p-7"
        >
          <p class="mb-3 font-mono text-[11px] font-medium tracking-[0.1em] text-subtle uppercase">
            Formação &amp; Comunidade
          </p>
          <div class="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 class="font-display text-xl font-normal text-ink">
              {{ EDUCATION.institution }}
            </h3>
            <span class="shrink-0 font-mono text-xs text-subtle tabular-nums">
              {{ EDUCATION.period }}
            </span>
          </div>
          <p class="mb-2 text-sm font-medium text-ink">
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
