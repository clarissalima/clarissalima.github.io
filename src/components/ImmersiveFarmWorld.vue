<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'

const { scrollProgress } = useScrollProgress()
const { isDark } = useTheme()

const canvasRef = ref<HTMLCanvasElement | null>(null)

interface RGB {
  r: number
  g: number
  b: number
}

interface BiomePalette {
  skyTop: RGB
  skyMid: RGB
  skyBot: RGB
  horizon: RGB
  hillFar: RGB
  hillMid: RGB
  groundTop: RGB
  groundBot: RGB
  treeDark: RGB
  treeLight: RGB
  path: RGB
  isNight: number // 0 = day, 1 = night
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '')
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  }
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function lerpColor(a: RGB, b: RGB, t: number): string {
  const r = Math.round(lerp(a.r, b.r, t))
  const g = Math.round(lerp(a.g, b.g, t))
  const bl = Math.round(lerp(a.b, b.b, t))
  return `rgb(${r},${g},${bl})`
}

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return {
    r: lerp(a.r, b.r, t),
    g: lerp(a.g, b.g, t),
    b: lerp(a.b, b.b, t),
  }
}

// 5 Continuous Stardew-inspired Biome Palettes (Day journey 0 -> 1)
const DAY_PALETTES: BiomePalette[] = [
  // 0.00: Fazendinha · Manhã
  {
    skyTop: hexToRgb('#6FA8D2'),
    skyMid: hexToRgb('#93C2E2'),
    skyBot: hexToRgb('#BADAF0'),
    horizon: hexToRgb('#DCEBF2'),
    hillFar: hexToRgb('#7FA682'),
    hillMid: hexToRgb('#5F8C5B'),
    groundTop: hexToRgb('#6CA45A'),
    groundBot: hexToRgb('#4C7843'),
    treeDark: hexToRgb('#3D6938'),
    treeLight: hexToRgb('#639856'),
    path: hexToRgb('#C9A474'),
    isNight: 0,
  },
  // 0.25: Prado Florido
  {
    skyTop: hexToRgb('#74B2C9'),
    skyMid: hexToRgb('#A0D0DC'),
    skyBot: hexToRgb('#C8E5E8'),
    horizon: hexToRgb('#EBF0DD'),
    hillFar: hexToRgb('#84B07A'),
    hillMid: hexToRgb('#629654'),
    groundTop: hexToRgb('#79B05C'),
    groundBot: hexToRgb('#518242'),
    treeDark: hexToRgb('#3E7037'),
    treeLight: hexToRgb('#78B261'),
    path: hexToRgb('#D1B07C'),
    isNight: 0,
  },
  // 0.50: Entardecer Dourado
  {
    skyTop: hexToRgb('#6A5D8F'),
    skyMid: hexToRgb('#C47A6C'),
    skyBot: hexToRgb('#EDA56B'),
    horizon: hexToRgb('#F7D28E'),
    hillFar: hexToRgb('#6D6270'),
    hillMid: hexToRgb('#5D5C4C'),
    groundTop: hexToRgb('#6F7B45'),
    groundBot: hexToRgb('#485431'),
    treeDark: hexToRgb('#3B4A2D'),
    treeLight: hexToRgb('#7B783D'),
    path: hexToRgb('#A87D52'),
    isNight: 0.35,
  },
  // 0.75: Floresta ao Crepúsculo
  {
    skyTop: hexToRgb('#1F2547'),
    skyMid: hexToRgb('#313863'),
    skyBot: hexToRgb('#4F4C7A'),
    horizon: hexToRgb('#7A6082'),
    hillFar: hexToRgb('#2A354C'),
    hillMid: hexToRgb('#22343A'),
    groundTop: hexToRgb('#29463A'),
    groundBot: hexToRgb('#1B3028'),
    treeDark: hexToRgb('#183028'),
    treeLight: hexToRgb('#2A4E3E'),
    path: hexToRgb('#5B4A3E'),
    isNight: 0.85,
  },
  // 1.00: Fogueira sob as Estrelas
  {
    skyTop: hexToRgb('#0E1224'),
    skyMid: hexToRgb('#151B33'),
    skyBot: hexToRgb('#1F2745'),
    horizon: hexToRgb('#2B3557'),
    hillFar: hexToRgb('#172030'),
    hillMid: hexToRgb('#142426'),
    groundTop: hexToRgb('#1B3329'),
    groundBot: hexToRgb('#11211B'),
    treeDark: hexToRgb('#10241C'),
    treeLight: hexToRgb('#1C3C2E'),
    path: hexToRgb('#42362C'),
    isNight: 1,
  },
]

