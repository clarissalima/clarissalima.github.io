<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import PixelIcons from '@/components/PixelIcons.vue'
import { PROJECT_FILTERS, PROJECTS } from '@/data/portfolio'
import type { ProjectCase, ProjectFilterId } from '@/types/portfolio'
import { useCozyAudio } from '@/composables/useCozyAudio'

const emit = defineEmits<{
  select: [project: ProjectCase, triggerEl: HTMLElement | null]
}>()

const { playClick } = useCozyAudio()
const activeFilter = ref<ProjectFilterId>('todos')
const activeProjectId = ref<string>(PROJECTS[0].id)

const filteredProjects = computed(() => {
  if (activeFilter.value === 'todos') return PROJECTS
  return PROJECTS.filter(
    (project) =>
      project.category === activeFilter.value ||
      project.secondaryCategories?.includes(activeFilter.value as Exclude<ProjectFilterId, 'todos'>),
  )
})

watch(filteredProjects, (list) => {
  if (list.length > 0 && !list.some((p) => p.id === activeProjectId.value)) {
    activeProjectId.value = list[0].id
  }
})

const activeProject = computed<ProjectCase>(
  () =>
    filteredProjects.value.find((p) => p.id === activeProjectId.value) ??
    filteredProjects.value[0] ??
    PROJECTS[0],
)

const activeIndexDisplay = computed(() => {
  const pos = filteredProjects.value.findIndex((p) => p.id === activeProject.value.id)
  return String((pos >= 0 ? pos : 0) + 1).padStart(2, '0')
})

function selectFilter(id: ProjectFilterId): void {
  playClick()
  activeFilter.value = id
}

function selectProject(project: ProjectCase): void {
  playClick()
  activeProjectId.value = project.id
}

function onRowKeydown(event: KeyboardEvent, index: number): void {
  const list = filteredProjects.value
  if (list.length === 0) return
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    const next = list[(index + 1) % list.length]
    activeProjectId.value = next.id
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    const prev = list[(index - 1 + list.length) % list.length]
    activeProjectId.value = prev.id
  }
}

function openFullCase(project: ProjectCase, event: MouseEvent): void {
  playClick()
  const triggerEl = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
  emit('select', project, triggerEl)
}
</script>

