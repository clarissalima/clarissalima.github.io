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
 * Gatinho Frajola 32×32 com hue-shifting real (zero preto puro #000000):
 * - Dia: pelagem preta-ameixa (#231F26), brilho ardósia (#3B3542), peito/patas creme quente (#FAF4E6),
 *   sombra bege-lavanda (#D9CFC0), contorno local (#18141C) e olhos âmbar (#C98E24).
 * - Noite/Crepúsculo (inversão automática!): pelagem creme luminoso (#F7F1E3), sombra quente (#D9CEBC),
 *   manchas grafite-índigo (#2E2D3D), contorno suave (#C7BCA6) e olhos dourado brilhante (#FAD264).
 */
const main = computed(() => (props.isDark ? '#F7F1E3' : '#262129'))
const mainHi = computed(() => (props.isDark ? '#FFFDF7' : '#3E3745'))
const mainOut = computed(() => (props.isDark ? '#B9AE99' : '#18141C'))
const patch = computed(() => (props.isDark ? '#2E2C3B' : '#FAF4E6'))
const patchShd = computed(() => (props.isDark ? '#1E1D29' : '#DDD2C2'))
const innerEar = computed(() => (props.isDark ? '#F0A4B0' : '#E89B9B'))
const nose = computed(() => (props.isDark ? '#E88F9D' : '#DF8C8C'))
const eye = computed(() => (props.isDark ? '#FAD264' : '#C98E24'))
const eyeHi = computed(() => '#FFFDF7')
const pupil = computed(() => (props.isDark ? '#1B1A26' : '#1A1620'))
const whisker = computed(() => (props.isDark ? '#C9C0B0' : '#9E8D78'))
const bookCover = computed(() => (props.isDark ? '#7BC279' : '#4E7A45'))
const bookSpine = computed(() => (props.isDark ? '#4B8A49' : '#35572F'))
const bookPage = computed(() => '#FAF3E3')
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 32 32"
    fill="none"
    shape-rendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    class="block select-none"
    :style="{ imageRendering: 'pixelated' }"
  >
    <!-- POSE 1: PERCHED (Agarrado no gancho/nó do topo da cordinha) -->
    <g v-if="pose === 'perched'">
      <!-- Outline silhouette -->
      <path d="M8 4H12V6H20V4H24V8H25V16H23V25H21V27H17V25H15V27H11V25H9V16H7V8H8Z" :fill="mainOut" />
      <!-- Ears -->
      <rect x="9" y="5" width="3" height="3" :fill="main" />
      <rect x="20" y="5" width="3" height="3" :fill="main" />
      <rect x="10" y="6" width="2" height="2" :fill="innerEar" />
      <rect x="20" y="6" width="2" height="2" :fill="innerEar" />
      <!-- Head -->
      <rect x="8" y="7" width="16" height="9" :fill="main" />
      <rect x="9" y="7" width="8" height="2" :fill="mainHi" />
      <!-- Tuxedo blaze & muzzle -->
      <rect x="15" y="9" width="2" height="3" :fill="patch" />
      <rect x="12" y="12" width="8" height="4" :fill="patch" />
      <rect x="13" y="11" width="6" height="1" :fill="patch" />
      <rect x="12" y="15" width="8" height="1" :fill="patchShd" />
      <!-- Whiskers -->
      <rect x="5" y="12" width="3" height="1" :fill="whisker" />
      <rect x="24" y="12" width="3" height="1" :fill="whisker" />
      <rect x="6" y="14" width="2" height="1" :fill="whisker" />
      <rect x="24" y="14" width="2" height="1" :fill="whisker" />
      <!-- Eyes -->
      <g class="cat-eye">
        <rect x="11" y="10" width="3" height="3" :fill="eye" />
        <rect x="18" y="10" width="3" height="3" :fill="eye" />
        <rect x="12" y="11" width="2" height="2" :fill="pupil" />
        <rect x="19" y="11" width="2" height="2" :fill="pupil" />
        <rect x="11" y="10" width="1" height="1" :fill="eyeHi" />
        <rect x="18" y="10" width="1" height="1" :fill="eyeHi" />
      </g>
      <rect x="15" y="12" width="2" height="1" :fill="nose" />
      <!-- Body -->
      <rect x="10" y="16" width="12" height="9" :fill="main" />
      <rect x="10" y="16" width="3" height="7" :fill="mainHi" />
      <rect x="13" y="16" width="6" height="6" :fill="patch" />
      <rect x="14" y="22" width="4" height="1" :fill="patchShd" />
      <!-- Feet -->
      <rect x="11" y="25" width="3" height="2" :fill="patch" />
      <rect x="18" y="25" width="3" height="2" :fill="patch" />
      <!-- Wagging tail -->
      <g class="cat-tail">
        <rect x="23" y="20" width="3" height="2" :fill="main" />
        <rect x="25" y="18" width="2" height="3" :fill="main" />
        <rect x="26" y="15" width="2" height="3" :fill="patch" />
      </g>
      <!-- Gripping paws at top knot -->
      <rect x="8" y="1" width="4" height="3" :fill="patch" />
      <rect x="8" y="3" width="4" height="1" :fill="patchShd" />
      <rect x="20" y="1" width="4" height="3" :fill="patch" />
      <rect x="20" y="3" width="4" height="1" :fill="patchShd" />
    </g>

    <!-- POSE 2: CLIMBING FRAME A (Patas alternando na cordinha) -->
    <g v-else-if="pose === 'climbing-a'">
      <!-- Upper left paw gripping -->
      <rect x="12" y="1" width="4" height="4" :fill="main" />
      <rect x="13" y="0" width="4" height="3" :fill="patch" />
      <!-- Lower right paw gripping -->
      <rect x="16" y="4" width="4" height="3" :fill="main" />
      <rect x="15" y="4" width="3" height="3" :fill="patch" />
      <!-- Outline -->
      <path d="M8 6H11V7H20V6H23V9H24V17H22V25H19V28H15V26H13V28H9V25H9V17H7V9H8Z" :fill="mainOut" />
      <!-- Ears & head -->
      <rect x="9" y="7" width="2" height="2" :fill="main" />
      <rect x="20" y="7" width="2" height="2" :fill="main" />
      <rect x="10" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="20" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="8" y="9" width="15" height="8" :fill="main" />
      <rect x="9" y="9" width="7" height="2" :fill="mainHi" />
      <rect x="14" y="11" width="2" height="2" :fill="patch" />
      <rect x="11" y="13" width="8" height="4" :fill="patch" />
      <rect x="11" y="16" width="8" height="1" :fill="patchShd" />
      <!-- Eyes looking toward portfolio -->
      <g class="cat-eye">
        <rect x="10" y="11" width="3" height="3" :fill="eye" />
        <rect x="17" y="11" width="3" height="3" :fill="eye" />
        <rect x="10" y="12" width="2" height="2" :fill="pupil" />
        <rect x="17" y="12" width="2" height="2" :fill="pupil" />
        <rect x="10" y="11" width="1" height="1" :fill="eyeHi" />
        <rect x="17" y="11" width="1" height="1" :fill="eyeHi" />
      </g>
      <rect x="14" y="13" width="2" height="1" :fill="nose" />
      <!-- Body -->
      <rect x="10" y="17" width="11" height="8" :fill="main" />
      <rect x="13" y="17" width="5" height="5" :fill="patch" />
      <!-- Alternating feet A -->
      <rect x="10" y="25" width="3" height="3" :fill="patch" />
      <rect x="17" y="24" width="3" height="3" :fill="patch" />
      <!-- Swishing tail -->
      <g class="cat-tail">
        <rect x="22" y="21" width="3" height="2" :fill="main" />
        <rect x="25" y="19" width="2" height="3" :fill="main" />
        <rect x="26" y="17" width="2" height="2" :fill="patch" />
      </g>
    </g>

    <!-- POSE 3: CLIMBING FRAME B (Pata oposta mais alta) -->
    <g v-else-if="pose === 'climbing-b'">
      <!-- Upper right paw gripping -->
      <rect x="16" y="1" width="4" height="4" :fill="main" />
      <rect x="15" y="0" width="4" height="3" :fill="patch" />
      <!-- Lower left paw gripping -->
      <rect x="12" y="4" width="4" height="3" :fill="main" />
      <rect x="14" y="4" width="3" height="3" :fill="patch" />
      <!-- Outline -->
      <path d="M9 6H12V7H21V6H24V9H25V17H23V25H20V28H16V26H14V28H10V25H9V17H8V9H9Z" :fill="mainOut" />
      <!-- Ears & head -->
      <rect x="10" y="7" width="2" height="2" :fill="main" />
      <rect x="21" y="7" width="2" height="2" :fill="main" />
      <rect x="11" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="21" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="9" y="9" width="15" height="8" :fill="main" />
      <rect x="10" y="9" width="7" height="2" :fill="mainHi" />
      <rect x="15" y="11" width="2" height="2" :fill="patch" />
      <rect x="12" y="13" width="8" height="4" :fill="patch" />
      <rect x="12" y="16" width="8" height="1" :fill="patchShd" />
      <!-- Eyes -->
      <g class="cat-eye">
        <rect x="11" y="11" width="3" height="3" :fill="eye" />
        <rect x="18" y="11" width="3" height="3" :fill="eye" />
        <rect x="11" y="12" width="2" height="2" :fill="pupil" />
        <rect x="18" y="12" width="2" height="2" :fill="pupil" />
        <rect x="11" y="11" width="1" height="1" :fill="eyeHi" />
        <rect x="18" y="11" width="1" height="1" :fill="eyeHi" />
      </g>
      <rect x="15" y="13" width="2" height="1" :fill="nose" />
      <!-- Body -->
      <rect x="11" y="17" width="11" height="8" :fill="main" />
      <rect x="14" y="17" width="5" height="5" :fill="patch" />
      <!-- Alternating feet B -->
      <rect x="11" y="24" width="3" height="3" :fill="patch" />
      <rect x="18" y="25" width="3" height="3" :fill="patch" />
      <!-- Tail -->
      <g class="cat-tail">
        <rect x="23" y="22" width="3" height="2" :fill="main" />
        <rect x="26" y="20" width="2" height="3" :fill="main" />
        <rect x="27" y="18" width="2" height="2" :fill="patch" />
      </g>
    </g>

    <!-- POSE 4: READING (Segurando um livrinho aberto na seção Experiência) -->
    <g v-else-if="pose === 'reading'">
      <path d="M8 4H12V6H20V4H24V8H25V17H23V26H9V17H7V8H8Z" :fill="mainOut" />
      <rect x="9" y="5" width="3" height="3" :fill="main" />
      <rect x="20" y="5" width="3" height="3" :fill="main" />
      <rect x="10" y="6" width="2" height="2" :fill="innerEar" />
      <rect x="20" y="6" width="2" height="2" :fill="innerEar" />
      <rect x="8" y="7" width="16" height="9" :fill="main" />
      <rect x="9" y="7" width="8" height="2" :fill="mainHi" />
      <rect x="15" y="10" width="2" height="2" :fill="patch" />
      <rect x="12" y="12" width="8" height="4" :fill="patch" />
      <!-- Calm reading eyes looking down -->
      <rect x="11" y="11" width="3" height="2" :fill="eye" />
      <rect x="18" y="11" width="3" height="2" :fill="eye" />
      <rect x="15" y="12" width="2" height="1" :fill="nose" />
      <rect x="10" y="16" width="12" height="10" :fill="main" />
      <rect x="13" y="16" width="6" height="3" :fill="patch" />
      <!-- Detailed open pixel book -->
      <rect x="6" y="18" width="20" height="9" :fill="bookCover" />
      <rect x="8" y="19" width="7" height="7" :fill="bookPage" />
      <rect x="17" y="19" width="7" height="7" :fill="bookPage" />
      <rect x="15" y="19" width="2" height="7" :fill="bookSpine" />
      <!-- Tiny pixel text bars -->
      <rect x="9" y="21" width="5" height="1" :fill="whisker" />
      <rect x="9" y="23" width="4" height="1" :fill="whisker" />
      <rect x="18" y="21" width="5" height="1" :fill="whisker" />
      <rect x="18" y="23" width="4" height="1" :fill="whisker" />
      <!-- Little paws holding sides of book -->
      <rect x="5" y="21" width="3" height="3" :fill="patch" />
      <rect x="24" y="21" width="3" height="3" :fill="patch" />
      <!-- Tail -->
      <g class="cat-tail">
        <rect x="23" y="25" width="4" height="2" :fill="main" />
        <rect x="27" y="23" width="2" height="2" :fill="patch" />
      </g>
    </g>

    <!-- POSE 5: RESTING (Pãozinho aconchegante no fim da cordinha / 90%+) -->
    <g v-else>
      <path d="M7 9H10V11H16V9H19V13H20V17H26V26H5V17H6V13H7Z" :fill="mainOut" />
      <!-- Ears -->
      <rect x="8" y="10" width="2" height="2" :fill="main" />
      <rect x="16" y="10" width="2" height="2" :fill="main" />
      <rect x="8" y="11" width="1" height="1" :fill="innerEar" />
      <rect x="16" y="11" width="1" height="1" :fill="innerEar" />
      <!-- Head -->
      <rect x="7" y="12" width="12" height="7" :fill="main" />
      <rect x="8" y="12" width="6" height="2" :fill="mainHi" />
      <rect x="12" y="15" width="2" height="1" :fill="patch" />
      <rect x="10" y="16" width="6" height="3" :fill="patch" />
      <!-- Cozy happy squinting eyes -->
      <g class="cat-eye">
        <rect x="9" y="14" width="3" height="2" :fill="eye" />
        <rect x="14" y="14" width="3" height="2" :fill="eye" />
      </g>
      <rect x="12" y="16" width="2" height="1" :fill="nose" />
      <!-- Loaf body -->
      <rect x="6" y="18" width="19" height="8" :fill="main" />
      <rect x="18" y="17" width="6" height="3" :fill="mainHi" />
      <rect x="8" y="19" width="5" height="6" :fill="patch" />
      <rect x="7" y="25" width="4" height="2" :fill="patch" />
      <rect x="14" y="25" width="4" height="2" :fill="patch" />
      <rect x="7" y="26" width="4" height="1" :fill="patchShd" />
      <!-- Tail tucked gently up -->
      <g class="cat-tail">
        <rect x="25" y="21" width="3" height="4" :fill="main" />
        <rect x="25" y="19" width="3" height="2" :fill="patch" />
      </g>
    </g>
  </svg>
</template>
