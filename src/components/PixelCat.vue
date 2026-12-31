<script setup lang="ts">
import { computed } from 'vue'

export type CatPose = 'perched' | 'climbing-a' | 'climbing-b' | 'reading' | 'resting'

const props = withDefaults(
  defineProps<{
    pose: CatPose
    isDark?: boolean
    size?: number
  }>(),
  {
    isDark: false,
    size: 56,
  },
)

/**
 * Inversão intencional das cores do gatinho frajola no Modo Noite:
 * - Dia: pelagem principal preta (#1E1A18) + manchas/peito/patinhas creme (#FAF6EC)
 * - Noite: pelagem principal branco-creme luminoso (#F5EFE2) + manchas grafite (#26242E)
 *   e olhos dourados brilhantes (#F8CE5E) para destaque máximo sobre o fundo estrelado.
 */
const mainFur = computed(() => (props.isDark ? '#F5EFE2' : '#1E1A18'))
const patchFur = computed(() => (props.isDark ? '#26242E' : '#FAF6EC'))
const innerEar = computed(() => (props.isDark ? '#F0A8B0' : '#E89D9D'))
const noseColor = computed(() => (props.isDark ? '#E896A2' : '#DF8F8F'))
const eyeColor = computed(() => (props.isDark ? '#F8CE5E' : '#C48B22'))
const eyePupil = computed(() => (props.isDark ? '#1A1822' : '#1E1A18'))
const eyeHighlight = computed(() => '#FFFDF7')
const bookCover = computed(() => (props.isDark ? '#7BC279' : '#4E7A45'))
const bookSpine = computed(() => (props.isDark ? '#4F8F4D' : '#35572F'))
const bookPages = computed(() => '#FAF4E6')
const whisker = computed(() => (props.isDark ? '#C9C2B2' : '#9E8D78'))
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    shape-rendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    class="block select-none"
    :style="{ imageRendering: 'pixelated' }"
  >
    <!-- POSE 1: PERCHED (Agarrado no topo da cordinha / gancho de madeira) -->
    <g v-if="pose === 'perched'">
      <!-- Ears -->
      <rect x="6" y="3" width="3" height="3" :fill="mainFur" />
      <rect x="15" y="3" width="3" height="3" :fill="mainFur" />
      <rect x="7" y="4" width="1" height="2" :fill="innerEar" />
      <rect x="16" y="4" width="1" height="2" :fill="innerEar" />

      <!-- Head -->
      <rect x="6" y="5" width="12" height="7" :fill="mainFur" />
      <!-- Tuxedo blaze & muzzle (inverted automatically in dark mode!) -->
      <rect x="11" y="7" width="2" height="2" :fill="patchFur" />
      <rect x="9" y="9" width="6" height="3" :fill="patchFur" />
      <rect x="10" y="8" width="4" height="1" :fill="patchFur" />

      <!-- Whiskers -->
      <rect x="4" y="9" width="2" height="1" :fill="whisker" />
      <rect x="18" y="9" width="2" height="1" :fill="whisker" />

      <!-- Blinking eyes -->
      <g class="cat-eye">
        <rect x="8" y="7" width="2" height="2" :fill="eyeColor" />
        <rect x="14" y="7" width="2" height="2" :fill="eyeColor" />
        <rect x="9" y="8" width="1" height="1" :fill="eyePupil" />
        <rect x="14" y="8" width="1" height="1" :fill="eyePupil" />
        <rect x="8" y="7" width="1" height="1" :fill="eyeHighlight" />
        <rect x="14" y="7" width="1" height="1" :fill="eyeHighlight" />
      </g>

      <rect x="11" y="9" width="2" height="1" :fill="noseColor" />

      <!-- Body -->
      <rect x="7" y="12" width="10" height="7" :fill="mainFur" />
      <rect x="10" y="12" width="4" height="4" :fill="patchFur" />
      <rect x="11" y="16" width="2" height="1" :fill="patchFur" />

      <!-- Back feet -->
      <rect x="8" y="19" width="2" height="2" :fill="mainFur" />
      <rect x="8" y="20" width="2" height="1" :fill="patchFur" />
      <rect x="14" y="19" width="2" height="2" :fill="mainFur" />
      <rect x="14" y="20" width="2" height="1" :fill="patchFur" />

      <!-- Wagging tail -->
      <g class="cat-tail">
        <rect x="17" y="15" width="2" height="1" :fill="mainFur" />
        <rect x="18" y="14" width="2" height="2" :fill="mainFur" />
        <rect x="19" y="12" width="2" height="2" :fill="mainFur" />
        <rect x="20" y="11" width="1" height="2" :fill="patchFur" />
      </g>

      <!-- Paws hugging the knot at the top -->
      <rect x="6" y="1" width="3" height="2" :fill="patchFur" />
      <rect x="15" y="1" width="3" height="2" :fill="patchFur" />
      <rect x="9" y="1" width="1" height="2" :fill="mainFur" />
      <rect x="14" y="1" width="1" height="2" :fill="mainFur" />
    </g>

    <!-- POSE 2: CLIMBING FRAME A (Descendo a cordinha - braço esquerdo mais alto) -->
    <g v-else-if="pose === 'climbing-a'">
      <!-- Upper left arm gripping rope -->
      <rect x="9" y="1" width="3" height="3" :fill="mainFur" />
      <rect x="10" y="0" width="3" height="2" :fill="patchFur" />
      <!-- Lower right arm gripping rope -->
      <rect x="12" y="4" width="3" height="2" :fill="mainFur" />
      <rect x="11" y="4" width="2" height="2" :fill="patchFur" />

      <!-- Ears -->
      <rect x="6" y="5" width="2" height="2" :fill="mainFur" />
      <rect x="15" y="5" width="2" height="2" :fill="mainFur" />
      <rect x="7" y="5" width="1" height="1" :fill="innerEar" />
      <rect x="15" y="5" width="1" height="1" :fill="innerEar" />

      <!-- Head -->
      <rect x="6" y="6" width="12" height="7" :fill="mainFur" />
      <rect x="11" y="8" width="2" height="1" :fill="patchFur" />
      <rect x="9" y="9" width="6" height="3" :fill="patchFur" />

      <!-- Eyes (looking curiously to the left/content) -->
      <g class="cat-eye">
        <rect x="8" y="8" width="2" height="2" :fill="eyeColor" />
        <rect x="13" y="8" width="2" height="2" :fill="eyeColor" />
        <rect x="8" y="8" width="1" height="1" :fill="eyeHighlight" />
        <rect x="13" y="8" width="1" height="1" :fill="eyeHighlight" />
      </g>
      <rect x="10" y="10" width="2" height="1" :fill="noseColor" />

      <!-- Body -->
      <rect x="7" y="13" width="9" height="6" :fill="mainFur" />
      <rect x="10" y="13" width="4" height="4" :fill="patchFur" />

      <!-- Legs gripping rope (alternating step A) -->
      <rect x="8" y="19" width="2" height="2" :fill="mainFur" />
      <rect x="8" y="20" width="3" height="2" :fill="patchFur" />
      <rect x="13" y="18" width="3" height="2" :fill="mainFur" />
      <rect x="12" y="19" width="3" height="2" :fill="patchFur" />

      <!-- Tail swishing out -->
      <g class="cat-tail">
        <rect x="16" y="16" width="2" height="1" :fill="mainFur" />
        <rect x="18" y="15" width="2" height="2" :fill="mainFur" />
        <rect x="19" y="13" width="2" height="2" :fill="patchFur" />
      </g>
    </g>

    <!-- POSE 3: CLIMBING FRAME B (Descendo a cordinha - braço direito mais alto) -->
    <g v-else-if="pose === 'climbing-b'">
      <!-- Upper right arm gripping rope -->
      <rect x="12" y="1" width="3" height="3" :fill="mainFur" />
      <rect x="11" y="0" width="3" height="2" :fill="patchFur" />
      <!-- Lower left arm gripping rope -->
      <rect x="9" y="4" width="3" height="2" :fill="mainFur" />
      <rect x="10" y="4" width="2" height="2" :fill="patchFur" />

      <!-- Ears -->
      <rect x="7" y="5" width="2" height="2" :fill="mainFur" />
      <rect x="16" y="5" width="2" height="2" :fill="mainFur" />
      <rect x="8" y="5" width="1" height="1" :fill="innerEar" />
      <rect x="16" y="5" width="1" height="1" :fill="innerEar" />

      <!-- Head (tiny 1px bounce for tactile climb) -->
      <rect x="6" y="6" width="12" height="7" :fill="mainFur" />
      <rect x="11" y="8" width="2" height="1" :fill="patchFur" />
      <rect x="9" y="9" width="6" height="3" :fill="patchFur" />

      <!-- Eyes -->
      <g class="cat-eye">
        <rect x="8" y="8" width="2" height="2" :fill="eyeColor" />
        <rect x="13" y="8" width="2" height="2" :fill="eyeColor" />
        <rect x="8" y="8" width="1" height="1" :fill="eyeHighlight" />
        <rect x="13" y="8" width="1" height="1" :fill="eyeHighlight" />
      </g>
      <rect x="11" y="10" width="2" height="1" :fill="noseColor" />

      <!-- Body -->
      <rect x="8" y="13" width="9" height="6" :fill="mainFur" />
      <rect x="10" y="13" width="4" height="4" :fill="patchFur" />

      <!-- Legs gripping rope (alternating step B) -->
      <rect x="8" y="18" width="3" height="2" :fill="mainFur" />
      <rect x="9" y="19" width="3" height="2" :fill="patchFur" />
      <rect x="14" y="19" width="2" height="2" :fill="mainFur" />
      <rect x="13" y="20" width="3" height="2" :fill="patchFur" />

      <!-- Tail swishing slightly lower -->
      <g class="cat-tail">
        <rect x="17" y="17" width="2" height="1" :fill="mainFur" />
        <rect x="19" y="16" width="2" height="2" :fill="mainFur" />
        <rect x="20" y="15" width="1" height="2" :fill="patchFur" />
      </g>
    </g>

    <!-- POSE 4: READING (Segurando um livrinho aberto na seção Experiência) -->
    <g v-else-if="pose === 'reading'">
      <!-- Ears -->
      <rect x="7" y="3" width="2" height="2" :fill="mainFur" />
      <rect x="15" y="3" width="2" height="2" :fill="mainFur" />
      <rect x="7" y="4" width="1" height="1" :fill="innerEar" />
      <rect x="16" y="4" width="1" height="1" :fill="innerEar" />

      <!-- Head -->
      <rect x="6" y="5" width="12" height="7" :fill="mainFur" />
      <rect x="11" y="7" width="2" height="2" :fill="patchFur" />
      <rect x="9" y="9" width="6" height="3" :fill="patchFur" />

      <!-- Focused reading eyes -->
      <rect x="8" y="8" width="2" height="1" :fill="eyeColor" />
      <rect x="14" y="8" width="2" height="1" :fill="eyeColor" />
      <rect x="11" y="9" width="2" height="1" :fill="noseColor" />

      <!-- Body -->
      <rect x="7" y="12" width="10" height="8" :fill="mainFur" />
      <rect x="10" y="12" width="4" height="3" :fill="patchFur" />

      <!-- Tiny open Stardew green book -->
      <rect x="5" y="14" width="14" height="6" :fill="bookCover" />
      <rect x="6" y="15" width="5" height="4" :fill="bookPages" />
      <rect x="13" y="15" width="5" height="4" :fill="bookPages" />
      <rect x="11" y="15" width="2" height="4" :fill="bookSpine" />
      <rect x="7" y="16" width="3" height="1" :fill="whisker" />
      <rect x="7" y="18" width="3" height="1" :fill="whisker" />
      <rect x="14" y="16" width="3" height="1" :fill="whisker" />
      <rect x="14" y="18" width="2" height="1" :fill="whisker" />

      <!-- Paws holding book -->
      <rect x="4" y="16" width="2" height="2" :fill="patchFur" />
      <rect x="18" y="16" width="2" height="2" :fill="patchFur" />

      <!-- Tail -->
      <g class="cat-tail">
        <rect x="17" y="19" width="3" height="1" :fill="mainFur" />
        <rect x="20" y="18" width="2" height="1" :fill="patchFur" />
      </g>
    </g>

    <!-- POSE 5: RESTING (Relaxado no fim da cordinha / 90%+) -->
    <g v-else>
      <!-- Ears -->
      <rect x="6" y="7" width="2" height="2" :fill="mainFur" />
      <rect x="12" y="7" width="2" height="2" :fill="mainFur" />
      <rect x="6" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="13" y="8" width="1" height="1" :fill="innerEar" />

      <!-- Head -->
      <rect x="5" y="9" width="10" height="6" :fill="mainFur" />
      <rect x="9" y="11" width="2" height="1" :fill="patchFur" />
      <rect x="7" y="12" width="6" height="3" :fill="patchFur" />

      <!-- Happy blinking eyes -->
      <g class="cat-eye">
        <rect x="7" y="11" width="2" height="1" :fill="eyeColor" />
        <rect x="11" y="11" width="2" height="1" :fill="eyeColor" />
      </g>
      <rect x="9" y="12" width="2" height="1" :fill="noseColor" />

      <!-- Cozy loaf body -->
      <rect x="4" y="14" width="16" height="6" :fill="mainFur" />
      <rect x="14" y="13" width="5" height="2" :fill="mainFur" />
      <rect x="6" y="15" width="4" height="5" :fill="patchFur" />
      <rect x="5" y="19" width="3" height="2" :fill="patchFur" />
      <rect x="10" y="19" width="3" height="2" :fill="patchFur" />

      <!-- Tail curled up -->
      <g class="cat-tail">
        <rect x="20" y="17" width="2" height="3" :fill="mainFur" />
        <rect x="20" y="16" width="2" height="1" :fill="patchFur" />
      </g>
    </g>
  </svg>
</template>
