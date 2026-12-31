import { ref } from 'vue'

const toastMessage = ref('')
const isToastVisible = ref(false)
let hideTimer: ReturnType<typeof setTimeout> | null = null

function showToast(message: string): void {
  toastMessage.value = message
  isToastVisible.value = true

  if (hideTimer) {
    clearTimeout(hideTimer)
  }

  hideTimer = setTimeout(() => {
    isToastVisible.value = false
  }, 2400)
}

function fallbackCopyText(text: string): boolean {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  } finally {
    document.body.removeChild(textarea)
  }

  return copied
}

export function useClipboard() {
  async function copyText(text: string, successMessage = 'Copiado!'): Promise<void> {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text)
        showToast(successMessage)
        return
      } catch {
        // Fall through to legacy textarea copy
      }
    }

    if (fallbackCopyText(text)) {
      showToast(successMessage)
    } else {
      showToast('Não foi possível copiar automaticamente.')
    }
  }

  return {
    copyText,
    showToast,
    toastMessage,
    isToastVisible,
  }
}
