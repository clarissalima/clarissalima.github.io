<script setup lang="ts">
import { computed, ref } from 'vue'
import PixelIcons from '@/components/PixelIcons.vue'
import { SKILL_GROUPS, SKILL_TABS } from '@/data/portfolio'
import type { SkillTabId } from '@/types/portfolio'
import { useCozyAudio } from '@/composables/useCozyAudio'

const { playClick } = useCozyAudio()
const activeTab = ref<SkillTabId>('todas')

const visibleGroups = computed(() => {
  if (activeTab.value === 'todas') return SKILL_GROUPS
  return SKILL_GROUPS.filter((group) => group.tab === activeTab.value)
})

function selectTab(id: SkillTabId): void {
  playClick()
  activeTab.value = id
}
</script>

<template>
  <!-- Station 04 (LEFT): Compact Stack Panel; Interactive Starry Sky & Stardrop Constellation shine on RIGHT! -->
  <section id="habilidades" class="world-station scroll-mt-12">
    <div v-reveal class="station-panel-wide pixel-panel p-4 sm:p-6">
      <div class="mb-4 flex flex-col gap-3 border-b border-line pb-3.5">
        <div class="flex items-center justify-between gap-3">
          <div class="inline-flex items-center gap-2">
            <PixelIcons name="star" :size="18" />
            <p class="font-pixel text-[10px] tracking-wider text-subtle uppercase sm:text-[11px]">
              04 · Stack técnica
            </p>
          </div>
          <span class="font-pixel text-[9px] text-gold uppercase">Constelação</span>
        </div>

        <h2
          class="font-display text-[clamp(1.85rem,3.4vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
        >
          Habilidades &amp; <em class="italic text-accent">Ferramentas</em>
        </h2>

        <div
          class="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filtrar habilidades por categoria"
        >
          <button
            v-for="tab in SKILL_TABS"
            :key="tab.id"
            type="button"
            :aria-pressed="activeTab === tab.id"
            class="cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1.5 font-pixel text-[9.5px] transition-all sm:text-[10px]"
            :class="
              activeTab === tab.id
                ? 'pixel-btn-primary'
                : 'pixel-btn bg-surface-subtle text-muted hover:text-ink'
            "
            @click="selectTab(tab.id)"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1.5"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-120 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          :key="activeTab"
          class="grid grid-cols-1 gap-3"
          :class="visibleGroups.length > 1 ? 'sm:grid-cols-2' : ''"
        >
          <div
            v-for="group in visibleGroups"
            :key="group.id"
            class="rounded-xl border border-line bg-paper/90 p-3 sm:p-3.5"
          >
            <div class="mb-2 flex items-baseline justify-between gap-2">
              <h3 class="font-display text-sm font-medium text-ink sm:text-[0.98rem]">
                {{ group.title }}
              </h3>
              <span class="font-pixel text-[9px] text-subtle tabular-nums">
                {{ group.index }}
              </span>
            </div>

            <ul class="flex flex-wrap gap-1">
              <li
                v-for="item in group.items"
                :key="item"
                class="rounded border border-line-strong/55 bg-surface px-1.5 py-0.5 text-[10.5px] font-semibold text-ink"
              >
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>
