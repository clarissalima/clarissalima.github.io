<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'
import { useWorldBus } from '@/composables/useWorldBus'
import { useCozyAudio } from '@/composables/useCozyAudio'
import {
  hexToRgb,
  lerp,
  lerpRgb,
  mulberry32,
  rgbCss,
  type RGB,
} from '@/pixelart/palettes'
import {
  drawCampfireScene,
  drawHoverReticle,
  drawStardewChicken,
  drawStardropConstellation,
  fillPixelOval,
} from '@/pixelart/sprites'
import {
  type InteractiveHitbox,
  WorldInteractionEngine,
} from '@/pixelart/interactions'
import {
  type BakedValleyLayers,
  bakeValleyWorld,
  FAR_W,
  FORE_W,
  MAIN_W,
  MID_W,
  VALLEY_H,
} from '@/pixelart/valleyPainter'

const { scrollProgress } = useScrollProgress()
const { isDark } = useTheme()
const { triggerCatReaction, registerCanvasExporter } = useWorldBus()
const { playCluck, playSplash, playSparkle, playFireCrackle } = useCozyAudio()

const canvasRef = ref<HTMLCanvasElement | null>(null)

const VIRTUAL_H = VALLEY_H
let virtualW = 480
let rafId: number | null = null
let smoothedProgress = 0
let mouseX = 0
let mouseY = 0
let smoothedMouseX = 0
let smoothedMouseY = 0
let pointerVirtualX = -999
let pointerVirtualY = -999
let pointerOverUi = true
let windmillAngle = 0.55
let reducedMotion = false
let startTime = 0

let dayValley: BakedValleyLayers | null = null
let nightValley: BakedValleyLayers | null = null

const interactions = new WorldInteractionEngine()
let activeHitboxes: InteractiveHitbox[] = []
let hoveredHitbox: InteractiveHitbox | null = null

// Warm apricot-gold reference sky -> coral sunset -> indigo twilight -> starry night
interface SkyBandSet {
  b0: RGB
  b1: RGB
  b2: RGB
  b3: RGB
  streak: RGB
  cloudTop: RGB
  cloudShd: RGB
  isNight: number
}

const SKY_STOPS: SkyBandSet[] = [
  // 0.00 — Warm Apricot-Gold Reference Sky (Fazendinha Manhã)
  {
    b0: hexToRgb('#EDA15C'),
    b1: hexToRgb('#F5BC76'),
    b2: hexToRgb('#FAD69A'),
    b3: hexToRgb('#FDECC6'),
    streak: hexToRgb('#FFF7E4'),
    cloudTop: hexToRgb('#FFFDF4'),
    cloudShd: hexToRgb('#B4D4D9'),
    isNight: 0,
  },
  // 0.24 — Crisp Sunlit Meadow Morning (Prado & Riacho)
  {
    b0: hexToRgb('#6EB1D4'),
    b1: hexToRgb('#96CAE2'),
    b2: hexToRgb('#C2E2EB'),
    b3: hexToRgb('#EDF2D8'),
    streak: hexToRgb('#FFFDF4'),
    cloudTop: hexToRgb('#FFFDF5'),
    cloudShd: hexToRgb('#B5D4DF'),
    isNight: 0,
  },
  // 0.48 — Deep Golden-Coral Sunset (Entardecer no Celeiro)
  {
    b0: hexToRgb('#78538A'),
    b1: hexToRgb('#C76B68'),
    b2: hexToRgb('#F09B5E'),
    b3: hexToRgb('#FAD48C'),
    streak: hexToRgb('#FFEAC0'),
    cloudTop: hexToRgb('#FDE4AE'),
    cloudShd: hexToRgb('#BC7C85'),
    isNight: 0.28,
  },
  // 0.72 — Deep Indigo Twilight (Floresta das Lanternas)
  {
    b0: hexToRgb('#1A1E40'),
    b1: hexToRgb('#2A305E'),
    b2: hexToRgb('#474275'),
    b3: hexToRgb('#75597D'),
    streak: hexToRgb('#9A7CA3'),
    cloudTop: hexToRgb('#7E719C'),
    cloudShd: hexToRgb('#3F3D66'),
    isNight: 0.85,
  },
  // 1.00 — Deep Starry Night (Fogueira sob as Estrelas)
  {
    b0: hexToRgb('#0D1126'),
    b1: hexToRgb('#141A36'),
    b2: hexToRgb('#1E274A'),
    b3: hexToRgb('#2C3760'),
    streak: hexToRgb('#3C4A78'),
    cloudTop: hexToRgb('#3A476E'),
    cloudShd: hexToRgb('#202845'),
    isNight: 1,
  },
]

