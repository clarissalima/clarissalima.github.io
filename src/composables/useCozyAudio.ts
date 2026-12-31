import { ref } from 'vue'

const isSoundEnabled = ref(false)
let audioCtx: AudioContext | null = null

function getContext(): AudioContext | null {
  if (!isSoundEnabled.value || typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return null
    audioCtx = new AudioCtx()
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume()
  }
  return audioCtx
}

function playTone(
  freqStart: number,
  freqEnd: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.045,
): void {
  const ctx = getContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freqStart, now)
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(volume, now + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  } catch {
    // Ignore audio context errors on restricted devices
  }
}

export function useCozyAudio() {
  function toggleSound(): void {
    isSoundEnabled.value = !isSoundEnabled.value
    if (isSoundEnabled.value) {
      playTone(520, 660, 0.1, 'triangle', 0.04)
    }
  }

  function playClick(): void {
    playTone(440, 580, 0.06, 'triangle', 0.03)
  }

  function playMeow(): void {
    playTone(620, 880, 0.11, 'sine', 0.045)
    setTimeout(() => playTone(860, 520, 0.16, 'sine', 0.04), 95)
  }

  function playCluck(): void {
    playTone(520, 690, 0.07, 'square', 0.022)
    setTimeout(() => playTone(560, 440, 0.08, 'square', 0.02), 80)
  }

  function playSplash(): void {
    playTone(320, 640, 0.12, 'sine', 0.04)
    setTimeout(() => playTone(480, 290, 0.14, 'triangle', 0.035), 110)
  }

  function playSparkle(): void {
    playTone(784, 1046, 0.14, 'sine', 0.035)
    setTimeout(() => playTone(1046, 1318, 0.18, 'sine', 0.03), 90)
  }

  function playFireCrackle(): void {
    playTone(220, 340, 0.09, 'sawtooth', 0.02)
    setTimeout(() => playTone(380, 260, 0.11, 'triangle', 0.025), 65)
  }

  return {
    isSoundEnabled,
    toggleSound,
    playClick,
    playMeow,
    playCluck,
    playSplash,
    playSparkle,
    playFireCrackle,
  }
}
