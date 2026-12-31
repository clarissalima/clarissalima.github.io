<script setup lang="ts">
import { nextTick, ref } from 'vue'
import NavBar from '@/components/NavBar.vue'
import ImmersiveFarmWorld from '@/components/ImmersiveFarmWorld.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import AppFooter from '@/components/AppFooter.vue'
import ProjectModal from '@/components/ProjectModal.vue'
import PixelRopeCat from '@/components/PixelRopeCat.vue'
import WaypointHud from '@/components/WaypointHud.vue'
import ToastNotification from '@/components/ToastNotification.vue'
import { useWorldBus } from '@/composables/useWorldBus'
import type { ProjectCase } from '@/types/portfolio'

const { isPostcardMode } = useWorldBus()
const selectedProject = ref<ProjectCase | null>(null)
let lastTriggerElement: HTMLElement | null = null

function openProjectModal(project: ProjectCase, triggerEl: HTMLElement | null): void {
  lastTriggerElement = triggerEl
  selectedProject.value = project
}

async function closeProjectModal(): Promise<void> {
  selectedProject.value = null
  await nextTick()
  lastTriggerElement?.focus()
  lastTriggerElement = null
}
</script>

<template>
  <div class="relative min-h-screen text-ink transition-colors duration-250">
    <!-- Fullscreen living 4-plane 16-bit Stardew world with clickable props -->
    <ImmersiveFarmWorld />

    <!-- Frameless Floating Game HUD -->
    <NavBar />

    <!-- Alternating World Stations (max-w-6xl gives spacious Left <-> Right framing!) -->
    <main
      id="conteudo-principal"
      class="postcard-transition relative z-10 mx-auto max-w-6xl pl-4 pr-14 sm:pl-8 sm:pr-16 xl:px-12"
      :class="isPostcardMode ? 'postcard-hidden' : ''"
    >
      <HeroSection />
      <AboutSection />
      <ProjectsSection @select="openProjectModal" />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>

    <div
      class="postcard-transition"
      :class="isPostcardMode ? 'postcard-hidden' : ''"
    >
      <AppFooter />
    </div>

    <WaypointHud />
    <PixelRopeCat />
    <ProjectModal :project="selectedProject" @close="closeProjectModal" />
    <ToastNotification />
  </div>
</template>