function sampleSky(p: number, forceNight: boolean): SkyBandSet {
  if (forceNight) return SKY_STOPS[4]
  const c = Math.max(0, Math.min(1, p))
  const scaled = c * (SKY_STOPS.length - 1)
  const i = Math.min(SKY_STOPS.length - 2, Math.floor(scaled))
  const t = scaled - i
  const a = SKY_STOPS[i]
  const b = SKY_STOPS[i + 1]
  return {
    b0: lerpRgb(a.b0, b.b0, t),
    b1: lerpRgb(a.b1, b.b1, t),
    b2: lerpRgb(a.b2, b.b2, t),
    b3: lerpRgb(a.b3, b.b3, t),
    streak: lerpRgb(a.streak, b.streak, t),
    cloudTop: lerpRgb(a.cloudTop, b.cloudTop, t),
    cloudShd: lerpRgb(a.cloudShd, b.cloudShd, t),
    isNight: lerp(a.isNight, b.isNight, t),
  }
}

/** Piecewise camera X ensuring each station's landmark sits cleanly in the OPEN opposite half! */
function sampleCamX(p: number, w: number, isNarrow: boolean): number {
  const maxCam = Math.max(0, MAIN_W - w)
  const stops: Array<[number, number]> = isNarrow
    ? [
        [0.0, 325 - w * 0.55],
        [0.2, 650 - w * 0.5],
        [0.42, 935 - w * 0.52],
        [0.62, 1255 - w * 0.5],
        [0.82, 1595 - w * 0.52],
        [1.0, 1768 - w * 0.5],
      ]
    : [
        [0.0, 330 - w * 0.68],
        [0.2, 650 - w * 0.28],
        [0.42, 935 - w * 0.68],
        [0.62, 1255 - w * 0.28],
        [0.82, 1595 - w * 0.68],
        [1.0, 1768 - w * 0.5],
      ]

  const c = Math.max(0, Math.min(1, p))
  for (let i = 0; i < stops.length - 1; i++) {
    const [p0, x0] = stops[i]
    const [p1, x1] = stops[i + 1]
    if (c <= p1) {
      const t = (c - p0) / Math.max(0.0001, p1 - p0)
      // Smoothstep easing between station camera anchors
      const st = t * t * (3 - 2 * t)
      return Math.max(0, Math.min(maxCam, lerp(x0, x1, st)))
    }
  }
  return Math.max(0, Math.min(maxCam, stops[stops.length - 1][1]))
}

// Seeded deterministic particles (pixelcore Law #10)
const rng = mulberry32(4219)

const STARS = Array.from({ length: 76 }, () => ({
  x: rng(),
  y: rng() * 0.42,
  big: rng() > 0.82,
  phase: rng() * Math.PI * 2,
}))

const FIREFLIES = Array.from({ length: 28 }, () => ({
  x: rng(),
  y: 0.44 + rng() * 0.46,
  phase: rng() * Math.PI * 2,
}))

const BUTTERFLIES = Array.from({ length: 7 }, (_, i) => ({
  baseX: 160 + i * 140 + Math.floor(rng() * 40),
  baseY: 146 + Math.floor(rng() * 54),
  color: i % 2 === 0 ? '#FAD264' : '#F49EB4',
  phase: rng() * Math.PI * 2,
}))

function isTargetInsideUi(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  return Boolean(
    target.closest(
      '.station-panel, .station-panel-wide, .station-panel-contact, header, footer, aside, [role="dialog"], button, a, input, textarea, [data-ui-block]',
    ),
  )
}

function findHitbox(vx: number, vy: number): InteractiveHitbox | null {
  for (let i = activeHitboxes.length - 1; i >= 0; i--) {
    const box = activeHitboxes[i]
    if (vx >= box.x && vx <= box.x + box.w && vy >= box.y && vy <= box.y + box.h) {
      return box
    }
  }
  return null
}