// Night-override palette when user toggles Manual Night Mode
const NIGHT_FORCE_PALETTE: BiomePalette = {
  skyTop: hexToRgb('#0E1224'),
  skyMid: hexToRgb('#151C36'),
  skyBot: hexToRgb('#1F2A4A'),
  horizon: hexToRgb('#2C385C'),
  hillFar: hexToRgb('#182133'),
  hillMid: hexToRgb('#15262B'),
  groundTop: hexToRgb('#1E382D'),
  groundBot: hexToRgb('#12241D'),
  treeDark: hexToRgb('#11261E'),
  treeLight: hexToRgb('#204434'),
  path: hexToRgb('#46382E'),
  isNight: 1,
}

const BIOME_LABELS = [
  { max: 0.22, label: 'Manhã na Fazendinha', dot: '#EBB64B' },
  { max: 0.44, label: 'Prado Florido', dot: '#6DA35C' },
  { max: 0.64, label: 'Entardecer Dourado', dot: '#E38A3B' },
  { max: 0.84, label: 'Floresta ao Crepúsculo', dot: '#8B7EC4' },
  { max: 1.01, label: 'Fogueira sob as Estrelas', dot: '#F4C553' },
]

const currentBiome = computed(() => {
  const p = scrollProgress.value
  return BIOME_LABELS.find((b) => p < b.max) ?? BIOME_LABELS[BIOME_LABELS.length - 1]
})

function samplePalette(p: number, forceNight: boolean): BiomePalette {
  const clamped = Math.max(0, Math.min(1, p))
  const scaled = clamped * (DAY_PALETTES.length - 1)
  const i = Math.min(DAY_PALETTES.length - 2, Math.floor(scaled))
  const t = scaled - i
  const a = DAY_PALETTES[i]
  const b = DAY_PALETTES[i + 1]

  const mixed: BiomePalette = {
    skyTop: lerpRgb(a.skyTop, b.skyTop, t),
    skyMid: lerpRgb(a.skyMid, b.skyMid, t),
    skyBot: lerpRgb(a.skyBot, b.skyBot, t),
    horizon: lerpRgb(a.horizon, b.horizon, t),
    hillFar: lerpRgb(a.hillFar, b.hillFar, t),
    hillMid: lerpRgb(a.hillMid, b.hillMid, t),
    groundTop: lerpRgb(a.groundTop, b.groundTop, t),
    groundBot: lerpRgb(a.groundBot, b.groundBot, t),
    treeDark: lerpRgb(a.treeDark, b.treeDark, t),
    treeLight: lerpRgb(a.treeLight, b.treeLight, t),
    path: lerpRgb(a.path, b.path, t),
    isNight: lerp(a.isNight, b.isNight, t),
  }

  if (!forceNight) return mixed

  const nt = 0.88
  return {
    skyTop: lerpRgb(mixed.skyTop, NIGHT_FORCE_PALETTE.skyTop, nt),
    skyMid: lerpRgb(mixed.skyMid, NIGHT_FORCE_PALETTE.skyMid, nt),
    skyBot: lerpRgb(mixed.skyBot, NIGHT_FORCE_PALETTE.skyBot, nt),
    horizon: lerpRgb(mixed.horizon, NIGHT_FORCE_PALETTE.horizon, nt),
    hillFar: lerpRgb(mixed.hillFar, NIGHT_FORCE_PALETTE.hillFar, nt),
    hillMid: lerpRgb(mixed.hillMid, NIGHT_FORCE_PALETTE.hillMid, nt),
    groundTop: lerpRgb(mixed.groundTop, NIGHT_FORCE_PALETTE.groundTop, nt),
    groundBot: lerpRgb(mixed.groundBot, NIGHT_FORCE_PALETTE.groundBot, nt),
    treeDark: lerpRgb(mixed.treeDark, NIGHT_FORCE_PALETTE.treeDark, nt),
    treeLight: lerpRgb(mixed.treeLight, NIGHT_FORCE_PALETTE.treeLight, nt),
    path: lerpRgb(mixed.path, NIGHT_FORCE_PALETTE.path, nt),
    isNight: 1,
  }
}

// Deterministic pseudo-random stars & fireflies
const STARS = Array.from({ length: 48 }, (_, i) => ({
  x: (i * 73 + 19) % 1000 / 1000,
  y: ((i * 41 + 7) % 100) / 100 * 0.56,
  big: i % 5 === 0,
  phase: i * 1.3,
}))

const FIREFLIES = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 113 + 31) % 1000 / 1000,
  y: 0.58 + ((i * 37) % 100) / 100 * 0.34,
  phase: i * 0.9,
}))

