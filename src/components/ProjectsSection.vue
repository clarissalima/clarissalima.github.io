<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import PixelIcons from '@/components/PixelIcons.vue'
import { PROJECT_FILTERS, PROJECTS } from '@/data/portfolio'
import type { ProjectCase, ProjectFilterId } from '@/types/portfolio'

const emit = defineEmits<{
  select: [project: ProjectCase, triggerEl: HTMLElement | null]
}>()

const activeFilter = ref<ProjectFilterId>('todos')

const filteredProjects = computed(() => {
  if (activeFilter.value === 'todos') return PROJECTS
  return PROJECTS.filter(
    (project) =>
      project.category === activeFilter.value ||
      project.secondaryCategories?.includes(activeFilter.value as Exclude<ProjectFilterId, 'todos'>),
  )
})

function isWideCard(project: ProjectCase): boolean {
  return Boolean(project.featured && filteredProjects.value.length > 1)
}

function visibleTags(project: ProjectCase, max = 5): string[] {
  return project.tags.slice(0, max)
}

function hiddenTagsCount(project: ProjectCase, max = 5): number {
  return Math.max(0, project.tags.length - max)
}

function handleSelect(project: ProjectCase, event: MouseEvent): void {
  const triggerEl = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
  emit('select', project, triggerEl)
}
</script>

<template>
  <section id="projetos" class="scroll-mt-20 border-b border-line py-16 sm:py-20">
    <div v-reveal class="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div>
        <div class="mb-2.5 flex items-center gap-2.5">
          <PixelIcons name="chest" :size="18" />
          <p class="font-pixel text-[11px] tracking-wider text-subtle uppercase">
            02 · Trabalhos em destaque
          </p>
        </div>
        <h2
          class="font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.35rem] sm:leading-[1.12]"
        >
          Projetos &amp; <em class="italic text-accent">Cases</em>
        </h2>
      </div>

      <div
        class="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar projetos e cases por área"
      >
        <button
          v-for="filter in PROJECT_FILTERS"
          :key="filter.id"
          type="button"
          :aria-pressed="activeFilter === filter.id"
          class="cursor-pointer rounded-lg px-3 py-1.5 font-pixel text-[10px] transition-all sm:text-[11px]"
          :class="
            activeFilter === filter.id
              ? 'pixel-btn-primary'
              : 'pixel-btn bg-surface text-muted hover:text-ink'
          "
          @click="activeFilter = filter.id"
        >
          {{ filter.label }}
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
        :key="activeFilter"
        class="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
      >
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          class="pixel-panel pixel-panel-interactive group flex flex-col justify-between p-5 sm:p-7"
          :class="isWideCard(project) ? 'md:col-span-2' : ''"
        >
          <template v-if="isWideCard(project)">
            <div class="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
              <div class="lg:col-span-7">
                <div class="mb-4 flex flex-wrap items-center gap-2.5">
                  <span class="rounded bg-surface-subtle px-2 py-0.5 font-pixel text-[10px] text-ink tabular-nums">
                    #{{ project.index }}
                  </span>
                  <span class="font-mono text-[11px] font-medium tracking-[0.05em] text-subtle uppercase">
                    {{ project.eyebrow }}
                  </span>
                </div>

                <h3
                  class="font-display mb-3 text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.85rem] sm:leading-[1.18]"
                >
                  {{ project.title }}
                </h3>

                <p class="max-w-[58ch] text-sm leading-[1.7] text-muted sm:text-[0.95rem]">
                  {{ project.summary }}
                </p>
              </div>

              <div class="flex flex-col justify-between border-t border-line pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                <div class="mb-5">
                  <p class="font-pixel mb-2.5 text-[10px] tracking-wide text-subtle uppercase">
                    Destaques
                  </p>
                  <ul class="space-y-2 text-sm leading-relaxed text-ink">
                    <li
                      v-for="item in project.deliverables.slice(0, 2)"
                      :key="item"
                      class="flex items-start gap-2"
                    >
                      <span class="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true"></span>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>

                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="tag in visibleTags(project, 6)"
                    :key="tag"
                    class="rounded border border-line bg-paper px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {{ tag }}
                  </span>
                  <span
                    v-if="hiddenTagsCount(project, 6) > 0"
                    class="rounded border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-subtle tabular-nums"
                  >
                    +{{ hiddenTagsCount(project, 6) }}
                  </span>
                </div>
              </div>
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <button
                type="button"
                class="inline-flex cursor-pointer items-center gap-2 font-pixel text-[11px] text-ink transition-colors hover:text-accent"
                @click="handleSelect(project, $event)"
              >
                <span>Ver detalhes do case</span>
                <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <span class="font-pixel text-[10px] text-gold">
                ★ Case principal
              </span>
            </div>
          </template>

          <template v-else>
            <div>
              <div class="mb-4 flex items-center gap-2.5">
                <span class="rounded bg-surface-subtle px-2 py-0.5 font-pixel text-[10px] text-ink tabular-nums">
                  #{{ project.index }}
                </span>
                <span class="font-mono text-[11px] font-medium tracking-[0.05em] text-subtle uppercase">
                  {{ project.eyebrow }}
                </span>
              </div>

              <h3 class="font-display mb-2.5 text-xl font-medium tracking-[-0.015em] text-ink sm:text-[1.4rem] sm:leading-[1.2]">
                {{ project.title }}
              </h3>
              <p class="mb-5 text-sm leading-[1.68] text-muted">
                {{ project.summary }}
              </p>
            </div>

            <div>
              <div class="mb-5 flex flex-wrap gap-1.5">
                <span
                  v-for="tag in visibleTags(project, 5)"
                  :key="tag"
                  class="rounded border border-line bg-paper px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {{ tag }}
                </span>
                <span
                  v-if="hiddenTagsCount(project, 5) > 0"
                  class="rounded border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-subtle tabular-nums"
                >
                  +{{ hiddenTagsCount(project, 5) }}
                </span>
              </div>

              <div class="border-t border-line pt-4">
                <button
                  type="button"
                  class="inline-flex cursor-pointer items-center gap-2 font-pixel text-[11px] text-ink transition-colors hover:text-accent"
                  @click="handleSelect(project, $event)"
                >
                  <span>Ver detalhes</span>
                  <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </div>
          </template>
        </article>
      </div>
    </Transition>
  </section>
</template>
