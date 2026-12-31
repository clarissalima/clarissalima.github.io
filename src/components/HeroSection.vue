<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-vue-next'
import { HIGHLIGHTS, PROFILE } from '@/data/portfolio'
</script>

<template>
  <section id="inicio" class="border-b border-line pt-12 pb-14 sm:pt-14 sm:pb-18 lg:pt-16">
    <div class="max-w-3xl">
      <p
        class="mb-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tracking-wide text-subtle uppercase"
      >
        <span>{{ PROFILE.location }}</span>
        <span aria-hidden="true" class="text-line-strong">/</span>
        <span>{{ PROFILE.educationShort }}</span>
      </p>

      <h1
        class="font-display mb-6 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.025em] text-ink"
      >
        {{ PROFILE.headline }}
        <em class="font-display font-normal italic">{{ PROFILE.headlineEmphasis }}</em>
        {{ PROFILE.headlineSuffix }}
      </h1>

      <p class="mb-8 max-w-[62ch] text-base leading-[1.68] text-muted sm:text-[1.05rem]">
        {{ PROFILE.summary }}
      </p>

      <div class="flex flex-wrap items-center gap-3">
        <a
          href="#projetos"
          class="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
        >
          <span>Ver projetos e cases</span>
          <ArrowDownRight class="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          :href="`mailto:${PROFILE.email}`"
          class="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
        >
          <Mail class="h-4 w-4 text-subtle" aria-hidden="true" />
          <span>Enviar e-mail</span>
        </a>

        <a
          v-if="PROFILE.githubUrl"
          :href="PROFILE.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 rounded-full border border-transparent px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
        >
          <Github class="h-4 w-4" aria-hidden="true" />
          <span>GitHub</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <a
          v-if="PROFILE.linkedinUrl"
          :href="PROFILE.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 rounded-full border border-transparent px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
        >
          <Linkedin class="h-4 w-4" aria-hidden="true" />
          <span>LinkedIn</span>
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>

    <!-- Editorial Metadata Strip -->
    <dl
      class="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-7 sm:mt-12 sm:grid-cols-4 sm:gap-x-8 sm:pt-8"
    >
      <div v-for="item in HIGHLIGHTS" :key="item.label" class="space-y-1.5">
        <dt class="font-mono text-[11px] font-medium tracking-[0.08em] text-subtle uppercase">
          {{ item.label }}
        </dt>
        <dd class="text-sm font-medium text-ink">
          {{ item.value }}
        </dd>
      </div>
    </dl>
  </section>
</template>
