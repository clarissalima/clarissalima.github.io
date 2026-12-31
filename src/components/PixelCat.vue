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
 * Gatinho 32×32 com pixel art ultra-detalhada e hue-shifting (zero preto puro):
 * - Modo Dia (`isDark: false`): Frajola clássico (pelagem preta-ameixa #231E26 + brilho ardósia + peito/focinho/patas creme #FAF4E6 + olhos âmbar).
 * - Modo Noite (`isDark: true`): Gatinho LARANJA vibrante (ginger tabby #F08A30 + destaque mel #FFC462 + listrinhas tabby #BA4F18 + focinho/peito/patinhas creme #FFF4DC + olhos verde-esmeralda luminoso #7FF090)!
 */
const main = computed(() => (props.isDark ? '#F08A30' : '#252029'))
const mainHi = computed(() => (props.isDark ? '#FFC462' : '#3F3747'))
const stripe = computed(() => (props.isDark ? '#BA4F18' : '#1A1620'))
const mainOut = computed(() => (props.isDark ? '#4F2114' : '#16111B'))
const patch = computed(() => (props.isDark ? '#FFF4DC' : '#FAF4E6'))
const patchShd = computed(() => (props.isDark ? '#E6CFA8' : '#DDD1C0'))
const innerEar = computed(() => (props.isDark ? '#F29CA4' : '#E89B9B'))
const nose = computed(() => (props.isDark ? '#E67C88' : '#DF8C8C'))
const eye = computed(() => (props.isDark ? '#88F296' : '#D49824'))
const eyeHi = computed(() => '#FFFDF7')
const pupil = computed(() => (props.isDark ? '#1A2B20' : '#18141E'))
const whisker = computed(() => (props.isDark ? '#FFE6BA' : '#9E8D78'))
const bookCover = computed(() => (props.isDark ? '#66B56A' : '#4E7A45'))
const bookSpine = computed(() => (props.isDark ? '#3E7A42' : '#35572F'))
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
      <path d="M8 4H12V6H20V4H24V8H25V16H23V25H21V27H17V25H15V27H11V25H9V16H7V8H8Z" :fill="mainOut" />
      <!-- Ears -->
      <rect x="9" y="5" width="3" height="3" :fill="main" />
      <rect x="20" y="5" width="3" height="3" :fill="main" />
      <rect x="10" y="6" width="2" height="2" :fill="innerEar" />
      <rect x="20" y="6" width="2" height="2" :fill="innerEar" />
      <!-- Head -->
      <rect x="8" y="7" width="16" height="9" :fill="main" />
      <rect x="9" y="7" width="8" height="2" :fill="mainHi" />
      <!-- Tabby forehead stripes (visible especially on the orange night cat!) -->
      <template v-if="isDark">
        <rect x="14" y="7" width="1" height="2" :fill="stripe" />
        <rect x="16" y="7" width="1" height="3" :fill="stripe" />
        <rect x="18" y="7" width="1" height="2" :fill="stripe" />
        <rect x="8" y="10" width="2" height="1" :fill="stripe" />
        <rect x="22" y="10" width="2" height="1" :fill="stripe" />
      </template>
      <!-- Cream muzzle & blaze -->
      <rect x="15" y="10" width="2" height="2" :fill="patch" />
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
      <template v-if="isDark">
        <rect x="10" y="19" width="3" height="1" :fill="stripe" />
        <rect x="19" y="19" width="3" height="1" :fill="stripe" />
        <rect x="10" y="22" width="2" height="1" :fill="stripe" />
        <rect x="20" y="22" width="2" height="1" :fill="stripe" />
      </template>
      <rect x="13" y="16" width="6" height="6" :fill="patch" />
      <rect x="14" y="22" width="4" height="1" :fill="patchShd" />
      <!-- Feet -->
      <rect x="11" y="25" width="3" height="2" :fill="patch" />
      <rect x="18" y="25" width="3" height="2" :fill="patch" />
      <!-- Wagging striped tail -->
      <g class="cat-tail">
        <rect x="23" y="20" width="3" height="2" :fill="main" />
        <rect x="24" y="20" width="1" height="2" :fill="stripe" />
        <rect x="25" y="18" width="2" height="3" :fill="main" />
        <rect x="25" y="18" width="2" height="1" :fill="stripe" />
        <rect x="26" y="15" width="2" height="3" :fill="patch" />
      </g>
      <!-- Gripping paws at top knot -->
      <rect x="8" y="1" width="4" height="3" :fill="patch" />
      <rect x="8" y="3" width="4" height="1" :fill="patchShd" />
      <rect x="20" y="1" width="4" height="3" :fill="patch" />
      <rect x="20" y="3" width="4" height="1" :fill="patchShd" />
    </g>

    <!-- POSE 2: CLIMBING FRAME A -->
    <g v-else-if="pose === 'climbing-a'">
      <rect x="12" y="1" width="4" height="4" :fill="main" />
      <rect x="13" y="0" width="4" height="3" :fill="patch" />
      <rect x="16" y="4" width="4" height="3" :fill="main" />
      <rect x="15" y="4" width="3" height="3" :fill="patch" />
      <path d="M8 6H11V7H20V6H23V9H24V17H22V25H19V28H15V26H13V28H9V25H9V17H7V9H8Z" :fill="mainOut" />
      <rect x="9" y="7" width="2" height="2" :fill="main" />
      <rect x="20" y="7" width="2" height="2" :fill="main" />
      <rect x="10" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="20" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="8" y="9" width="15" height="8" :fill="main" />
      <rect x="9" y="9" width="7" height="2" :fill="mainHi" />
      <template v-if="isDark">
        <rect x="13" y="9" width="1" height="2" :fill="stripe" />
        <rect x="15" y="9" width="1" height="2" :fill="stripe" />
        <rect x="17" y="9" width="1" height="2" :fill="stripe" />
      </template>
      <rect x="14" y="11" width="2" height="2" :fill="patch" />
      <rect x="11" y="13" width="8" height="4" :fill="patch" />
      <rect x="11" y="16" width="8" height="1" :fill="patchShd" />
      <g class="cat-eye">
        <rect x="10" y="11" width="3" height="3" :fill="eye" />
        <rect x="17" y="11" width="3" height="3" :fill="eye" />
        <rect x="10" y="12" width="2" height="2" :fill="pupil" />
        <rect x="17" y="12" width="2" height="2" :fill="pupil" />
        <rect x="10" y="11" width="1" height="1" :fill="eyeHi" />
        <rect x="17" y="11" width="1" height="1" :fill="eyeHi" />
      </g>
      <rect x="14" y="13" width="2" height="1" :fill="nose" />
      <rect x="10" y="17" width="11" height="8" :fill="main" />
      <template v-if="isDark">
        <rect x="10" y="19" width="3" height="1" :fill="stripe" />
        <rect x="18" y="19" width="3" height="1" :fill="stripe" />
        <rect x="10" y="22" width="3" height="1" :fill="stripe" />
        <rect x="18" y="22" width="3" height="1" :fill="stripe" />
      </template>
      <rect x="13" y="17" width="5" height="5" :fill="patch" />
      <rect x="10" y="25" width="3" height="3" :fill="patch" />
      <rect x="17" y="24" width="3" height="3" :fill="patch" />
      <g class="cat-tail">
        <rect x="22" y="21" width="3" height="2" :fill="main" />
        <rect x="23" y="21" width="1" height="2" :fill="stripe" />
        <rect x="25" y="19" width="2" height="3" :fill="main" />
        <rect x="26" y="17" width="2" height="2" :fill="patch" />
      </g>
    </g>

    <!-- POSE 3: CLIMBING FRAME B -->
    <g v-else-if="pose === 'climbing-b'">
      <rect x="16" y="1" width="4" height="4" :fill="main" />
      <rect x="15" y="0" width="4" height="3" :fill="patch" />
      <rect x="12" y="4" width="4" height="3" :fill="main" />
      <rect x="14" y="4" width="3" height="3" :fill="patch" />
      <path d="M9 6H12V7H21V6H24V9H25V17H23V25H20V28H16V26H14V28H10V25H9V17H8V9H9Z" :fill="mainOut" />
      <rect x="10" y="7" width="2" height="2" :fill="main" />
      <rect x="21" y="7" width="2" height="2" :fill="main" />
      <rect x="11" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="21" y="8" width="1" height="1" :fill="innerEar" />
      <rect x="9" y="9" width="15" height="8" :fill="main" />
      <rect x="10" y="9" width="7" height="2" :fill="mainHi" />
      <template v-if="isDark">
        <rect x="14" y="9" width="1" height="2" :fill="stripe" />
        <rect x="16" y="9" width="1" height="2" :fill="stripe" />
        <rect x="18" y="9" width="1" height="2" :fill="stripe" />
      </template>
      <rect x="15" y="11" width="2" height="2" :fill="patch" />
      <rect x="12" y="13" width="8" height="4" :fill="patch" />
      <rect x="12" y="16" width="8" height="1" :fill="patchShd" />
      <g class="cat-eye">
        <rect x="11" y="11" width="3" height="3" :fill="eye" />
        <rect x="18" y="11" width="3" height="3" :fill="eye" />
        <rect x="11" y="12" width="2" height="2" :fill="pupil" />
        <rect x="18" y="12" width="2" height="2" :fill="pupil" />
        <rect x="11" y="11" width="1" height="1" :fill="eyeHi" />
        <rect x="18" y="11" width="1" height="1" :fill="eyeHi" />
      </g>
      <rect x="15" y="13" width="2" height="1" :fill="nose" />
      <rect x="11" y="17" width="11" height="8" :fill="main" />
      <template v-if="isDark">
        <rect x="11" y="19" width="3" height="1" :fill="stripe" />
        <rect x="19" y="19" width="3" height="1" :fill="stripe" />
        <rect x="11" y="22" width="3" height="1" :fill="stripe" />
        <rect x="19" y="22" width="3" height="1" :fill="stripe" />
      </template>
      <rect x="14" y="17" width="5" height="5" :fill="patch" />
      <rect x="11" y="24" width="3" height="3" :fill="patch" />
      <rect x="18" y="25" width="3" height="3" :fill="patch" />
      <g class="cat-tail">
        <rect x="23" y="22" width="3" height="2" :fill="main" />
        <rect x="24" y="22" width="1" height="2" :fill="stripe" />
        <rect x="26" y="20" width="2" height="3" :fill="main" />
        <rect x="27" y="18" width="2" height="2" :fill="patch" />
      </g>
    </g>

    <!-- POSE 4: READING (Lendo livrinho na Floresta das Lanternas) -->
    <g v-else-if="pose === 'reading'">
      <path d="M8 4H12V6H20V4H24V8H25V17H23V26H9V17H7V8H8Z" :fill="mainOut" />
      <rect x="9" y="5" width="3" height="3" :fill="main" />
      <rect x="20" y="5" width="3" height="3" :fill="main" />
      <rect x="10" y="6" width="2" height="2" :fill="innerEar" />
      <rect x="20" y="6" width="2" height="2" :fill="innerEar" />
      <rect x="8" y="7" width="16" height="9" :fill="main" />
      <rect x="9" y="7" width="8" height="2" :fill="mainHi" />
      <template v-if="isDark">
        <rect x="14" y="7" width="1" height="2" :fill="stripe" />
        <rect x="16" y="7" width="1" height="2" :fill="stripe" />
        <rect x="18" y="7" width="1" height="2" :fill="stripe" />
      </template>
      <rect x="15" y="10" width="2" height="2" :fill="patch" />
      <rect x="12" y="12" width="8" height="4" :fill="patch" />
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
      <rect x="9" y="21" width="5" height="1" :fill="whisker" />
      <rect x="9" y="23" width="4" height="1" :fill="whisker" />
      <rect x="18" y="21" width="5" height="1" :fill="whisker" />
      <rect x="18" y="23" width="4" height="1" :fill="whisker" />
      <rect x="5" y="21" width="3" height="3" :fill="patch" />
      <rect x="24" y="21" width="3" height="3" :fill="patch" />
      <g class="cat-tail">
        <rect x="23" y="25" width="4" height="2" :fill="main" />
        <rect x="25" y="25" width="1" height="2" :fill="stripe" />
        <rect x="27" y="23" width="2" height="2" :fill="patch" />
      </g>
    </g>

    <!-- POSE 5: RESTING (Pãozinho laranja / frajola sob as estrelas) -->
    <g v-else>
      <path d="M7 9H10V11H16V9H19V13H20V17H26V26H5V17H6V13H7Z" :fill="mainOut" />
      <rect x="8" y="10" width="2" height="2" :fill="main" />
      <rect x="16" y="10" width="2" height="2" :fill="main" />
      <rect x="8" y="11" width="1" height="1" :fill="innerEar" />
      <rect x="16" y="11" width="1" height="1" :fill="innerEar" />
      <rect x="7" y="12" width="12" height="7" :fill="main" />
      <rect x="8" y="12" width="6" height="2" :fill="mainHi" />
      <template v-if="isDark">
        <rect x="11" y="12" width="1" height="2" :fill="stripe" />
        <rect x="13" y="12" width="1" height="2" :fill="stripe" />
        <rect x="15" y="12" width="1" height="2" :fill="stripe" />
      </template>
      <rect x="12" y="15" width="2" height="1" :fill="patch" />
      <rect x="10" y="16" width="6" height="3" :fill="patch" />
      <g class="cat-eye">
        <rect x="9" y="14" width="3" height="2" :fill="eye" />
        <rect x="14" y="14" width="3" height="2" :fill="eye" />
      </g>
      <rect x="12" y="16" width="2" height="1" :fill="nose" />
      <rect x="6" y="18" width="19" height="8" :fill="main" />
      <rect x="18" y="17" width="6" height="3" :fill="mainHi" />
      <template v-if="isDark">
        <rect x="15" y="18" width="2" height="5" :fill="stripe" />
        <rect x="19" y="19" width="2" height="5" :fill="stripe" />
        <rect x="23" y="19" width="2" height="4" :fill="stripe" />
      </template>
      <rect x="8" y="19" width="5" height="6" :fill="patch" />
      <rect x="7" y="25" width="4" height="2" :fill="patch" />
      <rect x="14" y="25" width="4" height="2" :fill="patch" />
      <rect x="7" y="26" width="4" height="1" :fill="patchShd" />
      <g class="cat-tail">
        <rect x="25" y="21" width="3" height="4" :fill="main" />
        <rect x="25" y="22" width="3" height="1" :fill="stripe" />
        <rect x="25" y="19" width="3" height="2" :fill="patch" />
      </g>
    </g>
  </svg>
</template>
