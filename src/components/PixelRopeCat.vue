<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import PixelCat, { type CatPose } from '@/components/PixelCat.vue'
import { WORLD_STATIONS } from '@/data/portfolio'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'
import { useWorldBus } from '@/composables/useWorldBus'
import { useCozyAudio } from '@/composables/useCozyAudio'

const { scrollY, scrollProgress, activeSection } = useScrollProgress()
const { isDark } = useTheme()
const { catReactionText, catReactionNonce } = useWorldBus()
const { playMeow } = useCozyAudio()

const QUIPS = [
  'miau! ♥',
  'stardew vibes',
  'lendo código...',
  'café + livros',
  'vue + ts ♥',
  'toque no cenário!',
]
const quipIndex = ref(0)
const manualBubble = ref('')
const stationBubble = ref('')
const isHopping = ref(false)
const isReadingPause = ref(false)

let manualTimer: ReturnType<typeof setTimeout> | null = null
let stationTimer: ReturnType<typeof setTimeout> | null = null
let hopTimer: ReturnType<typeof setTimeout> | null = null
let idleTimer: ReturnType<typeof setTimeout> | null = null

function triggerHop(): void {
  isHopping.value = false
  requestAnimationFrame(() => {
    isHopping.value = true
  })
  if (hopTimer) clearTimeout(hopTimer)
  hopTimer = setTimeout(() => {
    isHopping.value = false
  }, 440)
}

function showStationSay(sectionId: string): void {
  const station = WORLD_STATIONS.find((s) => s.id === sectionId)
  if (!station) return
  stationBubble.value = station.catSay
  if (stationTimer) clearTimeout(stationTimer)
  stationTimer = setTimeout(() => {
    stationBubble.value = ''
  }, 3600)
}

// Automatically narrate each station as the visitor arrives (like Pearl in andrefox.com!)
watch(activeSection, (nextSection) => {
  showStationSay(nextSection)
})

// React immediately when user interacts with any world prop (chickens, pond, barn, campfire!)
watch(catReactionNonce, () => {
  if (catReactionText.value) {
    triggerHop()
  }
})

// Briefly switch to cozy reading pose when user pauses on Experiência
watch([scrollY, activeSection], () => {
  isReadingPause.value = false
  if (idleTimer) clearTimeout(idleTimer)
  if (activeSection.value === 'experiencia') {
    idleTimer = setTimeout(() => {
      isReadingPause.value = true
    }, 360)
  }
})

// Priority: interactive world prop reaction > manual cat click > automatic station narration
const activeBubble = computed(() => {
  if (catReactionText.value) return catReactionText.value
  if (manualBubble.value) return manualBubble.value
  return stationBubble.value
})

// Switch cleanly from Tuxedo (Day) to vibrant Orange Tabby (Night mode & dark dusk/night biomes!)
const isOrangeNightCat = computed(() => isDark.value || scrollProgress.value >= 0.54)

// Single continuous cat from 0% to 100% — NEVER disappears!
const catTopPercent = computed(() => 3 + scrollProgress.value * 86)

const catPose = computed<CatPose>(() => {
  if (scrollProgress.value < 0.04) return 'perched'
  if (scrollProgress.value >= 0.9) return 'resting'
  if (isReadingPause.value && activeSection.value === 'experiencia') return 'reading'
  return Math.floor(scrollY.value / 55) % 2 === 0 ? 'climbing-a' : 'climbing-b'
})

const ropeLineStyle = computed(() => ({
  height: `${catTopPercent.value.toFixed(2)}%`,
}))

const ropeColorA = computed(() => (isOrangeNightCat.value ? '#E6C27A' : '#B88B53'))
const ropeColorB = computed(() => (isOrangeNightCat.value ? '#A8844A' : '#8C6239'))

const ropeBgStyle = computed(() => ({
  backgroundImage: `repeating-linear-gradient(180deg, ${ropeColorA.value} 0px, ${ropeColorA.value} 4px, ${ropeColorB.value} 4px, ${ropeColorB.value} 8px)`,
}))

function handleCatClick(): void {
  playMeow()
  manualBubble.value = QUIPS[quipIndex.value % QUIPS.length]
  quipIndex.value += 1
  triggerHop()

  if (manualTimer) clearTimeout(manualTimer)
  manualTimer = setTimeout(() => {
    manualBubble.value = ''
  }, 2400)
}

onMounted(() => {
  // Show opening greeting briefly after load
  stationTimer = setTimeout(() => {
    showStationSay(activeSection.value)
  }, 700)
})

