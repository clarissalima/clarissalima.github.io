<script setup lang="ts">
export type PixelIconName = 'sprout' | 'chest' | 'book' | 'star' | 'mailbox' | 'sun' | 'moon'

withDefaults(
  defineProps<{
    name: PixelIconName
    size?: number
  }>(),
  {
    size: 18,
  },
)
</script>

<template>
  <!-- Crisp 16x16 Stardew-grade pixel icons with dark colored outlines & warm/cool hue-shifting -->
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    fill="none"
    shape-rendering="crispEdges"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    class="inline-block shrink-0 select-none"
    :style="{ imageRendering: 'pixelated' }"
  >
    <!-- Sprout (Sobre Mim) -->
    <g v-if="name === 'sprout'">
      <path d="M3 2H7V4H9V3H13V8H9V10H13V15H3V10H7V8H2V3H3Z" fill="#261C24" />
      <rect x="7" y="6" width="2" height="6" fill="#46753E" />
      <rect x="3" y="3" width="4" height="4" fill="#6AA852" />
      <rect x="3" y="3" width="3" height="2" fill="#A2D665" />
      <rect x="9" y="4" width="4" height="3" fill="#5E9949" />
      <rect x="10" y="4" width="2" height="1" fill="#A2D665" />
      <rect x="4" y="11" width="8" height="3" fill="#8C5934" />
      <rect x="5" y="11" width="6" height="1" fill="#B87D4B" />
    </g>

    <!-- Wooden Chest (Projetos) -->
    <g v-else-if="name === 'chest'">
      <rect x="1" y="3" width="14" height="11" fill="#281B24" />
      <rect x="2" y="4" width="12" height="4" fill="#BD7D42" />
      <rect x="2" y="4" width="12" height="1" fill="#DEA05E" />
      <rect x="2" y="9" width="12" height="4" fill="#995E31" />
      <rect x="2" y="8" width="12" height="1" fill="#4F2E1E" />
      <rect x="6" y="6" width="4" height="4" fill="#281B24" />
      <rect x="7" y="7" width="2" height="2" fill="#EBB644" />
      <rect x="7" y="7" width="1" height="1" fill="#FFF0B0" />
    </g>

    <!-- Open Book (Experiência) -->
    <g v-else-if="name === 'book'">
      <rect x="0" y="2" width="16" height="12" fill="#281B24" />
      <rect x="1" y="3" width="14" height="10" fill="#A64638" />
      <rect x="2" y="4" width="5" height="8" fill="#FAF2DE" />
      <rect x="9" y="4" width="5" height="8" fill="#FAF2DE" />
      <rect x="7" y="4" width="2" height="8" fill="#6E2D26" />
      <rect x="3" y="6" width="3" height="1" fill="#A68B6B" />
      <rect x="3" y="8" width="3" height="1" fill="#A68B6B" />
      <rect x="10" y="6" width="3" height="1" fill="#A68B6B" />
      <rect x="10" y="8" width="2" height="1" fill="#A68B6B" />
      <rect x="11" y="10" width="2" height="3" fill="#EBB644" />
    </g>

    <!-- Stardrop Star (Habilidades) -->
    <g v-else-if="name === 'star'">
      <path d="M6 1H10V5H15V9H12V14H9V12H7V14H4V9H1V5H6Z" fill="#281B24" />
      <rect x="7" y="2" width="2" height="10" fill="#D99826" />
      <rect x="2" y="6" width="12" height="2" fill="#D99826" />
      <rect x="5" y="5" width="6" height="6" fill="#F2BE46" />
      <rect x="6" y="5" width="3" height="3" fill="#FFF1B5" />
      <rect x="5" y="10" width="2" height="3" fill="#D99826" />
      <rect x="9" y="10" width="2" height="3" fill="#D99826" />
    </g>

    <!-- Farm Mailbox (Contato) -->
    <g v-else-if="name === 'mailbox'">
      <path d="M2 2H13V11H10V15H6V11H1V4H2Z" fill="#281B24" />
      <rect x="7" y="10" width="2" height="4" fill="#8C5934" />
      <rect x="2" y="4" width="10" height="6" fill="#54789E" />
      <rect x="3" y="3" width="8" height="2" fill="#7CA5CC" />
      <rect x="2" y="6" width="2" height="4" fill="#3B5675" />
      <rect x="10" y="2" width="2" height="5" fill="#C9483B" />
      <rect x="11" y="2" width="3" height="2" fill="#EB6C5B" />
      <rect x="5" y="6" width="4" height="1" fill="#FAF2DE" />
    </g>

    <!-- Sun (Modo Dia) -->
    <g v-else-if="name === 'sun'">
      <rect x="7" y="1" width="2" height="2" fill="#D99422" />
      <rect x="7" y="13" width="2" height="2" fill="#D99422" />
      <rect x="1" y="7" width="2" height="2" fill="#D99422" />
      <rect x="13" y="7" width="2" height="2" fill="#D99422" />
      <rect x="3" y="3" width="1" height="1" fill="#D99422" />
      <rect x="12" y="3" width="1" height="1" fill="#D99422" />
      <rect x="3" y="12" width="1" height="1" fill="#D99422" />
      <rect x="12" y="12" width="1" height="1" fill="#D99422" />
      <rect x="4" y="4" width="8" height="8" fill="#5E381E" />
      <rect x="5" y="4" width="6" height="8" fill="#F2B83C" />
      <rect x="4" y="5" width="8" height="6" fill="#F2B83C" />
      <rect x="6" y="6" width="3" height="3" fill="#FFF2BA" />
    </g>

    <!-- Moon (Modo Noite) -->
    <g v-else>
      <path d="M5 1H12V5H9V10H13V14H5V12H3V10H2V6H3V4H5Z" fill="#231D30" />
      <rect x="6" y="2" width="5" height="2" fill="#F5C752" />
      <rect x="4" y="4" width="5" height="2" fill="#F5C752" />
      <rect x="3" y="6" width="4" height="4" fill="#F5C752" />
      <rect x="4" y="10" width="5" height="2" fill="#F5C752" />
      <rect x="6" y="12" width="6" height="2" fill="#F5C752" />
      <rect x="5" y="5" width="2" height="3" fill="#FFF3C2" />
      <rect x="12" y="4" width="1" height="1" fill="#FFF3C2" />
      <rect x="11" y="7" width="1" height="1" fill="#FFF3C2" />
    </g>
  </svg>
</template>
