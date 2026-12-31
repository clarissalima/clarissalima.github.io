<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Copy, Menu, Moon, Sun, X } from 'lucide-vue-next'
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
  void copyText(PROFILE.email, 'E-mail copiado para a área de transferência!')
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
    class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-paper focus:shadow-lg"
  >
    Pular para o conteúdo principal
  </a>

  <header
    class="sticky top-0 z-40 border-b transition-colors duration-200"
    :class="
      isScrolled
        ? 'border-line bg-paper/92 backdrop-blur-md'
        : 'border-line/70 bg-paper/85 backdrop-blur-sm'
    "
  >
    <!-- Ultra-thin reading progress hairline -->
    <div
      class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-ink/80 transition-transform duration-100"
      :style="{ transform: `scaleX(${scrollProgress.toFixed(4)})` }"
      aria-hidden="true"
    ></div>

    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
      <a
        href="#inicio"
        class="font-display text-lg font-medium tracking-tight text-ink transition-opacity hover:opacity-75"
      >
        {{ PROFILE.name }}
      </a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-sm font-medium text-muted underline-offset-8 transition-colors hover:text-ink hover:underline"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="hidden items-center gap-2.5 md:flex">
        <button
          type="button"
          class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-ink hover:text-ink"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Ativar modo papel claro' : 'Ativar modo leitura noturna'"
          :title="isDark ? 'Modo papel claro' : 'Modo leitura noturna'"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" class="h-4 w-4" aria-hidden="true" />
          <Moon v-else class="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong/80 bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          @click="handleCopyEmail"
        >
          <Copy class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copiar e-mail</span>
        </button>
      </div>

      <div class="flex items-center gap-1.5 md:hidden">
        <button
          type="button"
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-ink hover:text-ink"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Ativar modo papel claro' : 'Ativar modo leitura noturna'"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" class="h-4 w-4" aria-hidden="true" />
          <Moon v-else class="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-transparent text-ink transition-colors hover:border-line hover:bg-surface"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="menu-mobile"
          :aria-label="isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'"
          @click="toggleMobileMenu"
        >
          <X v-if="isMobileMenuOpen" class="h-5 w-5" aria-hidden="true" />
          <Menu v-else class="h-5 w-5" aria-hidden="true" />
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
        class="border-t border-line bg-surface px-5 py-4 md:hidden"
        aria-label="Navegação mobile"
      >
        <div class="flex flex-col divide-y divide-line/70">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="py-3 text-sm font-medium text-ink transition-colors hover:text-accent"
            @click="closeMobileMenu"
          >
            {{ link.label }}
          </a>
        </div>

        <button
          type="button"
          class="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink bg-ink px-4 py-2.5 text-xs font-medium text-paper transition-colors hover:bg-ink/90"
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
          class="fixed inset-x-0 top-16 bottom-0 z-30 bg-ink/25 backdrop-blur-[1px] md:hidden"
          aria-hidden="true"
          @click="closeMobileMenu"
        ></div>
      </Transition>
    </Teleport>
  </header>
</template>
