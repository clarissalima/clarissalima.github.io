<script setup lang="ts">
import { ArrowUp, ArrowUpRight } from 'lucide-vue-next'
import { PROFILE } from '@/data/portfolio'
</script>

<template>
  <footer class="border-t border-line py-8">
    <div
      class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 text-xs text-subtle sm:flex-row sm:px-8"
    >
      <p class="font-mono">© 2026 {{ PROFILE.name }} · João Pessoa – PB</p>

      <div class="flex items-center gap-6">
        <a
          v-if="PROFILE.githubUrl"
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-ink"
        >
          <span>GitHub</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          v-if="PROFILE.linkedinUrl"
          :href="PROFILE.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-ink"
        >
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href="#inicio"
          class="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink"
        >
          <span>Voltar ao topo</span>
          <ArrowUp class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
</template>