onBeforeUnmount(() => {
  if (manualTimer) clearTimeout(manualTimer)
  if (stationTimer) clearTimeout(stationTimer)
  if (hopTimer) clearTimeout(hopTimer)
  if (idleTimer) clearTimeout(idleTimer)
})
</script>

<template>
  <!-- Continuous pixel rope + single tuxedo co-pilot cat traveling 0% → 100% without ever vanishing -->
  <aside
    :aria-label="
      isOrangeNightCat
        ? 'Gatinho laranja copiloto descendo pela cordinha de leitura'
        : 'Gatinho frajola copiloto descendo pela cordinha de leitura'
    "
    class="pointer-events-none fixed top-16 right-1.5 bottom-5 z-30 flex w-9 flex-col items-center sm:right-3 sm:w-12 xl:right-6 xl:w-14"
  >
    <!-- Wooden pulley/hook mounted near top -->
    <svg
      width="20"
      height="12"
      viewBox="0 0 10 6"
      fill="none"
      shape-rendering="crispEdges"
      aria-hidden="true"
      class="relative z-10 -mt-[2px] shrink-0"
    >
      <rect x="1" y="0" width="8" height="2" :fill="isOrangeNightCat ? '#8E6D49' : '#7D5430'" />
      <rect x="3" y="2" width="4" height="3" :fill="isOrangeNightCat ? '#B89262' : '#A67847'" />
      <rect x="4" y="3" width="2" height="3" :fill="ropeColorA" />
    </svg>

    <!-- Full vertical track -->
    <div class="relative w-full flex-1">
      <!-- Subtle unclimbed guide rope -->
      <div
        class="absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2 border-l-2 border-dashed border-line-strong/45"
        aria-hidden="true"
      ></div>

      <!-- Braided pixel rope extending continuously down to the cat -->
      <div
        class="absolute top-0 left-1/2 w-[4px] -translate-x-1/2 rounded-b-sm transition-[height] duration-100 ease-out"
        :style="[ropeLineStyle, ropeBgStyle]"
        aria-hidden="true"
      ></div>

      <!-- The cat itself, riding smoothly along the rope -->
      <div
        class="pointer-events-auto absolute left-1/2 -translate-x-1/2 -translate-y-1/2 transition-[top] duration-100 ease-out"
        :style="{ top: `${catTopPercent.toFixed(2)}%` }"
      >
        <!-- Contextual speech bubble: drops BELOW cat near top of viewport so it NEVER clips header/y=0! -->
        <Transition
          mode="out-in"
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-1 scale-95"
          enter-to-class="opacity-100 translate-y-0 scale-100"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <span
            v-if="activeBubble"
            :key="activeBubble"
            role="status"
            aria-live="polite"
            class="pixel-panel-solid font-pixel pointer-events-none absolute right-0 max-w-[152px] px-2.5 py-1.5 text-right text-[8.5px] leading-snug text-ink sm:max-w-[240px] sm:text-[10px]"
            :class="catTopPercent < 20 ? 'top-full mt-2' : 'bottom-full mb-2'"
          >
            {{ activeBubble }}
          </span>
        </Transition>

        <button
          type="button"
          class="cursor-pointer rounded-full p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          :aria-label="
            scrollProgress >= 0.9
              ? isOrangeNightCat
                ? 'Gatinho laranja descansando no fim da cordinha — clique para interagir'
                : 'Gatinho frajola descansando no fim da cordinha — clique para interagir'
              : isOrangeNightCat
                ? 'Gatinho laranja descendo pela cordinha — clique para interagir'
                : 'Gatinho frajola descendo pela cordinha — clique para interagir'
          "
          :title="isOrangeNightCat ? 'Clique no gatinho laranja!' : 'Clique no frajola!'"
          @click="handleCatClick"
        >
          <div :class="[isHopping ? 'cat-hop' : scrollProgress < 0.04 ? 'gentle-bob' : '']">
            <PixelCat
              :pose="catPose"
              :is-dark="isOrangeNightCat"
              :size="52"
              class="h-8 w-8 sm:h-11 sm:w-11 xl:h-[52px] xl:w-[52px]"
            />
          </div>
        </button>
      </div>
    </div>

    <!-- Crisp scroll progress readout pill -->
    <span
      class="font-pixel mt-1.5 hidden rounded border border-line-strong/80 bg-surface/90 px-1.5 py-0.5 text-[9px] leading-none text-ink tabular-nums shadow-[1px_1px_0_rgba(0,0,0,0.2)] sm:block"
      aria-hidden="true"
    >
      {{ Math.round(scrollProgress * 100) }}%
    </span>
  </aside>
</template>
