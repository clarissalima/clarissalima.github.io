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
import ToastNotification from '@/components/ToastNotification.vue'
import type { ProjectCase } from '@/types/portfolio'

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
    <!-- Fullscreen living 16-bit Stardew world reacting smoothly to scroll -->
    <ImmersiveFarmWorld />

    <NavBar />

    <!-- Right padding reserves generous dedicated lane for the continuous rope cat on mobile/tablet -->
    <main id="conteudo-principal" class="relative z-10 mx-auto max-w-5xl pl-4 pr-14 sm:pl-8 sm:pr-16 xl:px-8">
      <HeroSection />
      <AboutSection />
      <ProjectsSection @select="openProjectModal" />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>

    <AppFooter />

    <PixelRopeCat />
    <ProjectModal :project="selectedProject" @close="closeProjectModal" />
    <ToastNotification />
  </div>
</template>
