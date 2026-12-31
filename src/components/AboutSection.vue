<script setup lang="ts">
import PixelIcons from '@/components/PixelIcons.vue'
import PixelBookStack from '@/components/PixelBookStack.vue'
import { HIGHLIGHTS, PROFILE } from '@/data/portfolio'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()
</script>

<template>
  <!-- Station 01 (RIGHT .flip): Leaves the shimmering Meadow Pond & Footbridge 100% open on LEFT! -->
  <section id="sobre" class="world-station world-station-flip scroll-mt-12">
    <article v-reveal class="station-panel pixel-panel p-6 sm:p-8">
      <div class="mb-4 flex items-center justify-between gap-3">
        <div class="inline-flex items-center gap-2">
          <PixelIcons name="sprout" :size="18" />
          <p class="font-pixel text-[10px] tracking-wider text-subtle uppercase sm:text-[11px]">
            01 · Sobre mim
          </p>
        </div>
        <span class="font-pixel text-[9px] text-accent uppercase">Prado &amp; Riacho</span>
      </div>

      <h2
        class="font-display mb-4 text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
      >
        Código organizado, sistemas em produção e <em class="italic text-accent">boas histórias</em>.
      </h2>

      <p class="mb-6 text-sm leading-[1.74] text-muted sm:text-[0.95rem]">
        {{ PROFILE.summary }}
      </p>

      <!-- Compact 2x2 inventory stats -->
      <dl class="mb-6 grid grid-cols-2 gap-2.5">
        <div
          v-for="item in HIGHLIGHTS"
          :key="item.label"
          class="rounded-lg border border-line bg-paper/90 px-3.5 py-2.5"
        >
          <dt class="font-pixel mb-1 text-[9px] tracking-wide text-subtle uppercase">
            {{ item.label }}
          </dt>
          <dd class="text-xs font-semibold leading-snug text-ink sm:text-[0.82rem]">
            {{ item.value }}
          </dd>
        </div>
      </dl>

      <div class="flex items-center justify-between gap-4 border-t border-line pt-4">
        <p class="font-mono text-[11px] text-subtle">
          fora do código: livros, gatos e jogos aconchegantes
        </p>
        <PixelBookStack :is-dark="isDark" :size="38" class="shrink-0" />
      </div>
    </article>
  </section>
</template>