const FLOWERS = Array.from({ length: 34 }, (_, i) => ({
  x: (i * 59 + 11) % 860,
  yOffset: (i * 13) % 12,
  color: i % 3 === 0 ? '#E87A7A' : i % 3 === 1 ? '#F4C553' : '#FAF6EC',
}))

let rafId: number | null = null
let smoothedProgress = 0
let mouseX = 0
let mouseY = 0
let smoothedMouseX = 0
let smoothedMouseY = 0
let virtualW = 320
const VIRTUAL_H = 180
let reducedMotion = false
let startTime = 0

function rgbCss(c: RGB): string {
  return `rgb(${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)})`
}

function drawOakTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  hasApples = false,
): void {
  const trunk = pal.isNight > 0.5 ? '#3D2E25' : '#7A5230'
  ctx.fillStyle = trunk
  ctx.fillRect(x + 9, groundY - 14, 4, 15)
  ctx.fillStyle = rgbCss(pal.treeDark)
  ctx.fillRect(x, groundY - 26, 22, 13)
  ctx.fillStyle = rgbCss(pal.treeLight)
  ctx.fillRect(x + 3, groundY - 32, 16, 10)
  ctx.fillRect(x + 5, groundY - 35, 10, 4)
  if (hasApples && pal.isNight < 0.7) {
    ctx.fillStyle = '#D9534F'
    ctx.fillRect(x + 5, groundY - 23, 2, 2)
    ctx.fillRect(x + 15, groundY - 21, 2, 2)
    ctx.fillRect(x + 11, groundY - 28, 2, 2)
  }
}

function drawPineTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  tall = false,
): void {
  const h = tall ? 12 : 0
  ctx.fillStyle = pal.isNight > 0.5 ? '#34261E' : '#6E4A2C'
  ctx.fillRect(x + 8, groundY - 10, 4, 11)
  ctx.fillStyle = rgbCss(pal.treeDark)
  ctx.fillRect(x, groundY - 16 - h * 0.2, 20, 7)
  ctx.fillRect(x + 2, groundY - 23 - h * 0.4, 16, 8)
  ctx.fillStyle = rgbCss(pal.treeLight)
  ctx.fillRect(x + 4, groundY - 29 - h * 0.6, 12, 7)
  ctx.fillRect(x + 7, groundY - 35 - h * 0.8, 6, 7)
  ctx.fillRect(x + 9, groundY - 39 - h * 0.9, 2, 5)
}

function drawFarmhouse(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  time: number,
): void {
  const isLit = pal.isNight > 0.35
  // Chimney
  ctx.fillStyle = isLit ? '#4E3C39' : '#8C5E4D'
  ctx.fillRect(x + 44, groundY - 40, 6, 14)
  ctx.fillStyle = isLit ? '#68514C' : '#A6725E'
  ctx.fillRect(x + 43, groundY - 42, 8, 2)

  // Smoke puffs
  for (let s = 0; s < 3; s++) {
    const cycle = (time * 0.35 + s * 0.33) % 1
    const sx = Math.round(x + 46 + cycle * 9 + Math.sin(cycle * 6) * 1.5)
    const sy = Math.round(groundY - 45 - cycle * 18)
    const alpha = (1 - cycle) * 0.65
    ctx.fillStyle = isLit
      ? `rgba(170,180,205,${alpha.toFixed(2)})`
      : `rgba(250,246,236,${alpha.toFixed(2)})`
    const sz = cycle < 0.5 ? 3 : 4
    ctx.fillRect(sx, sy, sz, sz)
  }

  // Walls
  ctx.fillStyle = isLit ? '#52443C' : '#E8D5B5'
  ctx.fillRect(x + 6, groundY - 24, 52, 24)
  ctx.fillStyle = isLit ? '#3E332C' : '#C9B18A'
  ctx.fillRect(x + 6, groundY - 24, 52, 2)
  ctx.fillRect(x + 6, groundY - 15, 52, 1)
  ctx.fillRect(x + 6, groundY - 7, 52, 1)

  // Terracotta pitched roof
  ctx.fillStyle = isLit ? '#6E3730' : '#A64B3C'
  ctx.fillRect(x, groundY - 27, 64, 4)
  ctx.fillStyle = isLit ? '#804138' : '#BC5948'
  ctx.fillRect(x + 4, groundY - 31, 56, 4)
  ctx.fillStyle = isLit ? '#914B41' : '#C96655'
  ctx.fillRect(x + 10, groundY - 35, 44, 4)
  ctx.fillRect(x + 18, groundY - 38, 28, 3)
  ctx.fillStyle = isLit ? '#4A2420' : '#7D362A'
  ctx.fillRect(x, groundY - 24, 64, 2)

  // Door
  ctx.fillStyle = isLit ? '#3D281C' : '#7A4F2B'
  ctx.fillRect(x + 27, groundY - 14, 10, 14)
  ctx.fillStyle = isLit ? '#5A3C2A' : '#966338'
  ctx.fillRect(x + 29, groundY - 12, 6, 12)
  ctx.fillStyle = '#E3B144'
  ctx.fillRect(x + 33, groundY - 7, 2, 2)

  // Glowing windows
  const winColor = isLit ? '#F7CB59' : '#A6D2E6'
  const frameColor = isLit ? '#3E332C' : '#7A4F2B'
  for (const wx of [x + 12, x + 42]) {
    ctx.fillStyle = frameColor
    ctx.fillRect(wx, groundY - 18, 10, 8)
    ctx.fillStyle = winColor
    ctx.fillRect(wx + 1, groundY - 17, 8, 6)
    ctx.fillStyle = isLit ? '#D69A2D' : '#7A4F2B'
    ctx.fillRect(wx + 4, groundY - 17, 2, 6)
    ctx.fillRect(wx + 1, groundY - 15, 8, 2)
    if (isLit) {
      ctx.fillStyle = 'rgba(247,203,89,0.2)'
      ctx.fillRect(wx - 2, groundY - 1, 14, 4)
    }
  }
}

