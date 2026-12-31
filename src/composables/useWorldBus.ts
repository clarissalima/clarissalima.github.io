import { ref } from 'vue'

const isPostcardMode = ref(false)
const catReactionText = ref('')
const catReactionNonce = ref(0)
let reactionTimer: ReturnType<typeof setTimeout> | null = null
let canvasExporter: (() => string | null) | null = null

export function useWorldBus() {
  function togglePostcardMode(): void {
    isPostcardMode.value = !isPostcardMode.value
  }

  function exitPostcardMode(): void {
    isPostcardMode.value = false
  }

  function triggerCatReaction(text: string, durationMs = 2400): void {
    catReactionText.value = text
    catReactionNonce.value += 1
    if (reactionTimer) clearTimeout(reactionTimer)
    reactionTimer = setTimeout(() => {
      catReactionText.value = ''
    }, durationMs)
  }

  function registerCanvasExporter(exporter: () => string | null): void {
    canvasExporter = exporter
  }

  function downloadPostcard(): boolean {
    if (!canvasExporter) return false
    const dataUrl = canvasExporter()
    if (!dataUrl) return false
    const link = document.createElement('a')
    link.download = 'clarissa-lima-fazendinha.png'
    link.href = dataUrl
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    return true
  }

  return {
    isPostcardMode,
    catReactionText,
    catReactionNonce,
    togglePostcardMode,
    exitPostcardMode,
    triggerCatReaction,
    registerCanvasExporter,
    downloadPostcard,
  }
}
