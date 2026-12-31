<script setup lang="ts">
import { computed } from 'vue'

export type CatPose = 'hanging' | 'straining' | 'falling' | 'bookmark' | 'reading' | 'resting'

const props = withDefaults(
  defineProps<{
    pose: CatPose
    isDark?: boolean
    size?: number
  }>(),
  {
    isDark: false,
    size: 64,
  },
)

const fur = computed(() => '#181715')
const outline = computed(() => (props.isDark ? '#4A463F' : 'transparent'))
const white = computed(() => '#FAF8F3')
const pink = computed(() => '#E5A2A2')
const nose = computed(() => '#DF8F8F')
const eyeColor = computed(() => (props.isDark ? '#F5C76B' : '#B9841F'))
const eyeHighlight = computed(() => '#FFFDF7')
const sweatColor = computed(() => (props.isDark ? '#8DC2F2' : '#4E82B5'))
const bookCover = computed(() => (props.isDark ? '#7DA6D8' : '#2C4A6E'))
const bookPages = computed(() => '#F2EDE1')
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
    <!-- POSE 1: HANGING (Holding onto the top edge calmly) -->
    <g v-if="pose === 'hanging'">
      <!-- Dark-mode subtle silhouette outline -->
      <g v-if="isDark" :fill="outline">
        <rect x="6" y="2" width="3" height="2" />
        <rect x="15" y="2" width="3" height="2" />
        <rect x="5" y="3" width="14" height="10" />
        <rect x="6" y="13" width="12" height="7" />
        <rect x="8" y="20" width="8" height="2" />
      </g>

      <!-- Ears -->
      <rect x="7" y="3" width="2" height="2" :fill="fur" />
      <rect x="6" y="4" width="1" height="2" :fill="fur" />
      <rect x="15" y="3" width="2" height="2" :fill="fur" />
      <rect x="17" y="4" width="1" height="2" :fill="fur" />
      <rect x="7" y="4" width="1" height="2" :fill="pink" />
      <rect x="16" y="4" width="1" height="2" :fill="pink" />

      <!-- Head -->
      <rect x="6" y="5" width="12" height="7" :fill="fur" />
      <rect x="7" y="4" width="10" height="1" :fill="fur" />
      <!-- White tuxedo blaze & muzzle -->
      <rect x="11" y="7" width="2" height="2" :fill="white" />
      <rect x="9" y="9" width="6" height="3" :fill="white" />
      <rect x="10" y="8" width="4" height="1" :fill="white" />

      <!-- Eyes (blinking) -->
      <g class="cat-eye">
        <rect x="8" y="7" width="2" height="2" :fill="eyeColor" />
        <rect x="14" y="7" width="2" height="2" :fill="eyeColor" />
        <rect x="8" y="7" width="1" height="1" :fill="eyeHighlight" />
        <rect x="14" y="7" width="1" height="1" :fill="eyeHighlight" />
      </g>

      <!-- Nose & tiny mouth -->
      <rect x="11" y="9" width="2" height="1" :fill="nose" />
      <rect x="11" y="10" width="1" height="1" :fill="fur" />
      <rect x="12" y="10" width="1" height="1" :fill="fur" />

      <!-- White whiskers on sides -->
      <rect x="4" y="9" width="2" height="1" :fill="isDark ? '#8E8980' : '#A7A197'" />
      <rect x="18" y="9" width="2" height="1" :fill="isDark ? '#8E8980' : '#A7A197'" />

      <!-- Body hanging below -->
      <rect x="7" y="12" width="10" height="7" :fill="fur" />
      <!-- White tuxedo chest bib -->
      <rect x="10" y="12" width="4" height="4" :fill="white" />
      <rect x="11" y="16" width="2" height="1" :fill="white" />

      <!-- Little back feet dangling -->
      <rect x="8" y="19" width="2" height="2" :fill="fur" />
      <rect x="8" y="20" width="2" height="1" :fill="white" />
      <rect x="14" y="19" width="2" height="2" :fill="fur" />
      <rect x="14" y="20" width="2" height="1" :fill="white" />

      <!-- Wagging tail with white tip -->
      <g class="cat-tail">
        <rect x="17" y="15" width="2" height="1" :fill="fur" />
        <rect x="18" y="14" width="2" height="2" :fill="fur" />
        <rect x="19" y="12" width="2" height="2" :fill="fur" />
        <rect x="20" y="11" width="1" height="2" :fill="white" />
      </g>

      <!-- White paws gripping the top bar (drawn last to overlap edge) -->
      <rect x="5" y="1" width="3" height="2" :fill="white" />
      <rect x="5" y="2" width="1" height="1" :fill="isDark ? '#66625A' : '#D9D4C9'" />
      <rect x="16" y="1" width="3" height="2" :fill="white" />
      <rect x="18" y="2" width="1" height="1" :fill="isDark ? '#66625A' : '#D9D4C9'" />
    </g>

    <!-- POSE 2: STRAINING (Holding tight as user pulls page down!) -->
    <g v-else-if="pose === 'straining'">
      <g v-if="isDark" :fill="outline">
        <rect x="6" y="3" width="12" height="18" />
        <rect x="5" y="5" width="14" height="8" />
      </g>

      <!-- Stretching arms gripping the edge -->
      <rect x="6" y="1" width="2" height="5" :fill="fur" />
      <rect x="6" y="0" width="3" height="2" :fill="white" />
      <rect x="16" y="1" width="2" height="5" :fill="fur" />
      <rect x="15" y="0" width="3" height="2" :fill="white" />

      <!-- Ears slightly flattened -->
      <rect x="6" y="5" width="2" height="2" :fill="fur" />
      <rect x="16" y="5" width="2" height="2" :fill="fur" />
      <rect x="7" y="5" width="1" height="1" :fill="pink" />
      <rect x="16" y="5" width="1" height="1" :fill="pink" />

      <!-- Head -->
      <rect x="6" y="6" width="12" height="7" :fill="fur" />
      <!-- White blaze & wide surprised muzzle -->
      <rect x="11" y="7" width="2" height="2" :fill="white" />
      <rect x="9" y="10" width="6" height="3" :fill="white" />

      <!-- Wide surprised eyes (o_o) -->
      <rect x="8" y="7" width="2" height="3" :fill="eyeColor" />
      <rect x="14" y="7" width="2" height="3" :fill="eyeColor" />
      <rect x="8" y="7" width="1" height="1" :fill="eyeHighlight" />
      <rect x="14" y="7" width="1" height="1" :fill="eyeHighlight" />

      <!-- Tiny open surprised mouth -->
      <rect x="11" y="10" width="2" height="1" :fill="nose" />
      <rect x="11" y="11" width="2" height="1" :fill="fur" />

      <!-- Little pixel sweat drop -->
      <g class="cat-sweat">
        <rect x="19" y="6" width="1" height="1" :fill="sweatColor" />
        <rect x="18" y="7" width="2" height="2" :fill="sweatColor" />
      </g>

      <!-- Stretched body -->
      <rect x="8" y="13" width="8" height="8" :fill="fur" />
      <rect x="10" y="13" width="4" height="5" :fill="white" />

      <!-- Dangling kicking feet -->
      <rect x="8" y="21" width="2" height="2" :fill="fur" />
      <rect x="8" y="22" width="2" height="1" :fill="white" />
      <rect x="14" y="21" width="2" height="2" :fill="fur" />
      <rect x="14" y="22" width="2" height="1" :fill="white" />

      <!-- Straight tense tail -->
      <rect x="16" y="17" width="3" height="1" :fill="fur" />
      <rect x="19" y="16" width="2" height="2" :fill="white" />
    </g>

    <!-- POSE 3: FALLING (Just let go!) -->
    <g v-else-if="pose === 'falling'">
      <g v-if="isDark" :fill="outline">
        <rect x="5" y="4" width="14" height="14" />
      </g>

      <!-- Flailing paws up -->
      <rect x="4" y="4" width="2" height="4" :fill="fur" />
      <rect x="4" y="3" width="2" height="2" :fill="white" />
      <rect x="18" y="4" width="2" height="4" :fill="fur" />
      <rect x="18" y="3" width="2" height="2" :fill="white" />

      <!-- Ears -->
      <rect x="7" y="5" width="2" height="2" :fill="fur" />
      <rect x="15" y="5" width="2" height="2" :fill="fur" />
      <rect x="7" y="6" width="1" height="1" :fill="pink" />
      <rect x="16" y="6" width="1" height="1" :fill="pink" />

      <!-- Head & body -->
      <rect x="6" y="7" width="12" height="10" :fill="fur" />
      <rect x="10" y="10" width="4" height="6" :fill="white" />
      <rect x="9" y="11" width="6" height="2" :fill="white" />

      <!-- Wide eyes -->
      <rect x="8" y="8" width="2" height="2" :fill="eyeColor" />
      <rect x="14" y="8" width="2" height="2" :fill="eyeColor" />
      <rect x="8" y="8" width="1" height="1" :fill="eyeHighlight" />
      <rect x="14" y="8" width="1" height="1" :fill="eyeHighlight" />
      <rect x="11" y="11" width="2" height="1" :fill="nose" />

      <!-- Paws out bottom -->
      <rect x="7" y="17" width="2" height="3" :fill="fur" />
      <rect x="6" y="19" width="3" height="1" :fill="white" />
      <rect x="15" y="17" width="2" height="3" :fill="fur" />
      <rect x="15" y="19" width="3" height="1" :fill="white" />

      <!-- Tail up behind -->
      <rect x="18" y="11" width="2" height="1" :fill="fur" />
      <rect x="19" y="9" width="2" height="2" :fill="fur" />
      <rect x="20" y="7" width="1" height="2" :fill="white" />
    </g>

    <!-- POSE 4: BOOKMARK (Sitting attentively on the reading rail) -->
    <g v-else-if="pose === 'bookmark'">
      <g v-if="isDark" :fill="outline">
        <rect x="6" y="2" width="12" height="19" />
      </g>

      <!-- Ears -->
      <rect x="7" y="3" width="2" height="2" :fill="fur" />
      <rect x="15" y="3" width="2" height="2" :fill="fur" />
      <rect x="7" y="4" width="1" height="1" :fill="pink" />
      <rect x="16" y="4" width="1" height="1" :fill="pink" />

      <!-- Head -->
      <rect x="6" y="5" width="12" height="7" :fill="fur" />
      <rect x="11" y="7" width="2" height="2" :fill="white" />
      <rect x="9" y="9" width="6" height="3" :fill="white" />

      <!-- Eyes (looking slightly left toward content) -->
      <g class="cat-eye">
        <rect x="8" y="7" width="2" height="2" :fill="eyeColor" />
        <rect x="14" y="7" width="2" height="2" :fill="eyeColor" />
        <rect x="8" y="7" width="1" height="1" :fill="eyeHighlight" />
        <rect x="14" y="7" width="1" height="1" :fill="eyeHighlight" />
      </g>

      <rect x="11" y="9" width="2" height="1" :fill="nose" />

      <!-- Sitting tuxedo body -->
      <rect x="7" y="12" width="10" height="8" :fill="fur" />
      <rect x="10" y="12" width="4" height="6" :fill="white" />

      <!-- Neat white paws in front -->
      <rect x="8" y="19" width="3" height="2" :fill="white" />
      <rect x="13" y="19" width="3" height="2" :fill="white" />

      <!-- Curled tail -->
      <g class="cat-tail">
        <rect x="17" y="18" width="3" height="2" :fill="fur" />
        <rect x="19" y="16" width="2" height="2" :fill="fur" />
        <rect x="20" y="15" width="1" height="2" :fill="white" />
      </g>
    </g>

    <!-- POSE 5: READING (Holding a tiny open pixel book!) -->
    <g v-else-if="pose === 'reading'">
      <g v-if="isDark" :fill="outline">
        <rect x="6" y="2" width="12" height="18" />
      </g>

      <!-- Ears -->
      <rect x="7" y="3" width="2" height="2" :fill="fur" />
      <rect x="15" y="3" width="2" height="2" :fill="fur" />
      <rect x="7" y="4" width="1" height="1" :fill="pink" />
      <rect x="16" y="4" width="1" height="1" :fill="pink" />

      <!-- Head -->
      <rect x="6" y="5" width="12" height="7" :fill="fur" />
      <rect x="11" y="7" width="2" height="2" :fill="white" />
      <rect x="9" y="9" width="6" height="3" :fill="white" />

      <!-- Focused eyes looking down at book -->
      <rect x="8" y="8" width="2" height="1" :fill="eyeColor" />
      <rect x="14" y="8" width="2" height="1" :fill="eyeColor" />
      <rect x="11" y="9" width="2" height="1" :fill="nose" />

      <!-- Body -->
      <rect x="7" y="12" width="10" height="8" :fill="fur" />
      <rect x="10" y="12" width="4" height="3" :fill="white" />

      <!-- Open tiny book in front -->
      <rect x="5" y="14" width="14" height="6" :fill="bookCover" />
      <rect x="6" y="15" width="5" height="4" :fill="bookPages" />
      <rect x="13" y="15" width="5" height="4" :fill="bookPages" />
      <rect x="11" y="15" width="2" height="4" :fill="bookCover" />
      <!-- Tiny pixel text lines on pages -->
      <rect x="7" y="16" width="3" height="1" :fill="isDark ? '#8C857A' : '#B9B1A2'" />
      <rect x="7" y="18" width="3" height="1" :fill="isDark ? '#8C857A' : '#B9B1A2'" />
      <rect x="14" y="16" width="3" height="1" :fill="isDark ? '#8C857A' : '#B9B1A2'" />
      <rect x="14" y="18" width="2" height="1" :fill="isDark ? '#8C857A' : '#B9B1A2'" />

      <!-- White paws holding book -->
      <rect x="4" y="16" width="2" height="2" :fill="white" />
      <rect x="18" y="16" width="2" height="2" :fill="white" />

      <!-- Tail gently wagging -->
      <g class="cat-tail">
        <rect x="17" y="19" width="3" height="1" :fill="fur" />
        <rect x="20" y="18" width="2" height="1" :fill="white" />
      </g>
    </g>

    <!-- POSE 6: RESTING (Loafing calmly on top of the Contact card) -->
    <g v-else>
      <g v-if="isDark" :fill="outline">
        <rect x="3" y="11" width="18" height="10" />
        <rect x="5" y="7" width="10" height="6" />
      </g>

      <!-- Ears -->
      <rect x="6" y="7" width="2" height="2" :fill="fur" />
      <rect x="12" y="7" width="2" height="2" :fill="fur" />
      <rect x="6" y="8" width="1" height="1" :fill="pink" />
      <rect x="13" y="8" width="1" height="1" :fill="pink" />

      <!-- Head -->
      <rect x="5" y="9" width="10" height="6" :fill="fur" />
      <rect x="9" y="11" width="2" height="1" :fill="white" />
      <rect x="7" y="12" width="6" height="3" :fill="white" />

      <!-- Happy squinting/blinking eyes -->
      <g class="cat-eye">
        <rect x="7" y="11" width="2" height="1" :fill="eyeColor" />
        <rect x="11" y="11" width="2" height="1" :fill="eyeColor" />
      </g>
      <rect x="9" y="12" width="2" height="1" :fill="nose" />

      <!-- Cozy loaf body -->
      <rect x="4" y="14" width="16" height="6" :fill="fur" />
      <rect x="14" y="13" width="5" height="2" :fill="fur" />
      <!-- White chest tuck & paws -->
      <rect x="6" y="15" width="4" height="5" :fill="white" />
      <rect x="5" y="19" width="3" height="2" :fill="white" />
      <rect x="10" y="19" width="3" height="2" :fill="white" />

      <!-- Tail wrapped to the right with white tip -->
      <g class="cat-tail">
        <rect x="20" y="17" width="2" height="3" :fill="fur" />
        <rect x="20" y="16" width="2" height="1" :fill="white" />
      </g>
    </g>
  </svg>
</template>