/** Draw puffy two-tone pixel cloud matching the Etsy reference */
function drawReferenceCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  sky: SkyBandSet,
): void {
  const alpha = sky.isNight > 0.7 ? 0.28 : 0.96
  const top = `rgba(${Math.round(sky.cloudTop.r)},${Math.round(sky.cloudTop.g)},${Math.round(sky.cloudTop.b)},${alpha})`
  const shd = `rgba(${Math.round(sky.cloudShd.r)},${Math.round(sky.cloudShd.g)},${Math.round(sky.cloudShd.b)},${alpha})`
  const s = scale
  fillPixelOval(ctx, x + 22 * s, y + 9 * s, 21 * s, 5 * s, shd)
  fillPixelOval(ctx, x + 10 * s, y + 7 * s, 9 * s, 5 * s, top)
  fillPixelOval(ctx, x + 22 * s, y + 4 * s, 11 * s, 7 * s, top)
  fillPixelOval(ctx, x + 33 * s, y + 7 * s, 9 * s, 5 * s, top)
  fillPixelOval(ctx, x + 22 * s, y + 10 * s, 18 * s, 2.2 * s, shd)
}

/** Draw curling orange-cream smoke ribbon rising from chimneys like the reference! */
function drawChimneySmokeRibbon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  isNight: number,
  reduced: boolean,
): void {
  const baseCol = isNight > 0.5 ? [196, 206, 232] : [245, 162, 92]
  const hiCol = isNight > 0.5 ? [232, 238, 252] : [255, 224, 158]
  for (let i = 0; i < 6; i++) {
    const cycle = reduced ? i * 0.16 : (time * 0.28 + i * 0.165) % 1
    const sx = Math.round(x + Math.sin(cycle * 9 + i) * 3.5 + cycle * 6)
    const sy = Math.round(y - 2 - cycle * 26)
    const a = (1 - cycle) * 0.78
    const rw = cycle < 0.4 ? 3 : 4
    ctx.fillStyle = `rgba(${baseCol[0]},${baseCol[1]},${baseCol[2]},${a.toFixed(2)})`
    ctx.fillRect(sx - 1, sy, rw + 1, 3)
    ctx.fillStyle = `rgba(${hiCol[0]},${hiCol[1]},${hiCol[2]},${(a * 0.9).toFixed(2)})`
    ctx.fillRect(sx, sy, Math.max(2, rw - 1), 2)
  }
}

/** Draw rotating latticed windmill sails centered on baked stone/wood tower */
function drawWindmillSails(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  angle: number,
  isNight: number,
): void {
  const beamCol = isNight > 0.5 ? '#594238' : '#6B4228'
  const outCol = '#261A24'
  const clothCol = isNight > 0.5 ? '#B8AE9E' : '#FAF2DE'
  const clothShd = isNight > 0.5 ? '#877E75' : '#DBCCB0'

  for (let b = 0; b < 4; b++) {
    const a = angle + b * (Math.PI / 2)
    for (let step = 2; step <= 26; step += 2) {
      const bx = Math.round(cx + Math.cos(a) * step)
      const by = Math.round(cy + Math.sin(a) * step)
      ctx.fillStyle = outCol
      ctx.fillRect(bx - 1, by - 1, 3, 3)
      ctx.fillStyle = beamCol
      ctx.fillRect(bx, by, 2, 2)
      if (step >= 7) {
        const px = Math.round(bx - Math.sin(a) * 4)
        const py = Math.round(by + Math.cos(a) * 4)
        ctx.fillStyle = outCol
        ctx.fillRect(px - 2, py - 2, 5, 5)
        ctx.fillStyle = clothCol
        ctx.fillRect(px - 1, py - 1, 3, 3)
        ctx.fillStyle = clothShd
        ctx.fillRect(px, py + 1, 2, 1)
      }
    }
  }
  ctx.fillStyle = outCol
  ctx.fillRect(cx - 3, cy - 3, 6, 6)
  ctx.fillStyle = '#EBB644'
  ctx.fillRect(cx - 2, cy - 2, 4, 4)
}