<template>
  <!-- Station 02 (LEFT, top-anchored): Rock-solid Viewscreen Case Journal; Red Barn & Sunset shine on RIGHT! -->
  <section id="projetos" class="world-station world-station-anchored scroll-mt-12">
    <div v-reveal class="station-panel-wide pixel-panel p-4 sm:p-6">
      <!-- Header + Filter Pills -->
      <div class="mb-3.5 flex flex-col gap-2.5 border-b border-line pb-3.5">
        <div class="flex items-center justify-between gap-3">
          <div class="inline-flex items-center gap-2">
            <PixelIcons name="chest" :size="17" />
            <p class="font-pixel text-[10px] tracking-wider text-subtle uppercase">
              02 · Projetos &amp; Cases
            </p>
          </div>
          <span class="font-pixel text-[9px] text-gold uppercase">Entardecer</span>
        </div>

        <h2
          class="font-display text-[clamp(1.65rem,3vw,2.25rem)] leading-[1.06] font-medium tracking-[-0.025em] text-ink"
        >
          Trabalhos em <em class="italic text-accent">destaque</em>
        </h2>

        <div
          class="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filtrar projetos e cases por área"
        >
          <button
            v-for="filter in PROJECT_FILTERS"
            :key="filter.id"
            type="button"
            :aria-pressed="activeFilter === filter.id"
            class="cursor-pointer rounded-md px-2.5 py-1.5 font-pixel text-[9.5px] transition-colors sm:text-[10px]"
            :class="
              activeFilter === filter.id
                ? 'pixel-btn-primary'
                : 'pixel-btn bg-surface-subtle text-muted hover:text-ink'
            "
            @click="selectFilter(filter.id)"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <!-- Intentional Click / Keyboard Case Index (zero hover hijacking, zero vertical layout shift!) -->
      <ol class="mb-3.5 space-y-1" aria-label="Lista de projetos e cases">
        <li v-for="(project, idx) in filteredProjects" :key="project.id">
          <button
            type="button"
            class="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border py-2 pr-3 pl-2.5 text-left transition-colors duration-150"
            :class="
              activeProject.id === project.id
                ? 'border-line-strong border-l-[3px] border-l-gold bg-paper text-ink shadow-[2px_2px_0_rgba(74,48,28,0.14)]'
                : 'border-transparent border-l-[3px] border-l-transparent text-muted hover:border-line/70 hover:bg-surface-subtle/65 hover:text-ink'
            "
            :aria-current="activeProject.id === project.id ? 'true' : undefined"
            @click="selectProject(project)"
            @dblclick="openFullCase(project, $event)"
            @keydown="onRowKeydown($event, idx)"
          >
            <span class="flex min-w-0 items-baseline gap-2.5">
              <span
                class="font-pixel shrink-0 text-[10px] tabular-nums"
                :class="activeProject.id === project.id ? 'text-gold' : 'text-subtle group-hover:text-accent'"
              >
                {{ project.index }}
              </span>
              <span class="truncate text-sm font-semibold">
                {{ project.title }}
              </span>
            </span>
            <span class="hidden shrink-0 font-mono text-[10px] text-subtle sm:inline">
              {{ project.eyebrow }}
            </span>
          </button>
        </li>
      </ol>

      <!-- Always-mounted, locked-height Viewscreen Frame (0px shift across all 5 cases!) -->
      <article
        class="flex min-h-[360px] flex-col rounded-xl border-2 border-line bg-paper/95 p-3.5 sm:min-h-[344px] sm:p-4"
        aria-live="polite"
      >
        <div :key="activeProject.id" class="panel-swap flex flex-1 flex-col">
          <div class="mb-1 flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[10.5px] font-medium tracking-wide text-subtle uppercase">
              {{ activeProject.eyebrow }}
            </span>
            <span v-if="activeProject.featured" class="font-pixel text-[9px] text-gold">
              ★ Case principal
            </span>
          </div>

          <h3 class="font-display mb-1.5 text-lg font-medium leading-tight text-ink sm:text-[1.28rem]">
            {{ activeProject.title }}
          </h3>

          <p class="mb-2.5 text-xs leading-[1.58] text-muted sm:text-[0.83rem]">
            {{ activeProject.summary }}
          </p>

          <ul class="mb-2.5 space-y-1 text-xs leading-snug text-ink">
            <li
              v-for="item in activeProject.deliverables.slice(0, 2)"
              :key="item"
              class="flex items-start gap-2"
            >
              <span class="mt-1.5 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true"></span>
              <span>{{ item }}</span>
            </li>
          </ul>

          <div class="mb-2.5 flex flex-wrap gap-1">
            <span
              v-for="tag in activeProject.tags.slice(0, 6)"
              :key="tag"
              class="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
            >
              {{ tag }}
            </span>
            <span
              v-if="activeProject.tags.length > 6"
              class="rounded border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[10px] text-subtle tabular-nums"
            >
              +{{ activeProject.tags.length - 6 }}
            </span>
          </div>
        </div>

        <!-- Pinned bottom CTA rail (stays locked in place across all cases!) -->
        <div class="mt-auto flex items-center justify-between border-t border-line pt-3">
          <button
            type="button"
            class="pixel-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 font-pixel text-[10px]"
            @click="openFullCase(activeProject, $event)"
          >
            <span>Ver detalhes do case</span>
            <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <span class="font-mono text-[10px] text-subtle tabular-nums">
            {{ activeIndexDisplay }} / 0{{ filteredProjects.length }}
          </span>
        </div>
      </article>
    </div>
  </section>
</template>
