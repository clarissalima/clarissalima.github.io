import { onBeforeUnmount, onMounted, ref } from 'vue'

export type SectionId = 'inicio' | 'sobre' | 'projetos' | 'experiencia' | 'habilidades' | 'contato'

const SECTION_ORDER: SectionId[] = [
  'inicio',
  'sobre',
  'projetos',
  'experiencia',
  'habilidades',
  'contato',
]

const scrollY = ref(0)
const scrollProgress = ref(0)
const activeSection = ref<SectionId>('inicio')

let subscriberCount = 0
let rafId: number | null = null

function updateMetrics(): void {
  rafId = null
  const currentY = window.scrollY || window.pageYOffset || 0
  scrollY.value = currentY

  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  scrollProgress.value = Math.min(1, Math.max(0, currentY / maxScroll))

  // Determine active section using viewport midline trigger
  const probeY = currentY + window.innerHeight * 0.36
  let current: SectionId = 'inicio'

  for (const id of SECTION_ORDER) {
    const el = document.getElementById(id)
    if (!el) continue
    const top = el.offsetTop
    if (probeY >= top) {
      current = id
    }
  }

  if (scrollProgress.value > 0.9) {
    current = 'contato'
  }

  activeSection.value = current
}

function scheduleUpdate(): void {
  if (rafId !== null) return
  rafId = window.requestAnimationFrame(updateMetrics)
}

export function useScrollProgress() {
  onMounted(() => {
    subscriberCount += 1
    if (subscriberCount === 1) {
      window.addEventListener('scroll', scheduleUpdate, { passive: true })
      window.addEventListener('resize', scheduleUpdate, { passive: true })
    }
    updateMetrics()
  })

  onBeforeUnmount(() => {
    subscriberCount = Math.max(0, subscriberCount - 1)
    if (subscriberCount === 0) {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }
  })

  return {
    scrollY,
    scrollProgress,
    activeSection,
  }
}
