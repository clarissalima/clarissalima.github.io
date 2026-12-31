<script setup lang="ts">
import { ArrowUp, ArrowUpRight } from 'lucide-vue-next'
import { PROFILE } from '@/data/portfolio'
</script>

<template>
  <footer class="relative z-10 border-t-2 border-line-strong/70 bg-paper/85 py-8 backdrop-blur-md">
    <div
      class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 pl-4 pr-14 text-xs text-subtle sm:flex-row sm:pl-8 sm:pr-16 xl:px-12"
    >
      <p class="font-mono">© 2026 {{ PROFILE.name }} · João Pessoa – PB</p>

      <div class="flex flex-wrap items-center justify-center gap-5">
        <a
          v-if="PROFILE.githubUrl"
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 font-semibold text-muted transition-colors hover:text-accent"
        >
          <span>GitHub</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          v-if="PROFILE.linkedinUrl"
          :href="PROFILE.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 font-semibold text-muted transition-colors hover:text-accent"
        >
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href="#inicio"
          class="inline-flex items-center gap-1.5 font-semibold text-muted transition-colors hover:text-accent"
        >
          <span>Topo</span>
          <ArrowUp class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
</template>
