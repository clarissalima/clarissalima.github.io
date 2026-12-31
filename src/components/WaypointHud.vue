<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronUp } from 'lucide-vue-next'
import { WORLD_STATIONS } from '@/data/portfolio'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'
import { useWorldBus } from '@/composables/useWorldBus'
import { useCozyAudio } from '@/composables/useCozyAudio'

const { scrollProgress, activeSection } = useScrollProgress()
const { isDark } = useTheme()
const { isPostcardMode } = useWorldBus()
const { playClick } = useCozyAudio()

const isMobileStopsOpen = ref(false)

const currentStation = computed(
  () => WORLD_STATIONS.find((s) => s.id === activeSection.value) ?? WORLD_STATIONS[0],
)

function goToStation(id: string): void {
  playClick()
  isMobileStopsOpen.value = false
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && isMobileStopsOpen.value) {
    isMobileStopsOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <!-- Desktop Smart Opposite-Side HUD Pill (docks in the OPEN half opposite left/right station panels — ZERO overlap!) -->
  <aside
    v-if="!isPostcardMode"
    aria-label="Mapa de paradas da jornada"
    class="pixel-panel fixed z-30 hidden items-center gap-3.5 px-3.5 py-2 transition-all duration-250 sm:flex"
    :class="[
      scrollProgress > 0.9 ? 'bottom-24' : 'bottom-4',
      currentStation.align === 'left' ? 'right-20 xl:right-24' : 'left-4',
    ]"
  >
    <div class="flex items-center gap-2 whitespace-nowrap">
      <span
        class="inline-block h-2.5 w-2.5 shrink-0 border border-ink/40"
        :style="{ backgroundColor: isDark ? '#F4C553' : currentStation.dotColor }"
        aria-hidden="true"
      ></span>
      <p class="font-pixel text-[9px] tracking-wider text-ink uppercase">
        WP {{ currentStation.wp }}
        <span class="mx-1 text-gold" aria-hidden="true">·</span>
        <span>{{ isDark ? 'Noite Estrelada' : currentStation.biomeLabel }}</span>
      </p>
    </div>

    <span class="h-3.5 w-px bg-line-strong/60" aria-hidden="true"></span>

    <!-- Clickable station waypoints -->
    <nav class="flex items-center gap-1" aria-label="Pular para parada">
      <button
        v-for="station in WORLD_STATIONS"
        :key="station.id"
        type="button"
        class="group relative flex h-4 cursor-pointer items-center justify-center rounded px-1 transition-colors"
        :aria-label="`Ir para parada ${station.wp}: ${station.shortLabel}`"
        :aria-current="activeSection === station.id ? 'step' : undefined"
        :title="`${station.wp} · ${station.shortLabel}`"
        @click="goToStation(station.id)"
      >
        <span
          class="block h-2 transition-all duration-200"
          :class="
            activeSection === station.id
              ? 'w-5 border border-ink/40 bg-gold'
              : 'w-2 bg-line-strong/75 group-hover:bg-accent'
          "
        ></span>
      </button>
    </nav>
  </aside>

  <!-- Mobile Compact Stops Pill + Popover Sheet -->
  <div
    v-if="!isPostcardMode"
    data-ui-block
    class="fixed left-3 z-30 transition-[bottom] duration-200 sm:hidden"
    :class="scrollProgress > 0.9 ? 'bottom-20' : 'bottom-3'"
  >
    <Transition
      enter-active-class="transition duration-160 ease-out"
      enter-from-class="opacity-0 translate-y-2 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-130 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-2"
    >
      <nav
        v-if="isMobileStopsOpen"
        aria-label="Paradas da jornada"
        class="pixel-panel-solid mb-2 w-52 p-2"
      >
        <ol class="space-y-1">
          <li v-for="station in WORLD_STATIONS" :key="station.id">
            <button
              type="button"
              class="flex w-full cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-semibold transition-colors"
              :class="
                activeSection === station.id
                  ? 'bg-accent text-[#FFFBF0]'
                  : 'text-ink hover:bg-surface-subtle'
              "
              @click="goToStation(station.id)"
            >
              <span>{{ station.shortLabel }}</span>
              <span class="font-pixel text-[9px] opacity-80">{{ station.wp }}</span>
            </button>
          </li>
        </ol>
      </nav>
    </Transition>

    <button
      type="button"
      class="pixel-btn inline-flex cursor-pointer items-center gap-2 rounded-lg bg-surface px-3 py-2 font-pixel text-[9px] text-ink"
      :aria-expanded="isMobileStopsOpen"
      aria-label="Abrir lista de paradas"
      @click="
        () => {
          playClick()
          isMobileStopsOpen = !isMobileStopsOpen
        }
      "
    >
      <span
        class="inline-block h-2 w-2 border border-ink/40"
        :style="{ backgroundColor: isDark ? '#F4C553' : currentStation.dotColor }"
        aria-hidden="true"
      ></span>
      <span>{{ currentStation.wp }} · {{ currentStation.shortLabel }}</span>
      <ChevronUp
        class="h-3 w-3 transition-transform"
        :class="isMobileStopsOpen ? 'rotate-180' : ''"
        aria-hidden="true"
      />
    </button>
  </div>
</template>