function render(now: number): void {
  const canvas = canvasRef.value
  if (!canvas || !dayValley || !nightValley) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dt = Math.min(0.05, (now - startTime) / 1000)
  startTime = now
  const elapsed = now / 1000

  const targetP = scrollProgress.value
  smoothedProgress = reducedMotion ? targetP : lerp(smoothedProgress, targetP, Math.min(1, dt * 6.5))
  smoothedMouseX = reducedMotion ? 0 : lerp(smoothedMouseX, mouseX, Math.min(1, dt * 5))
  smoothedMouseY = reducedMotion ? 0 : lerp(smoothedMouseY, mouseY, Math.min(1, dt * 5))

  interactions.update(dt)
  const windmillSpeed = interactions.windmillTurbo > 0 ? 2.5 : 0.55
  if (!reducedMotion) {
    windmillAngle += dt * windmillSpeed
  }

  const w = virtualW
  const h = VIRTUAL_H
  const isNarrow = w < 220
  const sky = sampleSky(smoothedProgress, isDark.value)
  const nightBlend = isDark.value
    ? 1
    : Math.max(0, Math.min(1, (smoothedProgress - 0.5) / 0.25))

  ctx.imageSmoothingEnabled = false
  activeHitboxes = []

  // =========================================================================
  // 1. STRIPED PIXEL SKY (Warm apricot/gold reference bands + horizontal wisps!)
  // =========================================================================
  ctx.fillStyle = rgbCss(sky.b0)
  ctx.fillRect(0, 0, w, 24)
  ctx.fillStyle = rgbCss(sky.b1)
  ctx.fillRect(0, 24, w, 22)
  ctx.fillStyle = rgbCss(sky.b2)
  ctx.fillRect(0, 46, w, 22)
  ctx.fillStyle = rgbCss(sky.b3)
  ctx.fillRect(0, 68, w, 46)

  // Signature horizontal cloud-streak lines from the reference image!
  const streakAlpha = sky.isNight > 0.65 ? 0.16 : 0.65
  ctx.fillStyle = `rgba(${Math.round(sky.streak.r)},${Math.round(sky.streak.g)},${Math.round(sky.streak.b)},${streakAlpha})`
  for (let i = 0; i < 6; i++) {
    const sy = 10 + i * 11
    const drift = reducedMotion ? 0 : (elapsed * (1.2 + (i % 3) * 0.5)) % (w + 160)
    const sx = Math.round(((i * 97 + drift) % (w + 160)) - 80)
    ctx.fillRect(sx, sy, 58 + (i % 3) * 28, 2)
    ctx.fillRect(sx + 115, sy + 4, 34 + (i % 2) * 20, 2)
  }

  // Stars & shooting stars when dusk/night
  if (sky.isNight > 0.14) {
    const baseAlpha = Math.min(1, (sky.isNight - 0.14) / 0.64)
    for (const star of STARS) {
      const twinkle = reducedMotion
        ? 0.85
        : 0.4 + 0.6 * Math.abs(Math.sin(elapsed * 1.5 + star.phase))
      ctx.fillStyle = `rgba(255,244,204,${(baseAlpha * twinkle).toFixed(2)})`
      const sx = Math.round(star.x * w)
      const sy = Math.round(star.y * h)
      const sz = star.big ? 2 : 1
      ctx.fillRect(sx, sy, sz, sz)
    }

    // Stardrop Constellation visible in Station 04 (Skills) & Night
    const constAlpha = Math.max(
      0,
      Math.min(1, (smoothedProgress - 0.64) / 0.14) *
        (1 - Math.max(0, (smoothedProgress - 0.92) / 0.08)),
    )
    if (constAlpha > 0.05 || (isDark.value && smoothedProgress > 0.64)) {
      const cx = Math.round(isNarrow ? w * 0.65 : w * 0.72 + smoothedMouseX * 0.5)
      const cy = 62
      drawStardropConstellation(ctx, cx, cy, elapsed, Math.max(constAlpha, 0.8), reducedMotion)
      activeHitboxes.push({
        kind: 'stars',
        x: cx - 36,
        y: cy - 30,
        w: 72,
        h: 60,
        hint: 'Pedir estrela cadente',
      })
    }

    if (!reducedMotion && sky.isNight > 0.72) {
      const sc = (elapsed * 0.14) % 1
      if (sc < 0.12) {
        const st = sc / 0.12
        const sx = Math.round(w * 0.25 + st * 120)
        const sy = Math.round(14 + st * 38)
        ctx.fillStyle = 'rgba(255,248,220,0.92)'
        ctx.fillRect(sx, sy, 4, 2)
        ctx.fillStyle = 'rgba(255,248,220,0.45)'
        ctx.fillRect(sx - 6, sy - 3, 5, 2)
      }
    }
  }

  // Crescent Moon (Night / Twilight)
  if (sky.isNight > 0.24) {
    const moonX = Math.round((isNarrow ? w * 0.8 : w * 0.82) + smoothedMouseX * 0.35)
    const moonY = Math.round(36 - Math.min(1, sky.isNight) * 8)
    fillPixelOval(ctx, moonX, moonY, 16, 16, `rgba(244,197,83,${(0.14 * sky.isNight).toFixed(2)})`)
    fillPixelOval(ctx, moonX, moonY, 10, 10, '#F4C553')
    fillPixelOval(ctx, moonX + 4, moonY - 2, 8, 8, rgbCss(sky.b0))
    ctx.fillStyle = '#FFF4C8'
    ctx.fillRect(moonX - 5, moonY - 3, 3, 3)
  }

  // Billowing Puffy Reference Clouds
  const cloudCount = isNarrow ? 3 : 5
  for (let c = 0; c < cloudCount; c++) {
    const drift = reducedMotion ? 0 : elapsed * (2.4 + c * 0.65)
    const wrap = w + 120
    const cx = Math.round((((c * 140 + drift - smoothedProgress * 65) % wrap) + wrap) % wrap - 60)
    const cy = 14 + (c % 2) * 14 + Math.round(smoothedMouseY * 0.25)
    drawReferenceCloud(ctx, cx, cy, c % 2 === 0 ? 1.05 : 0.82, sky)
  }

  // =========================================================================
  // 2. COMPOSITE THE 4 ULTRA-DETAILED PRE-BAKED PARALLAX VALLEY LAYERS!
  // =========================================================================
  const camMain = Math.round(sampleCamX(smoothedProgress, w, isNarrow) + smoothedMouseX * 2)
  const mainRatio = camMain / Math.max(1, MAIN_W - w)
  const camFar = Math.round(mainRatio * Math.max(0, FAR_W - w) * 0.65 + smoothedMouseX * 0.6)
  const camMid = Math.round(mainRatio * Math.max(0, MID_W - w) * 0.85 + smoothedMouseX * 1.2)
  const camFore = Math.round(mainRatio * Math.max(0, FORE_W - w) + smoothedMouseX * 3.2)

  const blitBlendedLayer = (dayImg: HTMLCanvasElement, nightImg: HTMLCanvasElement, ox: number) => {
    const clampedX = Math.max(0, Math.min(dayImg.width - w, ox))
    if (nightBlend <= 0.01) {
      ctx.drawImage(dayImg, clampedX, 0, w, h, 0, 0, w, h)
    } else if (nightBlend >= 0.99) {
      ctx.drawImage(nightImg, clampedX, 0, w, h, 0, 0, w, h)
    } else {
      ctx.drawImage(dayImg, clampedX, 0, w, h, 0, 0, w, h)
      ctx.globalAlpha = nightBlend
      ctx.drawImage(nightImg, clampedX, 0, w, h, 0, 0, w, h)
      ctx.globalAlpha = 1
    }
  }

  // Layer 1: Towering blue peaks & misty treeline
  blitBlendedLayer(dayValley.far, nightValley.far, camFar)

  // Layer 2: Upper hilltop farm terrace & twin-chimney cottages
  blitBlendedLayer(dayValley.mid, nightValley.mid, camMid)

  // Live chimney smoke on mid-terrace cottages
  const clampedMid = Math.max(0, Math.min(MID_W - w, camMid))
  for (const ch of dayValley.chimneys) {
    if (ch.layer !== 'mid') continue
    const sx = ch.x - clampedMid
    if (sx < -24 || sx > w + 24) continue
    drawChimneySmokeRibbon(ctx, sx, ch.y, elapsed, sky.isNight, reducedMotion)
  }

  // Layer 3: Main Play Valley (3/4 cottages, harvest crops, brook/bridge, red barn, forest, clearing!)
  const clampedMain = Math.max(0, Math.min(MAIN_W - w, camMain))
  blitBlendedLayer(dayValley.main, nightValley.main, clampedMain)

  // Subtle warm sunset atmospheric wash during Station 02 golden hour (before deep night)
  if (!isDark.value && smoothedProgress > 0.3 && smoothedProgress < 0.64) {
    const golden = Math.sin(((smoothedProgress - 0.3) / 0.34) * Math.PI) * 0.14
    ctx.fillStyle = `rgba(245,148,74,${golden.toFixed(2)})`
    ctx.fillRect(0, 74, w, h - 74)
  }

  // =========================================================================
  // 3. LIVE ANIMATED PROPS & COMPUTED LIGHTING POOLS OVER BAKED VALLEY
  // =========================================================================

  // Chimney smoke on main-valley cottages
  for (const ch of dayValley.chimneys) {
    if (ch.layer !== 'main') continue
    const sx = ch.x - clampedMain
    if (sx < -24 || sx > w + 24) continue
    drawChimneySmokeRibbon(ctx, sx, ch.y, elapsed + 0.5, sky.isNight, reducedMotion)
  }

  // Rotating Windmill Sails (Station 00)
  for (const wm of dayValley.windmills) {
    const sx = wm.x - clampedMain
    if (sx < -40 || sx > w + 40) continue
    drawWindmillSails(ctx, sx, wm.y, reducedMotion ? 0.55 : windmillAngle, sky.isNight)
  }

  // Live pecking Stardew Chickens on the cobbled farm lane (Station 00)!
  const chickBaseX = 278 - clampedMain
  if (chickBaseX > -40 && chickBaseX < w + 60) {
    const chickPal = {
      treeOut: hexToRgb('#1F2E2B'),
      isNight: sky.isNight,
    } as Parameters<typeof drawStardewChicken>[3]
    drawStardewChicken(ctx, chickBaseX, 174, chickPal, elapsed, 0.4, 'white', reducedMotion)
    drawStardewChicken(ctx, chickBaseX + 36, 178, chickPal, elapsed, 2.5, 'brown', reducedMotion)
  }

  // Animated Pond Reflections & Ripples (Station 01)
  for (const pond of dayValley.ponds) {
    const sx = pond.x - clampedMain
    if (sx < -80 || sx > w + 80) continue
    for (let r = 0; r < 6; r++) {
      const wave = reducedMotion ? 0 : Math.sin(elapsed * 2.3 + r * 1.5) * 4
      const rx = Math.round(sx - 34 + r * 13 + wave)
      const ry = Math.round(pond.y - 3 + (r % 3) * 3)
      ctx.fillStyle = sky.isNight > 0.5 ? 'rgba(170,198,255,0.65)' : 'rgba(232,250,255,0.85)'
      ctx.fillRect(rx, ry, r % 2 === 0 ? 11 : 6, 1)
    }
  }

  // Warm Glowing Window Pools & Lantern Light Pools at Dusk/Night!
  if (nightBlend > 0.12 || interactions.lanternFlare > 0) {
    const glowStrength = Math.max(nightBlend, Math.min(1, interactions.lanternFlare * 0.5))
    for (const win of dayValley.windows) {
      const ox = win.layer === 'mid' ? clampedMid : clampedMain
      const sx = win.x - ox
      if (sx < -24 || sx > w + 24) continue
      const cx = sx + win.w * 0.5
      const cy = win.y + win.h * 0.5
      fillPixelOval(ctx, cx, cy, win.w * 1.5, win.h * 1.4, `rgba(250,204,88,${(0.2 * glowStrength).toFixed(2)})`)
      if (win.layer === 'main') {
        fillPixelOval(ctx, cx, win.y + 16, 14, 4, `rgba(250,204,88,${(0.16 * glowStrength).toFixed(2)})`)
      }
    }

    for (const ln of dayValley.lanterns) {
      const sx = ln.x - clampedMain
      if (sx < -40 || sx > w + 40) continue
      const pulse = reducedMotion ? 1 : 0.88 + Math.sin(elapsed * 2.9 + ln.x) * 0.12
      const flare = interactions.lanternFlare > 0 ? 1.45 : 1
      const a = Math.min(1, glowStrength * pulse * flare)
      fillPixelOval(ctx, sx, ln.y, 28 * flare, 24 * flare, `rgba(250,200,82,${(0.16 * a).toFixed(2)})`)
      fillPixelOval(ctx, sx, ln.y, 14 * flare, 13 * flare, `rgba(255,232,140,${(0.32 * a).toFixed(2)})`)
      fillPixelOval(ctx, sx, ln.y + 28, 24 * flare, 7 * flare, `rgba(250,200,82,${(0.26 * a).toFixed(2)})`)
    }
  }

  // Live Crackling Campfire (Station 05)
  for (const cf of dayValley.campfires) {
    const sx = cf.x - clampedMain
    if (sx < -70 || sx > w + 70) continue
    drawCampfireScene(ctx, sx, cf.y, elapsed, reducedMotion, interactions.campfireBoost)
  }

  // Ambient Butterflies (Day)
  if (!reducedMotion && sky.isNight < 0.35) {
    for (const bf of BUTTERFLIES) {
      const bx = Math.round(bf.baseX - clampedMain * 0.9 + Math.sin(elapsed * 1.8 + bf.phase) * 14)
      if (bx < -10 || bx > w + 10) continue
      const by = Math.round(bf.baseY + Math.cos(elapsed * 2.4 + bf.phase) * 7)
      const flap = Math.floor(elapsed * 8 + bf.phase) % 2 === 0
      ctx.fillStyle = bf.color
      ctx.fillRect(bx - (flap ? 2 : 1), by, 2, 2)
      ctx.fillRect(bx + (flap ? 2 : 1), by, 2, 2)
    }
  }

  // Ambient Sunset Birds (Golden hour)
  if (!reducedMotion && smoothedProgress > 0.28 && smoothedProgress < 0.66 && sky.isNight < 0.65) {
    ctx.fillStyle = '#3B242B'
    for (let b = 0; b < 4; b++) {
      const bx = Math.round(((elapsed * 18 + b * 66) % (w + 60)) - 30)
      const by = 40 + b * 12 + Math.round(Math.sin(elapsed * 3.5 + b) * 3)
      const wing = Math.floor(elapsed * 6 + b) % 2 === 0 ? -2 : 2
      ctx.fillRect(bx, by, 3, 1)
      ctx.fillRect(bx - 3, by + wing, 3, 1)
      ctx.fillRect(bx + 3, by + wing, 3, 1)
    }
  }

  // Ambient Fireflies (Twilight / Night)
  if (sky.isNight > 0.3) {
    const ffBase = Math.min(1, (sky.isNight - 0.3) / 0.5)
    for (const ff of FIREFLIES) {
      const fx = Math.round(ff.x * w + (reducedMotion ? 0 : Math.sin(elapsed * 1.3 + ff.phase) * 8))
      const fy = Math.round(ff.y * h + (reducedMotion ? 0 : Math.cos(elapsed * 1.1 + ff.phase) * 5))
      const pulse = reducedMotion
        ? 0.78
        : 0.28 + 0.72 * Math.abs(Math.sin(elapsed * 2.1 + ff.phase))
      ctx.fillStyle = `rgba(247,218,98,${(ffBase * pulse * 0.3).toFixed(2)})`
      ctx.fillRect(fx - 1, fy - 1, 4, 4)
      ctx.fillStyle = `rgba(255,244,174,${(ffBase * pulse).toFixed(2)})`
      ctx.fillRect(fx, fy, 2, 2)
    }
  }

  // =========================================================================
  // 4. REGISTER INTERACTIVE HITBOXES ALIGNED WITH BAKED LANDMARKS
  // =========================================================================
  const farmHitX = 246 - clampedMain
  if (farmHitX > -120 && farmHitX < w + 40) {
    activeHitboxes.push({
      kind: 'farm',
      x: farmHitX,
      y: 112,
      w: 158,
      h: 74,
      hint: 'Interagir com a fazendinha e galinhas',
    })
  }
  const pondHitX = 592 - clampedMain
  if (pondHitX > -100 && pondHitX < w + 40) {
    activeHitboxes.push({
      kind: 'pond',
      x: pondHitX,
      y: 168,
      w: 118,
      h: 36,
      hint: 'Tocar na água do riacho',
    })
  }
  const barnHitX = 894 - clampedMain
  if (barnHitX > -90 && barnHitX < w + 40) {
    activeHitboxes.push({
      kind: 'barn',
      x: barnHitX,
      y: 122,
      w: 98,
      h: 64,
      hint: 'Acender a lanterna do celeiro',
    })
  }
  const forestHitX = 1152 - clampedMain
  if (forestHitX > -120 && forestHitX < w + 40) {
    activeHitboxes.push({
      kind: 'forest',
      x: forestHitX,
      y: 132,
      w: 190,
      h: 56,
      hint: 'Chamar vagalumes na floresta',
    })
  }
  const campHitX = 1742 - clampedMain
  if (campHitX > -60 && campHitX < w + 60 && smoothedProgress > 0.72) {
    activeHitboxes.push({
      kind: 'campfire',
      x: campHitX,
      y: 168,
      w: 76,
      h: 42,
      hint: 'Avivar a fogueira',
    })
  }

  // Interactive particles + subtle golden pixel hover reticle
  interactions.draw(ctx)

  hoveredHitbox = pointerOverUi ? null : findHitbox(pointerVirtualX, pointerVirtualY)
  if (hoveredHitbox) {
    drawHoverReticle(ctx, hoveredHitbox.x, hoveredHitbox.y, hoveredHitbox.w, hoveredHitbox.h, elapsed)
  }
  if (typeof document !== 'undefined') {
    document.body.style.cursor = hoveredHitbox ? 'pointer' : ''
  }

  // Layer 4: Foreground framing clustered trees & dark hedgerow (1.22x parallax)
  blitBlendedLayer(dayValley.fore, nightValley.fore, camFore)

  if (!reducedMotion) {
    rafId = window.requestAnimationFrame(render)
  }
}

