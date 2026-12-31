<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Camera, Copy, Download, Eye, Menu, Volume2, VolumeX, X } from 'lucide-vue-next'
import PixelIcons from '@/components/PixelIcons.vue'
import { PROFILE, WORLD_STATIONS } from '@/data/portfolio'
import { useClipboard } from '@/composables/useClipboard'
import { useTheme } from '@/composables/useTheme'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useWorldBus } from '@/composables/useWorldBus'
import { useCozyAudio } from '@/composables/useCozyAudio'

const { copyText, showToast } = useClipboard()
const { isDark, toggleTheme } = useTheme()
const { scrollProgress, activeSection } = useScrollProgress()
const { isPostcardMode, togglePostcardMode, exitPostcardMode, downloadPostcard } = useWorldBus()
const { isSoundEnabled, toggleSound, playClick } = useCozyAudio()

const isMobileMenuOpen = ref(false)

const navLinks = [
  { id: 'sobre', href: '#sobre', label: 'Sobre' },
  { id: 'projetos', href: '#projetos', label: 'Projetos' },
  { id: 'experiencia', href: '#experiencia', label: 'Experiência' },
  { id: 'habilidades', href: '#habilidades', label: 'Habilidades' },
  { id: 'contato', href: '#contato', label: 'Contato' },
] as const

