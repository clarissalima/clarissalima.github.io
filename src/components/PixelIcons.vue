<script setup lang="ts">
export type PixelIconName = 'sprout' | 'chest' | 'book' | 'star' | 'mailbox' | 'sun' | 'moon'

withDefaults(
  defineProps<{
    name: PixelIconName
    size?: number
  }>(),
  {
    size: 16,
  },
)
</script>

<template>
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
      <rect x="7" y="6" width="2" height="7" fill="#4E7A45" />
      <rect x="3" y="4" width="4" height="3" fill="#6DA35C" />
      <rect x="4" y="3" width="2" height="1" fill="#8BC478" />
      <rect x="9" y="5" width="4" height="3" fill="#6DA35C" />
      <rect x="10" y="4" width="2" height="1" fill="#8BC478" />
      <rect x="4" y="12" width="8" height="2" fill="#8C6239" />
      <rect x="5" y="11" width="6" height="1" fill="#A67A4B" />
    </g>

    <!-- Wooden Chest (Projetos & Cases) -->
    <g v-else-if="name === 'chest'">
      <rect x="2" y="4" width="12" height="9" fill="#8C5B32" />
      <rect x="3" y="5" width="10" height="3" fill="#B57B45" />
      <rect x="3" y="9" width="10" height="3" fill="#9E6A3A" />
      <rect x="2" y="8" width="12" height="1" fill="#5E3A1E" />
      <rect x="7" y="7" width="2" height="3" fill="#E3B144" />
      <rect x="7" y="7" width="1" height="1" fill="#F8DE8C" />
    </g>

    <!-- Open Book (Experiência & Formação) -->
    <g v-else-if="name === 'book'">
      <rect x="1" y="3" width="14" height="10" fill="#A64B3C" />
      <rect x="2" y="4" width="5" height="8" fill="#FAF3E3" />
      <rect x="9" y="4" width="5" height="8" fill="#FAF3E3" />
      <rect x="7" y="4" width="2" height="8" fill="#7D362A" />
      <rect x="3" y="6" width="3" height="1" fill="#B39B7E" />
      <rect x="3" y="8" width="3" height="1" fill="#B39B7E" />
      <rect x="10" y="6" width="3" height="1" fill="#B39B7E" />
      <rect x="10" y="8" width="2" height="1" fill="#B39B7E" />
    </g>

    <!-- Stardrop Star (Habilidades) -->
    <g v-else-if="name === 'star'">
      <rect x="7" y="2" width="2" height="12" fill="#D69A2D" />
      <rect x="2" y="6" width="12" height="3" fill="#D69A2D" />
      <rect x="4" y="5" width="8" height="5" fill="#EBB64B" />
      <rect x="6" y="4" width="4" height="7" fill="#EBB64B" />
      <rect x="6" y="6" width="2" height="2" fill="#FFF0B8" />
      <rect x="4" y="10" width="2" height="3" fill="#D69A2D" />
      <rect x="10" y="10" width="2" height="3" fill="#D69A2D" />
    </g>

    <!-- Farm Mailbox (Contato) -->
    <g v-else-if="name === 'mailbox'">
      <rect x="7" y="10" width="2" height="5" fill="#8C6239" />
      <rect x="2" y="4" width="11" height="6" fill="#5D7D9E" />
      <rect x="3" y="3" width="9" height="1" fill="#7BA0C4" />
      <rect x="2" y="6" width="2" height="4" fill="#3F5B78" />
      <rect x="11" y="2" width="2" height="5" fill="#C74E3E" />
      <rect x="11" y="2" width="3" height="2" fill="#E36A58" />
      <rect x="5" y="6" width="4" height="1" fill="#FAF3E3" />
    </g>

    <!-- Sun (Modo Dia) -->
    <g v-else-if="name === 'sun'">
      <rect x="7" y="1" width="2" height="2" fill="#E3A52E" />
      <rect x="7" y="13" width="2" height="2" fill="#E3A52E" />
      <rect x="1" y="7" width="2" height="2" fill="#E3A52E" />
      <rect x="13" y="7" width="2" height="2" fill="#E3A52E" />
      <rect x="3" y="3" width="1" height="1" fill="#E3A52E" />
      <rect x="12" y="3" width="1" height="1" fill="#E3A52E" />
      <rect x="3" y="12" width="1" height="1" fill="#E3A52E" />
      <rect x="12" y="12" width="1" height="1" fill="#E3A52E" />
      <rect x="5" y="4" width="6" height="8" fill="#F0B941" />
      <rect x="4" y="5" width="8" height="6" fill="#F0B941" />
      <rect x="6" y="6" width="2" height="2" fill="#FFF0B8" />
    </g>

    <!-- Moon (Modo Noite) -->
    <g v-else>
      <rect x="6" y="2" width="5" height="2" fill="#F4C553" />
      <rect x="4" y="4" width="5" height="2" fill="#F4C553" />
      <rect x="3" y="6" width="4" height="4" fill="#F4C553" />
      <rect x="4" y="10" width="5" height="2" fill="#F4C553" />
      <rect x="6" y="12" width="6" height="2" fill="#F4C553" />
      <rect x="10" y="11" width="2" height="1" fill="#F4C553" />
      <rect x="12" y="4" width="1" height="1" fill="#FFF2C2" />
      <rect x="11" y="7" width="1" height="1" fill="#FFF2C2" />
    </g>
  </svg>
</template>
