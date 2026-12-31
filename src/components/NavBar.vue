<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Copy, Menu, X } from 'lucide-vue-next'
import PixelIcons from '@/components/PixelIcons.vue'
import { PROFILE } from '@/data/portfolio'
import { useClipboard } from '@/composables/useClipboard'
import { useTheme } from '@/composables/useTheme'
import { useScrollProgress } from '@/composables/useScrollProgress'

const { copyText } = useClipboard()
const { isDark, toggleTheme } = useTheme()
const { scrollProgress } = useScrollProgress()
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contato', label: 'Contato' },
]

function toggleMobileMenu(): void {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu(): void {
  isMobileMenuOpen.value = false
}

function handleCopyEmail(): void {
  void copyText(PROFILE.email, 'E-mail copiado!')
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

function handleScroll(): void {
  isScrolled.value = window.scrollY > 12
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <a
    href="#conteudo-principal"
    class="font-pixel sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-line-strong focus:bg-surface focus:px-4 focus:py-2 focus:text-xs focus:text-ink focus:shadow-lg"
  >
    Pular para o conteúdo
  </a>

  <header
    class="sticky top-0 z-40 border-b-2 transition-colors duration-200"
    :class="
      isScrolled
        ? 'border-line-strong/80 bg-paper/88 backdrop-blur-md'
        : 'border-line/70 bg-paper/78 backdrop-blur-sm'
    "
  >
    <!-- Golden farm progress bar -->
    <div
      class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gold transition-transform duration-100"
      :style="{ transform: `scaleX(${scrollProgress.toFixed(4)})` }"
      aria-hidden="true"
    ></div>

    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-8">
      <a
        href="#inicio"
        class="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
      >
        <PixelIcons name="sprout" :size="18" />
        <span class="font-display text-lg font-medium tracking-tight text-ink">
          {{ PROFILE.name }}
        </span>
      </a>

      <nav class="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-sm font-semibold text-muted underline-offset-8 transition-colors hover:text-accent hover:underline"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="hidden items-center gap-2.5 lg:flex">
        <button
          type="button"
          class="pixel-btn inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-surface px-2.5 font-pixel text-[10px] text-ink"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Ativar modo fazendinha dia' : 'Ativar modo noite estrelada'"
          :title="isDark ? 'Mudar para Dia' : 'Mudar para Noite'"
          @click="toggleTheme"
        >
          <PixelIcons :name="isDark ? 'sun' : 'moon'" :size="15" />
          <span>{{ isDark ? 'Dia' : 'Noite' }}</span>
        </button>

        <button
          type="button"
          class="pixel-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-surface-subtle px-3 py-2 font-pixel text-[10px] text-ink hover:bg-accent hover:text-[#FFFBF0]"
          @click="handleCopyEmail"
        >
          <Copy class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copiar e-mail</span>
        </button>
      </div>

      <div class="flex items-center gap-2 lg:hidden">
        <button
          type="button"
          class="pixel-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-surface"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Ativar modo fazendinha dia' : 'Ativar modo noite estrelada'"
          @click="toggleTheme"
        >
          <PixelIcons :name="isDark ? 'sun' : 'moon'" :size="16" />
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

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <nav
        v-if="isMobileMenuOpen"
        id="menu-mobile"
        class="border-t-2 border-line bg-surface px-5 py-4 lg:hidden"
        aria-label="Navegação mobile"
      >
        <div class="flex flex-col divide-y divide-line">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="py-3 text-sm font-semibold text-ink transition-colors hover:text-accent"
            @click="closeMobileMenu"
          >
            {{ link.label }}
          </a>
        </div>

        <button
          type="button"
          class="pixel-btn-primary mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-pixel text-[11px]"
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
      </nav>
    </Transition>

    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isMobileMenuOpen"
          class="fixed inset-x-0 top-16 bottom-0 z-30 bg-black/35 backdrop-blur-[1px] lg:hidden"
          aria-hidden="true"
          @click="closeMobileMenu"
        ></div>
      </Transition>
    </Teleport>
  </header>
</template>
