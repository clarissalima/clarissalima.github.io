<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PixelCat, { type CatPose } from '@/components/PixelCat.vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'

const { scrollY, scrollProgress, activeSection } = useScrollProgress()
const { isDark } = useTheme()

const QUIPS = [
  'miau!',
  'descendo...',
  'stardew vibes',
  'lendo código',
  'café + livros',
  'vue + ts ♥',
]
const quipIndex = ref(0)
const bubbleText = ref('')
const isHopping = ref(false)
const isReadingPause = ref(false)

let bubbleTimer: ReturnType<typeof setTimeout> | null = null
let hopTimer: ReturnType<typeof setTimeout> | null = null
let idleTimer: ReturnType<typeof setTimeout> | null = null

// Briefly switch to cozy reading pose when user pauses on Experiência
watch([scrollY, activeSection], () => {
  isReadingPause.value = false
  if (idleTimer) clearTimeout(idleTimer)
  if (activeSection.value === 'experiencia') {
    idleTimer = setTimeout(() => {
      isReadingPause.value = true
    }, 380)
  }
})

// Auto-invert tuxedo cat whenever Manual Night Mode is on OR when scrolling into dusk/night biomes!
const useInvertedCat = computed(() => isDark.value || scrollProgress.value >= 0.56)

// Single continuous cat from 0% to 100% — NEVER disappears!
const catTopPercent = computed(() => {
  // Maps scrollProgress 0..1 smoothly from 3% (hooked at top) to 89% (resting at bottom)
  return 3 + scrollProgress.value * 86
})

const catPose = computed<CatPose>(() => {
  if (scrollProgress.value < 0.04) return 'perched'
  if (scrollProgress.value >= 0.9) return 'resting'
  if (isReadingPause.value && activeSection.value === 'experiencia') return 'reading'
  // Alternating climbing frames tied to scroll distance for real rope-climb feel
  return Math.floor(scrollY.value / 55) % 2 === 0 ? 'climbing-a' : 'climbing-b'
})

// Rope segment height grows continuously down to the cat's paws
const ropeLineStyle = computed(() => ({
  height: `${catTopPercent.value.toFixed(2)}%`,
}))

const ropeColorA = computed(() => (isDark.value ? '#D4AF6A' : '#B88B53'))
const ropeColorB = computed(() => (isDark.value ? '#9E7C45' : '#8C6239'))

// Pixel braided rope background pattern
const ropeBgStyle = computed(() => ({
  backgroundImage: `repeating-linear-gradient(180deg, ${ropeColorA.value} 0px, ${ropeColorA.value} 4px, ${ropeColorB.value} 4px, ${ropeColorB.value} 8px)`,
}))

function handleCatClick(): void {
  bubbleText.value = QUIPS[quipIndex.value % QUIPS.length]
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
  }, 2200)
}

onBeforeUnmount(() => {
  if (bubbleTimer) clearTimeout(bubbleTimer)
  if (hopTimer) clearTimeout(hopTimer)
  if (idleTimer) clearTimeout(idleTimer)
})
</script>

<template>
  <!-- Continuous pixel rope + single tuxedo cat traveling 0% → 100% without ever vanishing -->
  <aside
    aria-label="Gatinho frajola descendo pela cordinha de leitura"
    class="pointer-events-none fixed top-16 right-1.5 bottom-5 z-30 flex w-9 flex-col items-center sm:right-3 sm:w-12 xl:right-6 xl:w-14"
  >
    <!-- Wooden pulley/hook mounted under the sticky header -->
    <svg
      width="20"
      height="12"
      viewBox="0 0 10 6"
      fill="none"
      shape-rendering="crispEdges"
      aria-hidden="true"
      class="relative z-10 -mt-[2px] shrink-0"
    >
      <rect x="1" y="0" width="8" height="2" :fill="isDark ? '#8E6D49' : '#7D5430'" />
      <rect x="3" y="2" width="4" height="3" :fill="isDark ? '#B89262' : '#A67847'" />
      <rect x="4" y="3" width="2" height="3" :fill="ropeColorA" />
    </svg>

    <!-- Full vertical track -->
    <div class="relative flex-1 w-full">
      <!-- Subtle unclimbed guide rope -->
      <div
        class="absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2 border-l-2 border-dashed border-line-strong/45"
        aria-hidden="true"
      ></div>

      <!-- Braided pixel rope that extends continuously down to the cat -->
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
        <!-- Pixel speech bubble floating ABOVE the cat (zero overlap on content!) -->
        <Transition
          enter-active-class="transition duration-160 ease-out"
          enter-from-class="opacity-0 translate-y-1 scale-95"
          enter-to-class="opacity-100 translate-y-0 scale-100"
          leave-active-class="transition duration-140 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <span
            v-if="bubbleText"
            role="status"
            aria-live="polite"
            class="font-pixel pointer-events-none absolute right-0 bottom-full mb-1.5 whitespace-nowrap rounded-lg border-2 border-line-strong bg-surface px-2 py-1 text-[9px] leading-none text-ink shadow-[2px_2px_0_rgba(0,0,0,0.2)] sm:text-[10px]"
          >
            {{ bubbleText }}
          </span>
        </Transition>

        <button
          type="button"
          class="cursor-pointer rounded-full p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          :aria-label="
            scrollProgress >= 0.9
              ? 'Gatinho frajola descansando no fim da cordinha — clique para interagir'
              : 'Gatinho frajola descendo pela cordinha — clique para interagir'
          "
          title="Clique no frajola!"
          @click="handleCatClick"
        >
          <div :class="[isHopping ? 'cat-hop' : scrollProgress < 0.04 ? 'gentle-bob' : '']">
            <PixelCat
              :pose="catPose"
              :is-dark="useInvertedCat"
              :size="52"
              class="h-8 w-8 sm:h-11 sm:w-11 xl:h-[52px] xl:w-[52px]"
            />
          </div>
        </button>
      </div>
    </div>

    <!-- Tiny crisp scroll progress readout pill (legible over grass, sunset & night!) -->
    <span
      class="font-pixel mt-1.5 hidden rounded border border-line-strong/80 bg-surface/90 px-1.5 py-0.5 text-[9px] leading-none text-ink tabular-nums shadow-[1px_1px_0_rgba(0,0,0,0.2)] sm:block"
      aria-hidden="true"
    >
      {{ Math.round(scrollProgress * 100) }}%
    </span>
  </aside>
</template>
