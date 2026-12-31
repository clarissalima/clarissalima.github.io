<script setup lang="ts">
withDefaults(
  defineProps<{
    isDark?: boolean
    size?: number
  }>(),
  {
    isDark: false,
    size: 52,
  },
)
</script>

<template>
  <!-- Detailed 32x32 Stardew-grade stacked pixel books with crisp dark-plum outlines, gold bands & ribbon -->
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
    <!-- Bottom large leather tome (deep slate-blue) -->
    <rect x="2" y="23" width="28" height="8" fill="#2A1D24" />
    <rect x="3" y="24" width="26" height="6" :fill="isDark ? '#3E5E88' : '#2C4A6E'" />
    <rect x="3" y="24" width="5" height="6" :fill="isDark ? '#547AA8' : '#3C628F'" />
    <rect x="4" y="25" width="3" height="1" fill="#E8B84B" />
    <rect x="4" y="28" width="3" height="1" fill="#E8B84B" />
    <rect x="8" y="25" width="20" height="4" fill="#FAF2DF" />
    <rect x="8" y="27" width="19" height="1" fill="#DFD2B8" />
    <rect x="8" y="28" width="19" height="1" fill="#C9BA9E" />

    <!-- Middle terracotta journal -->
    <rect x="5" y="16" width="23" height="8" fill="#2A1D24" />
    <rect x="6" y="17" width="21" height="6" :fill="isDark ? '#B86252' : '#A64B3C'" />
    <rect x="6" y="17" width="4" height="6" :fill="isDark ? '#D17A68' : '#C4604D'" />
    <rect x="7" y="18" width="2" height="1" fill="#F2CA5E" />
    <rect x="7" y="21" width="2" height="1" fill="#F2CA5E" />
    <rect x="10" y="18" width="16" height="4" fill="#FAF2DF" />
    <rect x="10" y="20" width="15" height="1" fill="#DFD2B8" />
    <rect x="10" y="21" width="15" height="1" fill="#C9BA9E" />

    <!-- Top emerald meadow field-guide -->
    <rect x="8" y="9" width="18" height="8" fill="#2A1D24" />
    <rect x="9" y="10" width="16" height="6" :fill="isDark ? '#669460' : '#4E7A45'" />
    <rect x="9" y="10" width="4" height="6" :fill="isDark ? '#7EB076' : '#659958'" />
    <rect x="10" y="11" width="2" height="1" fill="#F2CA5E" />
    <rect x="13" y="11" width="11" height="4" fill="#FAF2DF" />
    <rect x="13" y="13" width="10" height="1" fill="#DFD2B8" />

    <!-- Trailing golden bookmark ribbon -->
    <rect x="18" y="13" width="3" height="6" fill="#2A1D24" />
    <rect x="19" y="13" width="2" height="5" fill="#E8B84B" />
    <rect x="19" y="13" width="1" height="4" fill="#FCE292" />
    <rect x="19" y="18" width="1" height="1" fill="#E8B84B" />
  </svg>
</template>
