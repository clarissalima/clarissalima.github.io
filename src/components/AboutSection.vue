<script setup lang="ts">
import PixelIcons from '@/components/PixelIcons.vue'
import PixelBookStack from '@/components/PixelBookStack.vue'
import { HIGHLIGHTS, PROFILE } from '@/data/portfolio'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()
</script>

<template>
  <section id="sobre" class="scroll-mt-20 py-20 sm:py-28">
    <div v-reveal class="mb-7 inline-flex items-center gap-2.5 pixel-panel px-4 py-2">
      <PixelIcons name="sprout" :size="18" />
      <p class="font-pixel text-[11px] tracking-wider text-ink uppercase">
        01 · Sobre mim
      </p>
    </div>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <!-- Cozy diary card with Clarissa's real summary -->
      <div v-reveal="60" class="pixel-panel relative p-6 sm:p-8 lg:col-span-7">
        <h2
          class="font-display mb-4 text-2xl font-medium tracking-[-0.02em] text-ink sm:text-[2rem] sm:leading-[1.16]"
        >
          Código organizado, sistemas em produção e <em class="italic text-accent">boas histórias</em>.
        </h2>

        <p class="max-w-[60ch] text-sm leading-[1.75] text-muted sm:text-[0.96rem]">
          {{ PROFILE.summary }}
        </p>

        <div class="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
          <p class="font-mono text-xs text-subtle">
            fora do código: livros, gatos e jogos aconchegantes
          </p>
          <PixelBookStack :is-dark="isDark" :size="40" class="shrink-0" />
        </div>
      </div>

      <!-- Stardew-style inventory chips for key facts -->
      <dl class="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
        <div
          v-for="(item, idx) in HIGHLIGHTS"
          :key="item.label"
          v-reveal="100 + idx * 55"
          class="pixel-panel flex flex-col justify-between p-4 sm:p-5"
        >
          <dt class="font-pixel mb-2 text-[10px] tracking-wide text-subtle uppercase">
            {{ item.label }}
          </dt>
          <dd class="text-sm font-semibold leading-snug text-ink">
            {{ item.value }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
