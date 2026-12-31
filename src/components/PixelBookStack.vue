<script setup lang="ts">
withDefaults(
  defineProps<{
    isDark?: boolean
    size?: number
  }>(),
  {
    isDark: false,
    size: 48,
  },
)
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
    <!-- Bottom book (Slate blue) -->
    <rect x="2" y="18" width="20" height="4" :fill="isDark ? '#38577A' : '#2C4A6E'" />
    <rect x="4" y="19" width="16" height="2" fill="#F2EDE1" />
    <rect x="4" y="20" width="15" height="1" fill="#DED7C8" />
    <rect x="2" y="18" width="2" height="4" :fill="isDark ? '#547AA5' : '#1E3552'" />

    <!-- Middle book (Terracotta) -->
    <rect x="4" y="14" width="17" height="4" :fill="isDark ? '#B36A5B' : '#9B5344'" />
    <rect x="6" y="15" width="14" height="2" fill="#F2EDE1" />
    <rect x="6" y="16" width="13" height="1" fill="#DED7C8" />
    <rect x="4" y="14" width="2" height="4" :fill="isDark ? '#C98374' : '#7A3E32'" />

    <!-- Top book (Sage moss) -->
    <rect x="6" y="10" width="13" height="4" :fill="isDark ? '#66876B' : '#4D6B52'" />
    <rect x="8" y="11" width="10" height="2" fill="#F2EDE1" />
    <rect x="8" y="12" width="9" height="1" fill="#DED7C8" />
    <rect x="6" y="10" width="2" height="4" :fill="isDark ? '#82A688' : '#39523D'" />

    <!-- Tiny bookmark ribbon peeking out -->
    <rect x="13" y="12" width="2" height="3" fill="#D4A44A" />
    <rect x="13" y="15" width="1" height="1" fill="#D4A44A" />
  </svg>
</template>
