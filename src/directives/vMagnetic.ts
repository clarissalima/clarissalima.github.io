import type { Directive } from 'vue'

interface MagneticState {
  onMove: (event: MouseEvent) => void
  onLeave: () => void
}

const elementState = new WeakMap<HTMLElement, MagneticState>()

function canUseMagnetic(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  const finePointer = window.matchMedia('(pointer: fine)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return finePointer && !reducedMotion
}

export const vMagnetic: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (!canUseMagnetic()) return

    const maxOffset = typeof binding.value === 'number' ? binding.value : 5
    el.style.willChange = 'transform'

    const onMove = (event: MouseEvent): void => {
      const rect = el.getBoundingClientRect()
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
      const offsetX = Math.max(-maxOffset, Math.min(maxOffset, relX * maxOffset))
      const offsetY = Math.max(-maxOffset, Math.min(maxOffset, relY * maxOffset))

      el.style.transition = 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`
    }

    const onLeave = (): void => {
      el.style.transition = 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.transform = 'translate3d(0, 0, 0)'
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    elementState.set(el, { onMove, onLeave })
  },
  unmounted(el) {
    const state = elementState.get(el)
    if (!state) return
    el.removeEventListener('mousemove', state.onMove)
    el.removeEventListener('mouseleave', state.onLeave)
    elementState.delete(el)
  },
}
