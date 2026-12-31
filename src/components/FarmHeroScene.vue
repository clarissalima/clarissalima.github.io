<script setup lang="ts">
withDefaults(
  defineProps<{
    isDark?: boolean
  }>(),
  {
    isDark: false,
  },
)
</script>

<template>
  <div
    class="relative w-full overflow-hidden rounded-b-[10px] border-t-2 border-line-strong/80"
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 320 92"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      shape-rendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      class="block h-[168px] w-full sm:h-[210px] lg:h-[235px]"
      :style="{ imageRendering: 'pixelated' }"
    >
      <!-- === LAYERED 16-BIT PIXEL SKY === -->
      <template v-if="!isDark">
        <rect x="0" y="0" width="320" height="18" fill="#89B9D9" />
        <rect x="0" y="18" width="320" height="18" fill="#A4CBE4" />
        <rect x="0" y="36" width="320" height="18" fill="#C2DCEE" />
        <rect x="0" y="54" width="320" height="18" fill="#DCE9EE" />

        <!-- Pixel Sun (shifted down & slightly inward so it never clips on desktop or mobile!) -->
        <rect x="86" y="20" width="14" height="14" fill="#F2CA52" />
        <rect x="84" y="22" width="18" height="10" fill="#F2CA52" />
        <rect x="88" y="22" width="10" height="10" fill="#FBE184" />
        <rect x="90" y="24" width="5" height="5" fill="#FFF3C4" />

        <!-- Drifting Pixel Clouds -->
        <g class="cloud-drift-slow">
          <rect x="122" y="24" width="26" height="6" fill="#FAF6EC" />
          <rect x="126" y="20" width="16" height="4" fill="#FAF6EC" />
          <rect x="132" y="18" width="8" height="2" fill="#FAF6EC" />
          <rect x="122" y="29" width="26" height="1" fill="#E3E6E8" />
        </g>

        <g class="cloud-drift-fast">
          <rect x="224" y="25" width="32" height="6" fill="#FAF6EC" />
          <rect x="230" y="20" width="18" height="5" fill="#FAF6EC" />
          <rect x="236" y="18" width="10" height="2" fill="#FAF6EC" />
          <rect x="224" y="30" width="32" height="1" fill="#E3E6E8" />
        </g>
      </template>

      <template v-else>
        <rect x="0" y="0" width="320" height="18" fill="#131628" />
        <rect x="0" y="18" width="320" height="18" fill="#191E35" />
        <rect x="0" y="36" width="320" height="18" fill="#212844" />
        <rect x="0" y="54" width="320" height="18" fill="#283152" />

        <!-- Pixel Crescent Moon (shifted down & slightly inward so it never clips on desktop or mobile!) -->
        <rect x="90" y="19" width="12" height="16" fill="#F4C553" />
        <rect x="88" y="21" width="16" height="12" fill="#F4C553" />
        <rect x="94" y="21" width="10" height="10" fill="#191E35" />
        <rect x="96" y="19" width="8" height="4" fill="#191E35" />
        <rect x="90" y="23" width="3" height="3" fill="#FFF0B8" />

        <!-- Twinkling Pixel Stars -->
        <g class="star-twinkle-a" fill="#FFF3C4">
          <rect x="128" y="22" width="2" height="2" />
          <rect x="164" y="26" width="2" height="2" />
          <rect x="210" y="19" width="2" height="2" />
          <rect x="256" y="23" width="2" height="2" />
          <rect x="142" y="33" width="1" height="1" />
        </g>
        <g class="star-twinkle-b" fill="#D4E2FF">
          <rect x="116" y="31" width="2" height="2" />
          <rect x="188" y="21" width="1" height="1" />
          <rect x="238" y="28" width="2" height="2" />
          <rect x="284" y="20" width="2" height="2" />
          <rect x="64" y="28" width="1" height="1" />
        </g>
      </template>

      <!-- === DISTANT ROLLING HILLS === -->
      <path
        d="M0 64 H32 V60 H64 V56 H92 V60 H120 V64 H168 V58 H200 V54 H238 V58 H274 V62 H320 V92 H0 Z"
        :fill="isDark ? '#1F2C33' : '#7CA378'"
      />
      <path
        d="M0 68 H44 V64 H96 V66 H148 V62 H196 V64 H246 V62 H292 V66 H320 V92 H0 Z"
        :fill="isDark ? '#1B302C' : '#5E8A56'"
      />

      <!-- === PINE & OAK TREES (BACKGROUND) === -->
      <!-- Left oak tree -->
      <rect x="24" y="60" width="4" height="14" :fill="isDark ? '#3D2E25' : '#7A5230'" />
      <rect x="14" y="48" width="24" height="12" :fill="isDark ? '#1F4232' : '#4E7A45'" />
      <rect x="18" y="42" width="16" height="8" :fill="isDark ? '#27543E' : '#5E8E52'" />
      <rect x="20" y="44" width="6" height="4" :fill="isDark ? '#336B4F' : '#76AA66'" />
      <rect v-if="!isDark" x="30" y="52" width="2" height="2" fill="#D9534F" />
      <rect v-if="!isDark" x="19" y="54" width="2" height="2" fill="#D9534F" />

      <!-- Far right pine tree -->
      <rect x="284" y="62" width="4" height="12" :fill="isDark ? '#3D2E25' : '#7A5230'" />
      <rect x="276" y="56" width="20" height="6" :fill="isDark ? '#1B3A2C' : '#3E6838'" />
      <rect x="278" y="50" width="16" height="6" :fill="isDark ? '#214736' : '#4E7A45'" />
      <rect x="281" y="44" width="10" height="6" :fill="isDark ? '#295742' : '#5E8E52'" />
      <rect x="284" y="39" width="4" height="5" :fill="isDark ? '#336B4F' : '#76AA66'" />

      <!-- Mid pine tree left of house -->
      <rect x="146" y="62" width="4" height="12" :fill="isDark ? '#3D2E25' : '#7A5230'" />
      <rect x="139" y="56" width="18" height="6" :fill="isDark ? '#1B3A2C' : '#3E6838'" />
      <rect x="142" y="50" width="12" height="6" :fill="isDark ? '#214736' : '#4E7A45'" />
      <rect x="145" y="45" width="6" height="5" :fill="isDark ? '#295742' : '#5E8E52'" />

      <!-- === COZY STARDEW FARMHOUSE === -->
      <!-- Chimney & rising smoke puffs -->
      <rect x="218" y="38" width="6" height="12" :fill="isDark ? '#4F3E3B' : '#8C5E4D'" />
      <rect x="217" y="37" width="8" height="2" :fill="isDark ? '#66514D' : '#A6725E'" />
      <rect class="smoke-puff-1" x="220" y="33" width="4" height="3" :fill="isDark ? '#9EA6BA' : '#F4EFE4'" />
      <rect class="smoke-puff-2" x="221" y="31" width="3" height="3" :fill="isDark ? '#838CA3' : '#FAF6EC'" />

      <!-- Farmhouse walls -->
      <rect x="180" y="52" width="52" height="24" :fill="isDark ? '#54463D' : '#E8D5B5'" />
      <rect x="180" y="52" width="52" height="2" :fill="isDark ? '#3E332C' : '#C9B18A'" />
      <!-- Subtle plank stripes -->
      <rect x="180" y="60" width="52" height="1" :fill="isDark ? '#473B33' : '#D9C39E'" />
      <rect x="180" y="68" width="52" height="1" :fill="isDark ? '#473B33' : '#D9C39E'" />

      <!-- Terracotta pitched roof -->
      <rect x="174" y="49" width="64" height="4" :fill="isDark ? '#6E3730' : '#A64B3C'" />
      <rect x="178" y="45" width="56" height="4" :fill="isDark ? '#804138' : '#BC5948'" />
      <rect x="184" y="41" width="44" height="4" :fill="isDark ? '#8F4A40' : '#C96655'" />
      <rect x="192" y="38" width="28" height="3" :fill="isDark ? '#804138' : '#BC5948'" />
      <!-- Roof trim -->
      <rect x="174" y="52" width="64" height="2" :fill="isDark ? '#4A2420' : '#7D362A'" />

      <!-- Wooden front door -->
      <rect x="202" y="62" width="10" height="14" :fill="isDark ? '#422B1E' : '#7A4F2B'" />
      <rect x="204" y="64" width="6" height="12" :fill="isDark ? '#5C3D2B' : '#966338'" />
      <rect x="208" y="69" width="2" height="2" fill="#E3B144" />

      <!-- Cozy windows (GLOWING warm yellow at night!) -->
      <rect x="186" y="58" width="10" height="8" :fill="isDark ? '#3E332C' : '#7A4F2B'" />
      <rect x="187" y="59" width="8" height="6" :fill="isDark ? '#F7CB59' : '#A9D3E6'" />
      <rect x="190" y="59" width="2" height="6" :fill="isDark ? '#D69A2D' : '#7A4F2B'" />
      <rect x="187" y="61" width="8" height="2" :fill="isDark ? '#D69A2D' : '#7A4F2B'" />

      <rect x="218" y="58" width="10" height="8" :fill="isDark ? '#3E332C' : '#7A4F2B'" />
      <rect x="219" y="59" width="8" height="6" :fill="isDark ? '#F7CB59' : '#A9D3E6'" />
      <rect x="222" y="59" width="2" height="6" :fill="isDark ? '#D69A2D' : '#7A4F2B'" />
      <rect x="219" y="61" width="8" height="2" :fill="isDark ? '#D69A2D' : '#7A4F2B'" />

      <!-- Warm window glow cast on grass at night -->
      <g v-if="isDark" opacity="0.22" fill="#F7CB59">
        <rect x="184" y="75" width="14" height="3" />
        <rect x="216" y="75" width="14" height="3" />
      </g>

      <!-- === GROUND LAYERS & DIRT PATH === -->
      <rect x="0" y="72" width="320" height="4" :fill="isDark ? '#274A36' : '#6DA35C'" />
      <rect x="0" y="76" width="320" height="16" :fill="isDark ? '#1D3829' : '#4E7A45'" />
      <!-- Foreground dirt path leading from door -->
      <rect x="198" y="76" width="18" height="6" :fill="isDark ? '#544334' : '#C7A170'" />
      <rect x="194" y="82" width="26" height="10" :fill="isDark ? '#47382B' : '#BA915F'" />

      <!-- === WOODEN FARM FENCE === -->
      <g :fill="isDark ? '#6B543E' : '#9E7446'">
        <rect x="44" y="66" width="3" height="10" />
        <rect x="60" y="66" width="3" height="10" />
        <rect x="76" y="66" width="3" height="10" />
        <rect x="92" y="66" width="3" height="10" />
        <rect x="108" y="66" width="3" height="10" />
        <rect x="44" y="68" width="67" height="2" />
        <rect x="44" y="72" width="67" height="2" />
      </g>
      <g :fill="isDark ? '#8C7054' : '#BF9262'">
        <rect x="44" y="66" width="3" height="1" />
        <rect x="60" y="66" width="3" height="1" />
        <rect x="76" y="66" width="3" height="1" />
        <rect x="92" y="66" width="3" height="1" />
        <rect x="108" y="66" width="3" height="1" />
      </g>

      <!-- === CROP PATCH (PUMPKINS & WHEAT) === -->
      <rect x="52" y="79" width="58" height="9" :fill="isDark ? '#3B2D24' : '#7D5430'" />
      <rect x="54" y="80" width="54" height="7" :fill="isDark ? '#2E221A' : '#634124'" />
      <!-- Little pixel pumpkins -->
      <g>
        <rect x="58" y="78" width="6" height="5" fill="#D97A2B" />
        <rect x="60" y="77" width="2" height="1" fill="#4E7A45" />
        <rect x="69" y="79" width="6" height="5" fill="#E38A3B" />
        <rect x="71" y="78" width="2" height="1" fill="#4E7A45" />
      </g>
      <!-- Little pixel golden wheat / sprouts -->
      <g :fill="isDark ? '#D9B14C' : '#E3B144'">
        <rect x="82" y="75" width="2" height="7" />
        <rect x="87" y="74" width="2" height="8" />
        <rect x="92" y="76" width="2" height="6" />
        <rect x="97" y="74" width="2" height="8" />
        <rect x="102" y="75" width="2" height="7" />
      </g>

      <!-- === TINY WILDFLOWERS === -->
      <rect x="16" y="81" width="2" height="2" fill="#E87A7A" />
      <rect x="17" y="83" width="1" height="2" fill="#35572F" />
      <rect x="28" y="84" width="2" height="2" fill="#F4C553" />
      <rect x="134" y="81" width="2" height="2" fill="#FAF6EC" />
      <rect x="162" y="83" width="2" height="2" fill="#F4C553" />
      <rect x="252" y="80" width="2" height="2" fill="#E87A7A" />
      <rect x="266" y="84" width="2" height="2" fill="#FAF6EC" />
      <rect x="298" y="81" width="2" height="2" fill="#F4C553" />

      <!-- === NIGHT FIREFLIES === -->
      <g v-if="isDark" fill="#F7D560">
        <rect class="firefly-a" x="70" y="64" width="2" height="2" />
        <rect class="firefly-b" x="158" y="68" width="2" height="2" />
        <rect class="firefly-c" x="252" y="62" width="2" height="2" />
        <rect class="firefly-a" x="118" y="58" width="2" height="2" />
      </g>
    </svg>
  </div>
</template>
