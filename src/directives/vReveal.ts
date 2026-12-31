import type { Directive } from 'vue'

let sharedObserver: IntersectionObserver | null = null

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getObserver(): IntersectionObserver {
  if (sharedObserver) return sharedObserver

  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          el.classList.add('reveal-visible')
          sharedObserver?.unobserve(el)
        }
      }
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -32px 0px',
    },
  )

  return sharedObserver
}

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      el.classList.add('reveal-visible')
      return
    }

    const delayMs = typeof binding.value === 'number' ? binding.value : 0
    if (delayMs > 0) {
      el.style.transitionDelay = `${delayMs}ms`
    }

    el.classList.add('reveal-hidden')
    if (binding.modifiers.line) {
      el.classList.add('reveal-line')
    }

    getObserver().observe(el)
  },
  unmounted(el) {
    sharedObserver?.unobserve(el)
  },
}