function resizeCanvas(): void {
  const canvas = canvasRef.value
  if (!canvas) return
  const vw = window.innerWidth
  const vh = Math.max(1, window.innerHeight)
  virtualW = Math.max(124, Math.min(640, Math.round((VIRTUAL_H * vw) / vh)))
  canvas.width = virtualW
  canvas.height = VIRTUAL_H
  if (reducedMotion) {
    render(performance.now())
  }
}

function toVirtualCoords(clientX: number, clientY: number): { vx: number; vy: number } {
  const vw = Math.max(1, window.innerWidth)
  const vh = Math.max(1, window.innerHeight)
  return {
    vx: (clientX / vw) * virtualW,
    vy: (clientY / vh) * VIRTUAL_H,
  }
}

function onMouseMove(event: MouseEvent): void {
  pointerOverUi = isTargetInsideUi(event.target)
  const { vx, vy } = toVirtualCoords(event.clientX, event.clientY)
  pointerVirtualX = vx
  pointerVirtualY = vy

  if (!reducedMotion) {
    mouseX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 6
    mouseY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 4
  }
}

function onWorldClick(event: MouseEvent): void {
  if (isTargetInsideUi(event.target)) return
  const { vx, vy } = toVirtualCoords(event.clientX, event.clientY)
  const hit = findHitbox(vx, vy)

  if (hit) {
    const cx = hit.x + hit.w / 2
    const cy = hit.y + hit.h / 2
    switch (hit.kind) {
      case 'farm':
        interactions.spawnFarmHearts(cx, hit.y + hit.h * 0.55)
        playCluck()
        triggerCatReaction('♥ moinho turbo!')
        break
      case 'pond': {
        const pondCenter = hit.x + hit.w * 0.5
        const jumpDir = vx > pondCenter + 4 ? -1 : 1
        const waterY = Math.max(hit.y + 18, Math.min(hit.y + 28, vy))
        interactions.spawnPondSplash(vx, waterY, jumpDir)
        playSplash()
        triggerCatReaction('splash! peixinho!')
        break
      }
      case 'barn':
        interactions.spawnBarnFlock(cx, hit.y + 24)
        playSparkle()
        triggerCatReaction('lanterna acesa ★')
        break
      case 'forest':
        interactions.spawnForestFireflies(vx, vy)
        playSparkle()
        triggerCatReaction('vagalumes na trilha!')
        break
      case 'stars':
        interactions.spawnShootingStar(vx, vy)
        playSparkle()
        triggerCatReaction('faz um pedido ★')
        break
      case 'campfire':
        interactions.spawnCampfireEmbers(cx, hit.y + hit.h * 0.55)
        playFireCrackle()
        triggerCatReaction('fogueira quentinha~')
        break
    }
    return
  }

  // Clicking open starry sky anywhere at night spawns a shooting star
  const isNightSky = (isDark.value || smoothedProgress > 0.62) && vy < VIRTUAL_H * 0.45
  if (isNightSky) {
    interactions.spawnShootingStar(vx, vy)
    playSparkle()
    triggerCatReaction('estrela cadente ★')
  }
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

  // Pre-bake both high-detail Stardew Valley moods once offscreen (~30ms total -> 60fps forever!)
  dayValley = bakeValleyWorld('day')
  nightValley = bakeValleyWorld('night')

  smoothedProgress = scrollProgress.value
  startTime = performance.now()
  resizeCanvas()

  registerCanvasExporter(() => {
    const canvas = canvasRef.value
    if (!canvas) return null
    try {
      return canvas.toDataURL('image/png')
    } catch {
      return null
    }
  })

  window.addEventListener('resize', resizeCanvas, { passive: true })
  window.addEventListener('mousemove', onMouseMove, { passive: true })
  window.addEventListener('click', onWorldClick)
  if (reducedMotion) {
    window.addEventListener('scroll', onScrollForReducedMotion, { passive: true })
  }
  rafId = window.requestAnimationFrame(render)
})

onBeforeUnmount(() => {
  if (rafId !== null) window.cancelAnimationFrame(rafId)
  if (typeof document !== 'undefined') document.body.style.cursor = ''
  window.removeEventListener('resize', resizeCanvas)
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('click', onWorldClick)
  window.removeEventListener('scroll', onScrollForReducedMotion)
})
</script>

<template>
  <!-- Fullscreen ultra-detailed baked 4-plane 16-bit Stardew Valley world -->
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 h-full w-full"
    style="image-rendering: pixelated; image-rendering: crisp-edges;"
  ></canvas>
</template>