function drawWindmill(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  time: number,
): void {
  const isLit = pal.isNight > 0.4
  // Tower
  ctx.fillStyle = isLit ? '#4E433B' : '#DEC8A6'
  ctx.fillRect(x + 4, groundY - 34, 16, 34)
  ctx.fillRect(x + 6, groundY - 40, 12, 6)
  ctx.fillStyle = isLit ? '#6E3730' : '#A64B3C'
  ctx.fillRect(x + 4, groundY - 44, 16, 4)
  ctx.fillRect(x + 7, groundY - 47, 10, 3)

  // Little doorway
  ctx.fillStyle = isLit ? '#3B281E' : '#7A4F2B'
  ctx.fillRect(x + 9, groundY - 10, 6, 10)

  // Rotating pixel sails
  const cx = x + 12
  const cy = groundY - 35
  const angle = reducedMotion ? 0.5 : time * 0.65
  for (let b = 0; b < 4; b++) {
    const a = angle + b * (Math.PI / 2)
    for (let step = 2; step <= 18; step += 2) {
      const bx = Math.round(cx + Math.cos(a) * step)
      const by = Math.round(cy + Math.sin(a) * step)
      ctx.fillStyle = isLit ? '#8E795E' : '#7A5230'
      ctx.fillRect(bx, by, 2, 2)
      if (step >= 6) {
        const px = Math.round(bx - Math.sin(a) * 3)
        const py = Math.round(by + Math.cos(a) * 3)
        ctx.fillStyle = isLit ? '#B8AE9A' : '#FAF6EC'
        ctx.fillRect(px, py, 3, 3)
      }
    }
  }
  ctx.fillStyle = '#E3B144'
  ctx.fillRect(cx - 1, cy - 1, 3, 3)
}

function drawBarn(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
): void {
  const isLit = pal.isNight > 0.35
  ctx.fillStyle = isLit ? '#5E2D27' : '#A64B3C'
  ctx.fillRect(x + 4, groundY - 26, 48, 26)
  ctx.fillStyle = isLit ? '#47211C' : '#7D362A'
  ctx.fillRect(x, groundY - 28, 56, 3)
  ctx.fillRect(x + 4, groundY - 33, 48, 5)
  ctx.fillRect(x + 12, groundY - 37, 32, 4)

  // Cream cross-braced barn doors
  ctx.fillStyle = isLit ? '#705847' : '#8C5E3B'
  ctx.fillRect(x + 18, groundY - 16, 20, 16)
  ctx.fillStyle = isLit ? '#C9BFA8' : '#FAF6EC'
  ctx.fillRect(x + 18, groundY - 16, 20, 1)
  ctx.fillRect(x + 18, groundY - 16, 1, 16)
  ctx.fillRect(x + 37, groundY - 16, 1, 16)
  ctx.fillRect(x + 27, groundY - 16, 2, 16)

  // Glowing hanging lantern above barn door
  ctx.fillStyle = '#F7CB59'
  ctx.fillRect(x + 27, groundY - 21, 2, 3)
  if (isLit) {
    ctx.fillStyle = 'rgba(247,203,89,0.22)'
    ctx.fillRect(x + 22, groundY - 25, 12, 11)
  }

  // Hay bales beside barn
  ctx.fillStyle = isLit ? '#8A733A' : '#D9AD45'
  ctx.fillRect(x + 56, groundY - 7, 10, 7)
  ctx.fillStyle = isLit ? '#6E5A2C' : '#B5892F'
  ctx.fillRect(x + 56, groundY - 4, 10, 1)
}

