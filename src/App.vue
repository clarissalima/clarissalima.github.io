<script setup lang="ts">
import { nextTick, ref } from 'vue'
import NavBar from '@/components/NavBar.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import AppFooter from '@/components/AppFooter.vue'
import ProjectModal from '@/components/ProjectModal.vue'
import ScrollCatRail from '@/components/ScrollCatRail.vue'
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
  <div class="min-h-screen bg-paper text-ink transition-colors duration-250">
    <NavBar />

    <main id="conteudo-principal" class="mx-auto max-w-5xl px-5 sm:px-8">
      <HeroSection />
      <ProjectsSection @select="openProjectModal" />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>

    <AppFooter />

    <ScrollCatRail />
    <ProjectModal :project="selectedProject" @close="closeProjectModal" />
    <ToastNotification />
  </div>
</template>
