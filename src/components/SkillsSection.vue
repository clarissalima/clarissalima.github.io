<script setup lang="ts">
import { computed, ref } from 'vue'
import PixelIcons from '@/components/PixelIcons.vue'
import { SKILL_GROUPS, SKILL_TABS } from '@/data/portfolio'
import type { SkillTabId } from '@/types/portfolio'

const activeTab = ref<SkillTabId>('todas')

const visibleGroups = computed(() => {
  if (activeTab.value === 'todas') return SKILL_GROUPS
  return SKILL_GROUPS.filter((group) => group.tab === activeTab.value)
})
</script>

<template>
  <section id="habilidades" class="scroll-mt-20 border-b border-line py-16 sm:py-20">
    <div v-reveal class="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div>
        <div class="mb-2.5 flex items-center gap-2.5">
          <PixelIcons name="star" :size="18" />
          <p class="font-pixel text-[11px] tracking-wider text-subtle uppercase">
            04 · Stack técnica
          </p>
        </div>
        <h2
          class="font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.35rem] sm:leading-[1.12]"
        >
          Habilidades &amp; <em class="italic text-accent">Ferramentas</em>
        </h2>
      </div>

      <div
        class="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
        role="group"
        aria-label="Filtrar habilidades por categoria"
      >
        <button
          v-for="tab in SKILL_TABS"
          :key="tab.id"
          type="button"
          :aria-pressed="activeTab === tab.id"
          class="cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 font-pixel text-[10px] transition-all sm:text-[10.5px]"
          :class="
            activeTab === tab.id
              ? 'pixel-btn-primary'
              : 'pixel-btn bg-surface text-muted hover:text-ink'
          "
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <Transition
      mode="out-in"
      enter-active-class="transition duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-130 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        :key="activeTab"
        class="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2"
      >
        <div
          v-for="group in visibleGroups"
          :key="group.id"
          class="border-t-2 border-line-strong pt-5"
        >
          <div class="mb-2 flex items-baseline justify-between gap-4">
            <h3 class="font-display text-xl font-medium tracking-[-0.015em] text-ink sm:text-[1.4rem]">
              {{ group.title }}
            </h3>
            <span class="rounded bg-surface-subtle px-2 py-0.5 font-pixel text-[10px] text-subtle tabular-nums">
              {{ group.index }}
            </span>
          </div>

          <p class="mb-4 max-w-[52ch] text-sm leading-relaxed text-muted">
            {{ group.description }}
          </p>

          <ul class="flex flex-wrap gap-2">
            <li
              v-for="item in group.items"
              :key="item"
              class="rounded-md border border-line-strong/60 bg-surface px-2.5 py-1 text-xs font-semibold text-ink shadow-[1px_1px_0_rgba(74,48,28,0.12)]"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </Transition>
  </section>
</template>