function drawLampPost(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  time: number,
): void {
  ctx.fillStyle = '#3B2C20'
  ctx.fillRect(x + 2, groundY - 22, 2, 22)
  ctx.fillRect(x + 2, groundY - 22, 6, 2)
  const pulse = reducedMotion ? 1 : 0.85 + Math.sin(time * 3 + x) * 0.15
  if (pal.isNight > 0.25) {
    ctx.fillStyle = `rgba(247,203,89,${(0.18 * pulse * pal.isNight).toFixed(2)})`
    ctx.fillRect(x + 1, groundY - 25, 13, 13)
    ctx.fillStyle = `rgba(247,203,89,${(0.35 * pulse * pal.isNight).toFixed(2)})`
    ctx.fillRect(x + 4, groundY - 22, 7, 7)
  }
  ctx.fillStyle = pal.isNight > 0.25 ? '#FFE590' : '#C9C2B2'
  ctx.fillRect(x + 6, groundY - 20, 3, 4)
}

function drawCampfire(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time: number,
): void {
  // Warm radial pixel glow on ground
  const flick = reducedMotion ? 0 : Math.floor(time * 8) % 3
  ctx.fillStyle = 'rgba(244,170,66,0.16)'
  ctx.fillRect(x - 16 - flick, groundY - 12, 44 + flick * 2, 16)
  ctx.fillStyle = 'rgba(244,170,66,0.28)'
  ctx.fillRect(x - 8, groundY - 8, 28, 12)

  // Stones & crossed logs
  ctx.fillStyle = '#6B6E7D'
  ctx.fillRect(x - 2, groundY - 1, 16, 3)
  ctx.fillStyle = '#5C3A22'
  ctx.fillRect(x, groundY - 3, 12, 3)
  ctx.fillStyle = '#3E2616'
  ctx.fillRect(x + 2, groundY - 2, 8, 2)

  // Animated pixel flames
  const fh = reducedMotion ? 1 : (Math.floor(time * 7) % 2 === 0 ? 1 : 2)
  ctx.fillStyle = '#D95D2B'
  ctx.fillRect(x + 1, groundY - 8 - fh, 10, 6 + fh)
  ctx.fillRect(x + 3, groundY - 11 - fh, 6, 4)
  ctx.fillStyle = '#F29F38'
  ctx.fillRect(x + 3, groundY - 7 - fh, 6, 5 + fh)
  ctx.fillRect(x + 4, groundY - 10, 4, 3)
  ctx.fillStyle = '#FFF0B0'
  ctx.fillRect(x + 4, groundY - 5, 4, 3)

  // Rising sparks
  if (!reducedMotion) {
    for (let s = 0; s < 4; s++) {
      const cycle = (time * 0.65 + s * 0.25) % 1
      const sx = Math.round(x + 4 + Math.sin(cycle * 9 + s * 2) * 5)
      const sy = Math.round(groundY - 12 - cycle * 24)
      ctx.fillStyle = `rgba(255,220,120,${(1 - cycle).toFixed(2)})`
      ctx.fillRect(sx, sy, 1, 1)
    }
  }

  // Cozy log bench right beside campfire
  ctx.fillStyle = '#634124'
  ctx.fillRect(x + 22, groundY - 4, 16, 4)
  ctx.fillStyle = '#8C5B32'
  ctx.fillRect(x + 22, groundY - 4, 16, 2)
}

