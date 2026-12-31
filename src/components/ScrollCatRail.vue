<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import PixelCat, { type CatPose } from '@/components/PixelCat.vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'

const { scrollProgress, activeSection } = useScrollProgress()
const { isDark } = useTheme()

const QUIPS = ['miau!', 'lendo código...', 'café + livros', 'vue + ts ♥', 'scroll suave~']
const quipIndex = ref(0)
const bubbleText = ref('')
const isHopping = ref(false)
let bubbleTimer: ReturnType<typeof setTimeout> | null = null
let hopTimer: ReturnType<typeof setTimeout> | null = null

// Visible on the bookmark rail between 18% and 87% scroll progress
const isCatOnRail = computed(() => scrollProgress.value >= 0.16 && scrollProgress.value <= 0.87)

const catPose = computed<CatPose>(() => {
  if (scrollProgress.value < 0.22) return 'falling'
  if (activeSection.value === 'experiencia') return 'reading'
  return 'bookmark'
})

// Normalized 0..1 position inside the visible rail range
const railOffsetPercent = computed(() => {
  const clamped = Math.min(0.87, Math.max(0.16, scrollProgress.value))
  return ((clamped - 0.16) / (0.87 - 0.16)) * 100
})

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
})
</script>

<template>
  <!-- Only shown on xl+ viewports where there is open margin outside max-w-5xl -->
  <aside
    aria-label="Indicador de leitura com gatinho pixelado"
    class="pointer-events-none fixed top-1/2 right-5 z-30 hidden h-[46vh] w-14 -translate-y-1/2 flex-col items-center xl:flex 2xl:right-8"
  >
    <!-- Vertical bookmark track -->
    <div class="relative h-full w-px bg-line">
      <div
        class="w-full origin-top bg-ink/60 transition-transform duration-150"
        :style="{
          height: '100%',
          transform: `scaleY(${scrollProgress.toFixed(4)})`,
        }"
      ></div>

      <!-- Cat companion traveling along the bookmark rail -->
      <Transition
        enter-active-class="transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        enter-from-class="opacity-0 -translate-y-8 scale-90"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 translate-y-5 scale-90"
      >
        <div
          v-if="isCatOnRail"
          class="pointer-events-auto absolute left-1/2 -translate-x-1/2 -translate-y-1/2 transition-[top] duration-200 ease-out"
          :style="{ top: `${railOffsetPercent.toFixed(2)}%` }"
        >
          <!-- Speech bubble easter egg (floats above cat so it never overlaps cards at 1280px) -->
          <Transition
            enter-active-class="transition duration-180 ease-out"
            enter-from-class="opacity-0 translate-y-1 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <span
              v-if="bubbleText"
              role="status"
              aria-live="polite"
              class="pointer-events-none absolute right-0 bottom-full mb-1.5 whitespace-nowrap rounded-lg border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-ink shadow-md"
            >
              {{ bubbleText }}
            </span>
          </Transition>

          <button
            type="button"
            class="group cursor-pointer rounded-full p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Fazer carinho no gatinho frajola"
            title="Clique no frajola!"
            @click="handleCatClick"
          >
            <div :class="[isHopping ? 'cat-hop' : 'cat-float']">
              <PixelCat :pose="catPose" :is-dark="isDark" :size="46" />
            </div>
          </button>
        </div>
      </Transition>
    </div>

    <span class="mt-3 font-mono text-[10px] text-subtle tabular-nums">
      {{ Math.round(scrollProgress * 100) }}%
    </span>
  </aside>
</template>
