<script setup lang="ts">
import { computed, ref } from 'vue'
import PixelIcons from '@/components/PixelIcons.vue'
import { EDUCATION, EXPERIENCES } from '@/data/portfolio'
import { useCozyAudio } from '@/composables/useCozyAudio'

const { playClick } = useCozyAudio()
const activeExpId = ref<string>(EXPERIENCES[0].id)

const activeExperience = computed(
  () => EXPERIENCES.find((e) => e.id === activeExpId.value) ?? EXPERIENCES[0],
)

function selectExperience(id: string): void {
  playClick()
  activeExpId.value = id
}
</script>

<template>
  <!-- Station 03 (RIGHT .flip): Compact Trajectory Journal; Twilight Lantern Forest shines on LEFT! -->
  <section id="experiencia" class="world-station world-station-flip scroll-mt-12">
    <div v-reveal class="station-panel-wide pixel-panel p-5 sm:p-7">
      <div class="mb-4 flex items-center justify-between gap-3">
        <div class="inline-flex items-center gap-2">
          <PixelIcons name="book" :size="18" />
          <p class="font-pixel text-[10px] tracking-wider text-subtle uppercase sm:text-[11px]">
            03 · Trajetória
          </p>
        </div>
        <span class="font-pixel text-[9px] text-accent uppercase">Floresta</span>
      </div>

      <h2
        class="font-display mb-4 text-[clamp(1.85rem,3.4vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
      >
        Experiência &amp; <em class="italic text-accent">Formação</em>
      </h2>

      <!-- Compact Role Selector Strip -->
      <div
        class="mb-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
        role="group"
        aria-label="Selecionar experiência profissional"
      >
        <button
          v-for="exp in EXPERIENCES"
          :key="exp.id"
          type="button"
          :aria-pressed="activeExpId === exp.id"
          class="cursor-pointer rounded-lg px-2.5 py-2 text-left transition-all"
          :class="
            activeExpId === exp.id
              ? 'pixel-btn-primary'
              : 'pixel-btn bg-surface-subtle text-ink hover:border-accent'
          "
          @click="selectExperience(exp.id)"
        >
          <span class="font-pixel block truncate text-[9.5px]">{{ exp.company }}</span>
          <span
            class="mt-0.5 block truncate font-mono text-[9.5px] opacity-85"
          >
            {{ exp.id === 'qstione-jr' ? 'Jr II' : exp.id === 'qstione-estagio' ? 'Estágio' : exp.id === 'rnp' ? 'QA' : 'ULL' }}
          </span>
        </button>
      </div>

      <!-- Active Role Detail Card -->
      <Transition
        mode="out-in"
        enter-active-class="transition duration-180 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-110 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <article
          :key="activeExperience.id"
          class="mb-5 rounded-xl border-2 border-line bg-paper/95 p-4 sm:p-5"
        >
          <div class="mb-2 flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
            <h3 class="text-base font-bold tracking-tight text-ink">
              {{ activeExperience.company }}
              <span class="font-normal text-subtle"> — </span>
              <span class="font-medium text-ink">{{ activeExperience.role }}</span>
            </h3>
            <span class="w-fit shrink-0 rounded bg-surface-subtle px-2 py-0.5 font-mono text-[10.5px] font-medium text-subtle tabular-nums">
              {{ activeExperience.period }}
            </span>
          </div>

          <p class="text-sm leading-[1.68] text-muted">
            {{ activeExperience.summary }}
          </p>

          <ul
            v-if="activeExperience.highlights && activeExperience.highlights.length > 0"
            class="mt-3.5 space-y-1.5 text-xs leading-[1.62] text-ink sm:text-[0.83rem]"
          >
            <li
              v-for="highlight in activeExperience.highlights"
              :key="highlight"
              class="flex items-start gap-2"
            >
              <span class="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true"></span>
              <span>{{ highlight }}</span>
            </li>
          </ul>
        </article>
      </Transition>

      <!-- Always-visible Academic & Community Footer -->
      <div class="rounded-xl border border-line bg-surface-subtle/60 p-4">
        <div class="mb-1 flex flex-wrap items-baseline justify-between gap-2">
          <p class="font-pixel text-[9.5px] tracking-wider text-accent uppercase">
            ★ Formação · {{ EDUCATION.period }}
          </p>
          <span class="text-xs font-semibold text-ink">{{ EDUCATION.institution }}</span>
        </div>
        <p class="text-xs leading-relaxed text-muted">
          <strong class="font-semibold text-ink">{{ EDUCATION.degree }}</strong> — {{ EDUCATION.activities }}
        </p>
      </div>
    </div>
  </section>
</template>