function render(now: number): void {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dt = Math.min(0.05, (now - startTime) / 1000)
  startTime = now
  const elapsed = now / 1000

  // Smooth inertia toward actual scroll & mouse
  const targetP = scrollProgress.value
  smoothedProgress = reducedMotion ? targetP : lerp(smoothedProgress, targetP, Math.min(1, dt * 6.5))
  smoothedMouseX = reducedMotion ? 0 : lerp(smoothedMouseX, mouseX, Math.min(1, dt * 5))
  smoothedMouseY = reducedMotion ? 0 : lerp(smoothedMouseY, mouseY, Math.min(1, dt * 5))

  const w = virtualW
  const h = VIRTUAL_H
  const groundY = h - 30
  const pal = samplePalette(smoothedProgress, isDark.value)

  ctx.imageSmoothingEnabled = false

  // 1. Layered 16-bit Sky Bands (no blurry gradients)
  ctx.fillStyle = rgbCss(pal.skyTop)
  ctx.fillRect(0, 0, w, 46)
  ctx.fillStyle = rgbCss(pal.skyMid)
  ctx.fillRect(0, 46, w, 42)
  ctx.fillStyle = rgbCss(pal.skyBot)
  ctx.fillRect(0, 88, w, 34)
  ctx.fillStyle = rgbCss(pal.horizon)
  ctx.fillRect(0, 122, w, h - 122)

  // 2. Stars (fade in smoothly at dusk/night)
  if (pal.isNight > 0.15) {
    const baseAlpha = Math.min(1, (pal.isNight - 0.15) / 0.7)
    for (const star of STARS) {
      const twinkle = reducedMotion ? 0.85 : 0.45 + 0.55 * Math.abs(Math.sin(elapsed * 1.6 + star.phase))
      ctx.fillStyle = `rgba(255,244,200,${(baseAlpha * twinkle).toFixed(2)})`
      const sx = Math.round(star.x * w)
      const sy = Math.round(star.y * h)
      const sz = star.big ? 2 : 1
      ctx.fillRect(sx, sy, sz, sz)
    }

    // Occasional shooting star in deep night
    if (!reducedMotion && pal.isNight > 0.75) {
      const sc = (elapsed * 0.14) % 1
      if (sc < 0.12) {
        const st = sc / 0.12
        const sx = Math.round(w * 0.25 + st * 95)
        const sy = Math.round(14 + st * 36)
        ctx.fillStyle = 'rgba(255,248,220,0.9)'
        ctx.fillRect(sx, sy, 3, 1)
        ctx.fillStyle = 'rgba(255,248,220,0.45)'
        ctx.fillRect(sx - 5, sy - 2, 4, 1)
      }
    }
  }

  // 3. Sun (arcs down from open upper-right sky so it NEVER sits behind the Hero text!) / Crescent Moon
  const sunX = Math.round(w * 0.72 - smoothedProgress * (w * 0.18) + smoothedMouseX * 0.4)
  if (pal.isNight < 0.65) {
    const sunY = Math.round(30 + smoothedProgress * 78)
    const sunColor = smoothedProgress > 0.35 ? '#F5A25D' : '#F2CA52'
    ctx.fillStyle = sunColor
    ctx.fillRect(sunX - 7, sunY - 5, 14, 10)
    ctx.fillRect(sunX - 5, sunY - 7, 10, 14)
    ctx.fillStyle = '#FFF2C0'
    ctx.fillRect(sunX - 4, sunY - 4, 8, 8)
  }
  if (pal.isNight > 0.2) {
    const moonX = Math.round(w * 0.78 - smoothedProgress * (w * 0.16) + smoothedMouseX * 0.35)
    const moonY = Math.round(44 - Math.min(1, pal.isNight) * 20)
    ctx.fillStyle = '#F4C553'
    ctx.fillRect(moonX - 5, moonY - 7, 10, 14)
    ctx.fillRect(moonX - 7, moonY - 5, 14, 10)
    ctx.fillStyle = rgbCss(pal.skyTop)
    ctx.fillRect(moonX - 1, moonY - 6, 8, 10)
    ctx.fillStyle = '#FFF3C4'
    ctx.fillRect(moonX - 5, moonY - 3, 2, 2)
  }

  // 4. Drifting Pixel Clouds (fade subtly at deep night)
  const cloudAlpha = lerp(0.95, 0.2, pal.isNight)
  ctx.fillStyle = `rgba(250,246,236,${cloudAlpha.toFixed(2)})`
  for (let c = 0; c < 4; c++) {
    const drift = reducedMotion ? 0 : elapsed * (2.5 + c * 0.8)
    const cx = Math.round(((c * 130 + drift - smoothedProgress * 60) % (w + 90) + (w + 90)) % (w + 90) - 45)
    const cy = 22 + (c % 2) * 18 + Math.round(smoothedMouseY * 0.3)
    ctx.fillRect(cx, cy + 4, 28, 5)
    ctx.fillRect(cx + 4, cy, 18, 4)
    ctx.fillRect(cx + 9, cy - 2, 8, 2)
  }

  // 5. Distant Parallax Hills (slow pan)
  const farOffset = Math.round(smoothedProgress * 90 + smoothedMouseX * 0.8)
  ctx.fillStyle = rgbCss(pal.hillFar)
  for (let hx = -60; hx < w + 80; hx += 64) {
    const px = hx - (farOffset % 64)
    ctx.fillRect(px, groundY - 24, 64, 30)
    ctx.fillRect(px + 10, groundY - 32, 42, 8)
    ctx.fillRect(px + 20, groundY - 38, 22, 6)
  }

  // Mid hills (medium pan)
  const midOffset = Math.round(smoothedProgress * 170 + smoothedMouseX * 1.4)
  ctx.fillStyle = rgbCss(pal.hillMid)
  for (let hx = -80; hx < w + 90; hx += 76) {
    const px = hx - (midOffset % 76)
    ctx.fillRect(px, groundY - 14, 76, 20)
    ctx.fillRect(px + 14, groundY - 20, 46, 6)
  }

  // 6. Ground layers
  ctx.fillStyle = rgbCss(pal.groundTop)
  ctx.fillRect(0, groundY, w, 6)
  ctx.fillStyle = rgbCss(pal.groundBot)
  ctx.fillRect(0, groundY + 6, w, h - (groundY + 6))

  // 7. Continuous Horizontal World Landmarks (pan across 5 biomes as you scroll!)
  const worldSpan = 860
  const camX = Math.round(smoothedProgress * worldSpan + smoothedMouseX * 2)

  // Soft dirt road running through the meadow & farm
  ctx.fillStyle = rgbCss(pal.path)
  ctx.fillRect(0, groundY + 9, w, 5)
  ctx.fillStyle = 'rgba(0,0,0,0.08)'
  ctx.fillRect(0, groundY + 14, w, 1)

  // Wildflowers sprinkled across the ground
  for (const fl of FLOWERS) {
    const fx = Math.round(fl.x - camX * 0.9)
    if (fx < -4 || fx > w + 4) continue
    ctx.fillStyle = fl.color
    ctx.fillRect(fx, groundY + 1 + (fl.yOffset % 6), 2, 2)
  }

  // Biome 1 (0%): Cozy Farmhouse, Windmill, Fence, Pumpkins
  const farmX = Math.round(w * 0.56 - camX)
  if (farmX > -120 && farmX < w + 80) {
    drawOakTree(ctx, farmX - 78, groundY, pal, true)
    drawWindmill(ctx, farmX - 36, groundY, pal, elapsed)
    drawFarmhouse(ctx, farmX, groundY, pal, elapsed)
    // Wooden fence & pumpkin patch right in front
    ctx.fillStyle = pal.isNight > 0.5 ? '#594534' : '#9E7446'
    for (let f = -12; f < 56; f += 14) {
      ctx.fillRect(farmX + f, groundY - 6, 3, 9)
    }
    ctx.fillRect(farmX - 12, groundY - 4, 59, 2)
    // Pumpkins
    ctx.fillStyle = '#D97A2B'
    ctx.fillRect(farmX + 68, groundY + 1, 6, 5)
    ctx.fillRect(farmX + 78, groundY + 2, 5, 4)
    ctx.fillStyle = '#4E7A45'
    ctx.fillRect(farmX + 70, groundY, 2, 1)
    ctx.fillRect(farmX + 80, groundY + 1, 1, 1)
  }

  // Biome 2 (25%): Meadow with apple trees & wooden signpost
  const meadowX = Math.round(w * 0.56 + 240 - camX)
  if (meadowX > -120 && meadowX < w + 120) {
    drawOakTree(ctx, meadowX - 30, groundY, pal, true)
    drawOakTree(ctx, meadowX + 26, groundY, pal, true)
    // Trail signpost
    ctx.fillStyle = pal.isNight > 0.5 ? '#4A392B' : '#7A5230'
    ctx.fillRect(meadowX + 4, groundY - 14, 3, 14)
    ctx.fillStyle = pal.isNight > 0.5 ? '#6B523E' : '#A67847'
    ctx.fillRect(meadowX - 2, groundY - 13, 14, 6)
    ctx.fillStyle = '#FAF6EC'
    ctx.fillRect(meadowX, groundY - 11, 10, 1)
  }

  // Biome 3 (50%): Golden Sunset Barn & Hay Bales
  const barnX = Math.round(w * 0.56 + 440 - camX)
  if (barnX > -120 && barnX < w + 120) {
    drawPineTree(ctx, barnX - 34, groundY, pal, false)
    drawBarn(ctx, barnX, groundY, pal)
    drawOakTree(ctx, barnX + 78, groundY, pal, false)
  }

  // Biome 4 (75%): Twilight Pine Forest & Glowing Lamp Posts
  const forestX = Math.round(w * 0.56 + 660 - camX)
  if (forestX > -140 && forestX < w + 160) {
    drawPineTree(ctx, forestX - 42, groundY, pal, true)
    drawLampPost(ctx, forestX - 10, groundY, pal, elapsed)
    drawPineTree(ctx, forestX + 18, groundY, pal, false)
    drawPineTree(ctx, forestX + 52, groundY, pal, true)
    drawLampPost(ctx, forestX + 86, groundY, pal, elapsed)
  }

  // Biome 5 (100%): Starlit Campfire under the moon!
  const campX = Math.round(w * 0.5 - (camX - worldSpan) * 0.85)
  if (campX > -80 && campX < w + 100 && smoothedProgress > 0.72) {
    drawPineTree(ctx, campX - 62, groundY, pal, true)
    drawPineTree(ctx, campX + 52, groundY, pal, false)
    drawCampfire(ctx, campX - 6, groundY + 3, elapsed)
  }

  // 8. Ambient creatures: Sunset birds (mid) & Fireflies (dusk/night)
  if (!reducedMotion && smoothedProgress > 0.32 && smoothedProgress < 0.7 && pal.isNight < 0.65) {
    ctx.fillStyle = '#3B2C2E'
    for (let b = 0; b < 3; b++) {
      const bx = Math.round(((elapsed * 16 + b * 48) % (w + 40)) - 20)
      const by = 48 + b * 9 + Math.round(Math.sin(elapsed * 4 + b) * 2)
      const wing = Math.floor(elapsed * 6 + b) % 2 === 0 ? -1 : 1
      ctx.fillRect(bx, by, 2, 1)
      ctx.fillRect(bx - 2, by + wing, 2, 1)
      ctx.fillRect(bx + 2, by + wing, 2, 1)
    }
  }

  if (pal.isNight > 0.35) {
    const ffBase = Math.min(1, (pal.isNight - 0.35) / 0.5)
    for (const ff of FIREFLIES) {
      const fx = Math.round(ff.x * w + (reducedMotion ? 0 : Math.sin(elapsed * 1.4 + ff.phase) * 6))
      const fy = Math.round(ff.y * h + (reducedMotion ? 0 : Math.cos(elapsed * 1.1 + ff.phase) * 4))
      const pulse = reducedMotion ? 0.75 : 0.3 + 0.7 * Math.abs(Math.sin(elapsed * 2.2 + ff.phase))
      ctx.fillStyle = `rgba(247,218,98,${(ffBase * pulse).toFixed(2)})`
      ctx.fillRect(fx, fy, 2, 2)
    }
  }

  if (!reducedMotion) {
    rafId = window.requestAnimationFrame(render)
  }
}

