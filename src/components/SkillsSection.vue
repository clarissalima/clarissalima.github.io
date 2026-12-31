<script setup lang="ts">
import { computed, ref } from 'vue'
import { SKILL_GROUPS, SKILL_TABS } from '@/data/portfolio'
import type { SkillTabId } from '@/types/portfolio'

const activeTab = ref<SkillTabId>('todas')

const visibleGroups = computed(() => {
  if (activeTab.value === 'todas') return SKILL_GROUPS
  return SKILL_GROUPS.filter((group) => group.tab === activeTab.value)
})
</script>

<template>
  <section id="habilidades" class="scroll-mt-16 border-b border-line py-20 sm:py-24">
    <div class="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div>
        <p class="mb-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-subtle uppercase">
          Stack técnica
        </p>
        <h2
          class="font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.35rem] sm:leading-[1.12]"
        >
          Habilidades &amp; <em class="italic">Ferramentas</em>
        </h2>
      </div>

      <div
        class="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar habilidades por categoria"
      >
        <button
          v-for="tab in SKILL_TABS"
          :key="tab.id"
          type="button"
          :aria-pressed="activeTab === tab.id"
          class="cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors"
          :class="
            activeTab === tab.id
              ? 'bg-ink text-paper'
              : 'border border-line bg-surface text-muted hover:border-line-strong hover:text-ink'
          "
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Open editorial ledger (contrasts visually with boxed project cards) -->
    <div
      :key="activeTab"
      class="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2"
    >
      <div
        v-for="(group, idx) in visibleGroups"
        :key="group.id"
        class="reveal-item border-t border-ink/20 pt-6"
        :style="{ animationDelay: `${idx * 45}ms` }"
      >
        <div class="mb-2 flex items-baseline justify-between gap-4">
          <h3 class="font-display text-xl font-normal tracking-[-0.015em] text-ink sm:text-[1.4rem]">
            {{ group.title }}
          </h3>
          <span class="font-mono text-xs text-subtle tabular-nums">
            {{ group.index }}
          </span>
        </div>

        <p class="mb-5 max-w-[52ch] text-sm leading-relaxed text-muted">
          {{ group.description }}
        </p>

        <ul class="flex flex-wrap gap-2">
          <li
            v-for="item in group.items"
            :key="item"
            class="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