function toggleMobileMenu(): void {
  playClick()
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu(): void {
  isMobileMenuOpen.value = false
}

function handleCopyEmail(): void {
  playClick()
  void copyText(PROFILE.email, 'E-mail copiado!')
}

function handleToggleTheme(): void {
  playClick()
  toggleTheme()
}

function handleTogglePostcard(): void {
  playClick()
  closeMobileMenu()
  togglePostcardMode()
}

function handleDownloadPostcard(): void {
  playClick()
  const ok = downloadPostcard()
  if (ok) {
    showToast('Postal salvo em PNG!')
  }
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    if (isMobileMenuOpen.value) {
      closeMobileMenu()
    } else if (isPostcardMode.value && !document.querySelector('[role="dialog"]')) {
      exitPostcardMode()
    }
    return
  }

  // Shortcut 'P' toggles Postcard Mode when not typing in an input or inside modal
  const target = event.target as HTMLElement | null
  const isTyping = target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
  if (
    !isTyping &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.altKey &&
    (event.key === 'p' || event.key === 'P') &&
    !document.querySelector('[role="dialog"]')
  ) {
    togglePostcardMode()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <a
    href="#conteudo-principal"
    class="font-pixel sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-line-strong focus:bg-surface focus:px-4 focus:py-2 focus:text-xs focus:text-ink focus:shadow-lg"
  >
    Pular para o conteúdo
  </a>

  <!-- Frameless Floating Game HUD (sky runs uninterrupted to y=0!) -->
  <header class="pointer-events-none fixed inset-x-0 top-0 z-40">
    <!-- Ultra-thin golden farm progress bar -->
    <div
      class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gold transition-transform duration-100"
      :style="{ transform: `scaleX(${scrollProgress.toFixed(4)})` }"
      aria-hidden="true"
    ></div>

    <!-- Postcard Mode Minimal Floating Bar -->
    <div
      v-if="isPostcardMode"
      class="mx-auto flex max-w-6xl items-center justify-end gap-2 px-4 pt-4 sm:px-8"
    >
      <button
        type="button"
        class="pixel-btn pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-surface px-3 py-2 font-pixel text-[10px] text-ink"
        @click="handleDownloadPostcard"
      >
        <Download class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Salvar PNG</span>
      </button>

      <button
        type="button"
        class="pixel-btn-primary pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 font-pixel text-[10px]"
        @click="exitPostcardMode"
      >
        <Eye class="h-3.5 w-3.5" aria-hidden="true" />
        <span>Voltar (Esc)</span>
      </button>
    </div>

    <!-- Normal Floating Game HUD -->
    <div
      v-else
      class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-3.5 sm:px-8"
    >
      <!-- Floating Wordmark Pill -->
      <a
        href="#inicio"
        class="pixel-panel pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 transition-transform hover:-translate-y-0.5"
        @click="playClick"
      >
        <PixelIcons name="sprout" :size="17" />
        <span class="font-display text-base font-medium tracking-tight text-ink sm:text-[1.05rem]">
          {{ PROFILE.name }}
        </span>
      </a>

      <!-- Floating Nav Capsule (desktop) -->
      <nav
        class="pixel-panel pointer-events-auto hidden items-center gap-5 px-5 py-2 lg:flex"
        aria-label="Navegação principal"
      >
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="relative text-xs font-semibold tracking-wide transition-colors"
          :class="
            activeSection === link.id
              ? 'text-accent'
              : 'text-muted hover:text-ink'
          "
          @click="playClick"
        >
          <span>{{ link.label }}</span>
          <span
            class="absolute right-0 -bottom-1 left-0 h-[2px] origin-left bg-gold transition-transform duration-200"
            :class="activeSection === link.id ? 'scale-x-100' : 'scale-x-0'"
            aria-hidden="true"
          ></span>
        </a>
      </nav>

      <!-- Floating Game Controls (desktop) -->
      <div class="pointer-events-auto hidden items-center gap-2 lg:flex">
        <button
          type="button"
          class="pixel-btn inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-surface px-2.5 font-pixel text-[10px] text-ink"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Ativar modo fazendinha dia' : 'Ativar modo noite estrelada'"
          :title="isDark ? 'Mudar para Dia' : 'Mudar para Noite'"
          @click="handleToggleTheme"
        >
          <PixelIcons :name="isDark ? 'sun' : 'moon'" :size="14" />
          <span>{{ isDark ? 'Dia' : 'Noite' }}</span>
        </button>

        <button
          type="button"
          class="pixel-btn inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-surface px-2.5 font-pixel text-[10px] text-ink"
          :aria-pressed="isPostcardMode"
          aria-label="Modo cartão-postal — esconder textos para ver a paisagem (P)"
          title="Modo Cartão-Postal (tecla P)"
          @click="handleTogglePostcard"
        >
          <Camera class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Postal</span>
        </button>

        <button
          type="button"
          class="pixel-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-surface text-ink"
          :aria-pressed="isSoundEnabled"
          :aria-label="isSoundEnabled ? 'Desligar sons 8-bit' : 'Ligar sons 8-bit aconchegantes'"
          :title="isSoundEnabled ? 'Som 8-bit ligado' : 'Som 8-bit desligado'"
          @click="toggleSound"
        >
          <Volume2 v-if="isSoundEnabled" class="h-4 w-4 text-accent" aria-hidden="true" />
          <VolumeX v-else class="h-4 w-4 text-subtle" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="pixel-btn inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-surface-subtle px-3 font-pixel text-[10px] text-ink hover:bg-accent hover:text-[#FFFBF0]"
          @click="handleCopyEmail"
        >
          <Copy class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copiar e-mail</span>
        </button>
      </div>

      <!-- Floating Compact Controls (mobile & tablet) -->
      <div class="pointer-events-auto flex items-center gap-1.5 lg:hidden">
        <button
          type="button"
          class="pixel-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-surface"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Ativar modo fazendinha dia' : 'Ativar modo noite estrelada'"
          @click="handleToggleTheme"
        >
          <PixelIcons :name="isDark ? 'sun' : 'moon'" :size="15" />
        </button>

        <button
          type="button"
          class="pixel-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-surface text-ink"
          :aria-pressed="isPostcardMode"
          aria-label="Modo cartão-postal — ver cenário limpo"
          @click="handleTogglePostcard"
        >
          <Camera class="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="pixel-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-surface text-ink"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="menu-mobile"
          :aria-label="isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'"
          @click="toggleMobileMenu"
        >
          <X v-if="isMobileMenuOpen" class="h-4 w-4" aria-hidden="true" />
          <Menu v-else class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Mobile Dropdown Sheet -->
    <Transition
      enter-active-class="transition duration-180 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-140 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <nav
        v-if="isMobileMenuOpen && !isPostcardMode"
        id="menu-mobile"
        class="pixel-panel-solid pointer-events-auto mx-4 mt-2.5 p-4 lg:hidden"
        aria-label="Navegação mobile"
      >
        <div class="flex flex-col divide-y divide-line">
          <a
            v-for="station in WORLD_STATIONS"
            :key="station.id"
            :href="`#${station.id}`"
            class="flex items-center justify-between py-2.5 text-sm font-semibold transition-colors"
            :class="activeSection === station.id ? 'text-accent' : 'text-ink hover:text-accent'"
            @click="
              () => {
                playClick()
                closeMobileMenu()
              }
            "
          >
            <span>{{ station.shortLabel }}</span>
            <span class="font-pixel text-[9px] text-subtle">WP {{ station.wp }}</span>
          </a>
        </div>

        <div class="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            class="pixel-btn inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-surface-subtle px-3 font-pixel text-[10px] text-ink"
            :aria-pressed="isSoundEnabled"
            @click="toggleSound"
          >
            <Volume2 v-if="isSoundEnabled" class="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <VolumeX v-else class="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
            <span>{{ isSoundEnabled ? 'Som On' : 'Som Off' }}</span>
          </button>

          <button
            type="button"
            class="pixel-btn-primary inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 font-pixel text-[10px]"
            @click="
              () => {
                handleCopyEmail()
                closeMobileMenu()
              }
            "
          >
            <Copy class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copiar e-mail</span>
          </button>
        </div>
      </nav>
    </Transition>

    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-180 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-140 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isMobileMenuOpen && !isPostcardMode"
          class="fixed inset-0 z-30 bg-black/30 backdrop-blur-[1px] lg:hidden"
          aria-hidden="true"
          @click="closeMobileMenu"
        ></div>
      </Transition>
    </Teleport>
  </header>
</template>