function resizeCanvas(): void {
  const canvas = canvasRef.value
  if (!canvas) return
  const vw = window.innerWidth
  const vh = Math.max(1, window.innerHeight)
  virtualW = Math.max(104, Math.min(480, Math.round((VIRTUAL_H * vw) / vh)))
  canvas.width = virtualW
  canvas.height = VIRTUAL_H
  if (reducedMotion) {
    render(performance.now())
  }
}

function onMouseMove(event: MouseEvent): void {
  if (reducedMotion) return
  mouseX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 6
  mouseY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 4
}

function onScrollForReducedMotion(): void {
  if (reducedMotion) {
    render(performance.now())
  }
}

onMounted(() => {
  reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  smoothedProgress = scrollProgress.value
  startTime = performance.now()
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas, { passive: true })
  window.addEventListener('mousemove', onMouseMove, { passive: true })
  if (reducedMotion) {
    window.addEventListener('scroll', onScrollForReducedMotion, { passive: true })
  }
  rafId = window.requestAnimationFrame(render)
})

onBeforeUnmount(() => {
  if (rafId !== null) window.cancelAnimationFrame(rafId)
  window.removeEventListener('resize', resizeCanvas)
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('scroll', onScrollForReducedMotion)
})
</script>

<template>
  <!-- Fullscreen living 16-bit Stardew world reacting smoothly to scroll! -->
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 h-full w-full"
    style="image-rendering: pixelated; image-rendering: crisp-edges;"
  ></canvas>

  <!-- Subtle bottom-left biome HUD pill (lifts cleanly above footer at bottom of page!) -->
  <div
    aria-hidden="true"
    class="pixel-panel pointer-events-none fixed left-4 z-30 hidden items-center gap-2 px-3 py-1.5 transition-[bottom] duration-200 sm:inline-flex"
    :class="scrollProgress > 0.9 ? 'bottom-24' : 'bottom-4'"
  >
    <span
      class="inline-block h-2.5 w-2.5 shrink-0 border border-ink/40"
      :style="{ backgroundColor: isDark ? '#F4C553' : currentBiome.dot }"
    ></span>
    <span class="font-pixel text-[9px] tracking-wide text-ink uppercase">
      {{ isDark ? 'Noite Estrelada' : currentBiome.label }}
    </span>
  </div>
</template>
