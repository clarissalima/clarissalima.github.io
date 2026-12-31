<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'
import { useWorldBus } from '@/composables/useWorldBus'
import { useCozyAudio } from '@/composables/useCozyAudio'
import {
  lerp,
  mulberry32,
  rgbCss,
  sampleBiomePalette,
} from '@/pixelart/palettes'
import {
  drawCampfireScene,
  drawForegroundTufts,
  drawGodRays,
  drawHoverReticle,
  drawLanternPost,
  drawMountainRange,
  drawPixelCloud,
  drawPondAndBridge,
  drawSkyDitherSeam,
  drawStardewBarn,
  drawStardewChicken,
  drawStardewFarmhouse,
  drawStardewOak,
  drawStardewPine,
  drawStardewWindmill,
  drawStardropConstellation,
  fillPixelOval,
} from '@/pixelart/sprites'
import {
  type InteractiveHitbox,
  WorldInteractionEngine,
} from '@/pixelart/interactions'

const { scrollProgress } = useScrollProgress()
const { isDark } = useTheme()
const { triggerCatReaction, registerCanvasExporter } = useWorldBus()
const { playCluck, playSplash, playSparkle, playFireCrackle } = useCozyAudio()

const canvasRef = ref<HTMLCanvasElement | null>(null)

const VIRTUAL_H = 270
const WORLD_SPAN = 1320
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

const interactions = new WorldInteractionEngine()
let activeHitboxes: InteractiveHitbox[] = []
let hoveredHitbox: InteractiveHitbox | null = null

// Seeded deterministic world dressing (pixelcore Law #10 — never Math.random)
const rng = mulberry32(4219)

const STARS = Array.from({ length: 72 }, () => ({
  x: rng(),
  y: rng() * 0.56,
  big: rng() > 0.82,
  phase: rng() * Math.PI * 2,
}))

const FIREFLIES = Array.from({ length: 26 }, () => ({
  x: rng(),
  y: 0.52 + rng() * 0.4,
  phase: rng() * Math.PI * 2,
}))

const FLOWERS = Array.from({ length: 72 }, () => ({
  x: Math.floor(rng() * 1900) - 80,
  yOffset: Math.floor(rng() * 12),
  color: rng() < 0.34 ? '#E87373' : rng() < 0.68 ? '#F4C553' : '#FAF6EC',
  stem: rng() > 0.4,
}))

const BUTTERFLIES = Array.from({ length: 6 }, (_, i) => ({
  baseX: 110 + i * 130 + Math.floor(rng() * 40),
  baseY: 162 + Math.floor(rng() * 38),
  color: i % 2 === 0 ? '#F7CA4D' : '#F49EB2',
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
  // Iterate in reverse so the newer/foreground station prop wins near boundaries!
  for (let i = activeHitboxes.length - 1; i >= 0; i--) {
    const box = activeHitboxes[i]
    if (vx >= box.x && vx <= box.x + box.w && vy >= box.y && vy <= box.y + box.h) {
      return box
    }
  }
  return null
}

function render(now: number): void {
  const canvas = canvasRef.value
  if (!canvas) return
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
  const windmillSpeed = interactions.windmillTurbo > 0 ? 2.4 : 0.55
  if (!reducedMotion) {
    windmillAngle += dt * windmillSpeed
  }

  const w = virtualW
  const h = VIRTUAL_H
  const groundY = h - 44
  const pal = sampleBiomePalette(smoothedProgress, isDark.value)
  const isNarrow = w < 220

  ctx.imageSmoothingEnabled = false
  activeHitboxes = []

  // 1. Layered 16-bit Sky Bands with 2px dither seams
  ctx.fillStyle = rgbCss(pal.skyTop)
  ctx.fillRect(0, 0, w, 66)
  ctx.fillStyle = rgbCss(pal.skyMid)
  ctx.fillRect(0, 66, w, 62)
  drawSkyDitherSeam(ctx, w, 64, rgbCss(pal.skyMid))
  ctx.fillStyle = rgbCss(pal.skyBot)
  ctx.fillRect(0, 128, w, 54)
  drawSkyDitherSeam(ctx, w, 126, rgbCss(pal.skyBot))
  ctx.fillStyle = rgbCss(pal.horizon)
  ctx.fillRect(0, 182, w, h - 182)
  drawSkyDitherSeam(ctx, w, 180, rgbCss(pal.horizon))

  // Subtle atmospheric god rays
  drawGodRays(ctx, w, h, pal, elapsed, reducedMotion)

  // 2. Stars & Shooting Star (dusk/night)
  if (pal.isNight > 0.14) {
    const baseAlpha = Math.min(1, (pal.isNight - 0.14) / 0.66)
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

    // Stardrop Constellation visible in the right half during Skills (Station 04) & Night
    const constAlpha = Math.max(
      0,
      Math.min(1, (smoothedProgress - 0.66) / 0.14) * (1 - Math.max(0, (smoothedProgress - 0.9) / 0.1)),
    )
    const showConstellation = constAlpha > 0.05 || (isDark.value && smoothedProgress > 0.66)
    if (showConstellation) {
      const cx = Math.round(isNarrow ? w * 0.65 : w * 0.72 + smoothedMouseX * 0.6)
      const cy = 92
      drawStardropConstellation(ctx, cx, cy, elapsed, Math.max(constAlpha, 0.75), reducedMotion)
      activeHitboxes.push({
        kind: 'stars',
        x: cx - 36,
        y: cy - 32,
        w: 72,
        h: 64,
        hint: 'Pedir estrela cadente',
      })
    }

    if (!reducedMotion && pal.isNight > 0.72) {
      const sc = (elapsed * 0.14) % 1
      if (sc < 0.12) {
        const st = sc / 0.12
        const sx = Math.round(w * 0.28 + st * 120)
        const sy = Math.round(22 + st * 48)
        ctx.fillStyle = 'rgba(255,248,220,0.92)'
        ctx.fillRect(sx, sy, 4, 2)
        ctx.fillStyle = 'rgba(255,248,220,0.45)'
        ctx.fillRect(sx - 6, sy - 3, 5, 2)
        ctx.fillStyle = 'rgba(255,248,220,0.2)'
        ctx.fillRect(sx - 12, sy - 6, 4, 1)
      }
    }
  }

  // 3. Pixel Sun / Crescent Moon
  if (pal.isNight < 0.68) {
    const sunX = Math.round(
      (isNarrow ? w * 0.8 : w * 0.78) - smoothedProgress * (w * 0.14) + smoothedMouseX * 0.45,
    )
    const sunY = Math.round((isNarrow ? 26 : 42) + smoothedProgress * 114)
    const sunGlow = smoothedProgress > 0.34 ? 'rgba(245,162,93,0.22)' : 'rgba(250,218,108,0.22)'
    const sunOuter = smoothedProgress > 0.34 ? '#F29A52' : '#F0C44B'
    const sunCore = smoothedProgress > 0.34 ? '#FCE0A2' : '#FFF4C8'

    fillPixelOval(ctx, sunX, sunY, isNarrow ? 14 : 18, isNarrow ? 14 : 18, sunGlow)
    fillPixelOval(ctx, sunX, sunY, isNarrow ? 9 : 12, isNarrow ? 9 : 12, sunOuter)
    fillPixelOval(ctx, sunX, sunY, isNarrow ? 6 : 8, isNarrow ? 6 : 8, sunCore)
  }

  if (pal.isNight > 0.2) {
    const moonX = Math.round(
      (isNarrow ? w * 0.8 : w * 0.8) - smoothedProgress * (w * 0.1) + smoothedMouseX * 0.4,
    )
    const moonY = Math.round(56 - Math.min(1, pal.isNight) * 22)
    fillPixelOval(ctx, moonX, moonY, 17, 17, `rgba(244,197,83,${(0.14 * pal.isNight).toFixed(2)})`)
    fillPixelOval(ctx, moonX, moonY, 11, 11, '#F4C553')
    fillPixelOval(ctx, moonX + 5, moonY - 2, 9, 9, rgbCss(pal.skyTop))
    ctx.fillStyle = '#FFF4C8'
    ctx.fillRect(moonX - 5, moonY - 3, 3, 3)
  }

  // 4. Fluffy Two-tone Pixel Clouds (0.08x)
  const cloudCount = isNarrow ? 3 : 5
  for (let c = 0; c < cloudCount; c++) {
    const drift = reducedMotion ? 0 : elapsed * (2.6 + c * 0.7)
    const wrap = w + 120
    const cx = Math.round((((c * 145 + drift - smoothedProgress * 75) % wrap) + wrap) % wrap - 60)
    const cy = 28 + (c % 2) * 24 + (c === 2 ? 12 : 0) + Math.round(smoothedMouseY * 0.35)
    drawPixelCloud(ctx, cx, cy, c % 2 === 0 ? 1.15 : 0.85, pal)
  }

  // 5. PLANE 1 (0.10x): Distant misty mountain range
  drawMountainRange(ctx, w, groundY, Math.round(smoothedProgress * 115 + smoothedMouseX * 0.8), pal)

  // 6. PLANE 2 (0.28x): Soft rolling hills
  const hillOffset = Math.round(smoothedProgress * 260 + smoothedMouseX * 1.5)
  const hillTile = 96
  const hillShift = ((hillOffset % hillTile) + hillTile) % hillTile
  for (let hx = -hillTile; hx < w + hillTile; hx += hillTile) {
    const bx = hx - hillShift
    fillPixelOval(ctx, bx + 48, groundY - 4, 58, 28, rgbCss(pal.hillFar))
  }
  const midTile = 112
  const midShift = (((hillOffset * 1.35) % midTile) + midTile) % midTile
  for (let hx = -midTile; hx < w + midTile; hx += midTile) {
    const bx = hx - midShift
    fillPixelOval(ctx, bx + 56, groundY + 4, 66, 20, rgbCss(pal.hillMid))
  }

  // 7. PLANE 3 (1.0x): Ground, path, and station-framed landmarks!
  ctx.fillStyle = rgbCss(pal.groundHi)
  ctx.fillRect(0, groundY, w, 4)
  ctx.fillStyle = rgbCss(pal.groundMid)
  ctx.fillRect(0, groundY + 4, w, 16)
  ctx.fillStyle = rgbCss(pal.groundShd)
  ctx.fillRect(0, groundY + 20, w, h - (groundY + 20))

  ctx.fillStyle = rgbCss(pal.pathShd)
  ctx.fillRect(0, groundY + 12, w, 9)
  ctx.fillStyle = rgbCss(pal.pathMid)
  ctx.fillRect(0, groundY + 13, w, 7)
  ctx.fillStyle = rgbCss(pal.pathHi)
  ctx.fillRect(0, groundY + 14, w, 2)

  const camX = Math.round(smoothedProgress * WORLD_SPAN + smoothedMouseX * 2.5)

  // Path pebbles
  ctx.fillStyle = rgbCss(pal.pathShd)
  for (let px = -40; px < 1900; px += 46) {
    const sx = px - camX
    if (sx < -6 || sx > w + 6) continue
    ctx.fillRect(sx, groundY + 18, 3, 2)
    ctx.fillRect(sx + 18, groundY + 15, 2, 1)
  }

  // Wildflowers with subtle shared wind sway
  for (const fl of FLOWERS) {
    const fx = Math.round(fl.x - camX * 0.96)
    if (fx < -4 || fx > w + 4) continue
    const sway = reducedMotion ? 0 : Math.round(Math.sin(elapsed * 2 + fl.x * 0.05) * 0.7)
    if (fl.stem) {
      ctx.fillStyle = rgbCss(pal.treeShd)
      ctx.fillRect(fx, groundY + 2 + (fl.yOffset % 7), 1, 3)
    }
    ctx.fillStyle = fl.color
    ctx.fillRect(fx - 1 + sway, groundY + (fl.yOffset % 7), 3, 2)
  }

  // --- STATION 00 (0% — Hero LEFT, Landmark RIGHT open half!) ---
  const farmX = Math.round((isNarrow ? w * 0.35 : w * 0.62) - camX)
  if (farmX > -170 && farmX < w + 140) {
    drawStardewOak(ctx, farmX - 90, groundY, pal, { hasApples: true, size: 1.0 })
    drawStardewWindmill(ctx, farmX - 38, groundY, pal, elapsed, reducedMotion, windmillAngle)
    drawStardewFarmhouse(ctx, farmX, groundY, pal, elapsed, reducedMotion)

    // Wooden farm fence & pumpkins
    const fenceX = farmX + 94
    ctx.fillStyle = rgbCss(pal.trunkOut)
    for (let f = 0; f < 64; f += 16) {
      ctx.fillRect(fenceX + f, groundY - 9, 4, 12)
      ctx.fillStyle = rgbCss(pal.trunkMid)
      ctx.fillRect(fenceX + f + 1, groundY - 8, 2, 10)
      ctx.fillStyle = rgbCss(pal.trunkOut)
    }
    ctx.fillStyle = rgbCss(pal.trunkMid)
    ctx.fillRect(fenceX, groundY - 7, 56, 2)
    ctx.fillRect(fenceX, groundY - 3, 56, 2)
    ctx.fillStyle = pal.isNight > 0.5 ? '#362722' : '#6B4628'
    ctx.fillRect(fenceX + 4, groundY + 2, 50, 8)
    for (const pox of [8, 24, 38]) {
      fillPixelOval(ctx, fenceX + pox + 4, groundY + 5, 5, 4, '#C96624')
      fillPixelOval(ctx, fenceX + pox + 3, groundY + 4, 4, 3, '#E88A35')
      ctx.fillStyle = '#4E7A45'
      ctx.fillRect(fenceX + pox + 3, groundY, 2, 2)
    }

    // Two adorable Stardew chickens pecking near the farmhouse & windmill!
    drawStardewChicken(ctx, farmX - 18, groundY + 2, pal, elapsed, 0.4, 'white', reducedMotion)
    drawStardewChicken(ctx, farmX + 14, groundY + 4, pal, elapsed, 2.7, 'brown', reducedMotion)

    activeHitboxes.push({
      kind: 'farm',
      x: farmX - 48,
      y: groundY - 68,
      w: 132,
      h: 76,
      hint: 'Interagir com o moinho e galinhas',
    })
  }

  // --- STATION 01 (20% — Sobre RIGHT .flip, Pond & Bridge LEFT open half!) ---
  const pondX = Math.round((isNarrow ? w * 0.5 : w * 0.28) + 270 - camX)
  if (pondX > -150 && pondX < w + 160) {
    drawStardewOak(ctx, pondX - 62, groundY, pal, { hasApples: true, size: 1.0 })
    drawStardewOak(ctx, pondX + 64, groundY, pal, { hasApples: true, size: 0.92 })
    drawPondAndBridge(ctx, pondX, groundY, pal, elapsed, reducedMotion)
    ctx.fillStyle = rgbCss(pal.trunkOut)
    ctx.fillRect(pondX - 42, groundY - 18, 4, 18)
    ctx.fillStyle = rgbCss(pal.trunkMid)
    ctx.fillRect(pondX - 48, groundY - 17, 16, 7)
    ctx.fillStyle = '#FAF3E3'
    ctx.fillRect(pondX - 46, groundY - 15, 11, 2)

    activeHitboxes.push({
      kind: 'pond',
      x: pondX - 54,
      y: groundY - 6,
      w: 108,
      h: 34,
      hint: 'Tocar na água do riacho',
    })
  }

  // --- STATION 02 (42% — Projetos LEFT, Red Gambrel Barn RIGHT open half!) ---
  const barnX = Math.round((isNarrow ? w * 0.35 : w * 0.62) + 555 - camX)
  if (barnX > -150 && barnX < w + 160) {
    drawStardewPine(ctx, barnX - 34, groundY, pal, false)
    drawStardewBarn(ctx, barnX, groundY, pal)
    if (interactions.lanternFlare > 0) {
      fillPixelOval(
        ctx,
        barnX + 44,
        groundY - 30,
        24,
        18,
        `rgba(255,222,120,${Math.min(0.35, interactions.lanternFlare * 0.16).toFixed(2)})`,
      )
    }
    drawStardewOak(ctx, barnX + 114, groundY, pal, { hasApples: false, size: 0.95 })

    activeHitboxes.push({
      kind: 'barn',
      x: barnX + 10,
      y: groundY - 60,
      w: 84,
      h: 64,
      hint: 'Acender a lanterna do celeiro',
    })
  }

  // --- STATION 03 (62% — Experiência RIGHT .flip, Lantern Forest LEFT open half!) ---
  const forestX = Math.round((isNarrow ? w * 0.45 : w * 0.24) + 820 - camX)
  if (forestX > -180 && forestX < w + 200) {
    drawStardewPine(ctx, forestX - 42, groundY, pal, true)
    drawLanternPost(ctx, forestX - 8, groundY, pal, elapsed, reducedMotion)
    drawStardewPine(ctx, forestX + 26, groundY, pal, false)
    drawStardewPine(ctx, forestX + 66, groundY, pal, true)
    drawLanternPost(ctx, forestX + 98, groundY, pal, elapsed, reducedMotion)
    drawStardewPine(ctx, forestX + 134, groundY, pal, false)

    activeHitboxes.push({
      kind: 'forest',
      x: forestX - 24,
      y: groundY - 46,
      w: 140,
      h: 54,
      hint: 'Chamar vagalumes na floresta',
    })
  }

  // --- STATION 05 (100% — Contato CENTERED, Campfire framed cleanly below!) ---
  const campX = Math.round(w * 0.5 + WORLD_SPAN - camX)
  if (campX > -120 && campX < w + 120 && smoothedProgress > 0.72) {
    drawStardewPine(ctx, campX - 96, groundY, pal, true)
    drawStardewPine(ctx, campX - 64, groundY, pal, false)
    drawStardewPine(ctx, campX + 86, groundY, pal, true)
    drawLanternPost(ctx, campX - 44, groundY, pal, elapsed, reducedMotion)
    drawCampfireScene(ctx, campX - 6, groundY + 5, elapsed, reducedMotion, interactions.campfireBoost)

    activeHitboxes.push({
      kind: 'campfire',
      x: campX - 26,
      y: groundY - 22,
      w: 76,
      h: 40,
      hint: 'Avivar a fogueira',
    })
  }

  // Ambient Butterflies (Morning / Meadow)
  if (!reducedMotion && pal.isNight < 0.35) {
    for (const bf of BUTTERFLIES) {
      const bx = Math.round(bf.baseX - camX * 0.85 + Math.sin(elapsed * 1.8 + bf.phase) * 14)
      if (bx < -10 || bx > w + 10) continue
      const by = Math.round(bf.baseY + Math.cos(elapsed * 2.5 + bf.phase) * 7)
      const flap = Math.floor(elapsed * 8 + bf.phase) % 2 === 0
      ctx.fillStyle = bf.color
      ctx.fillRect(bx - (flap ? 2 : 1), by, 2, 2)
      ctx.fillRect(bx + (flap ? 2 : 1), by, 2, 2)
    }
  }

  // Ambient Sunset Birds (Golden hour)
  if (!reducedMotion && smoothedProgress > 0.3 && smoothedProgress < 0.68 && pal.isNight < 0.68) {
    ctx.fillStyle = '#3B282C'
    for (let b = 0; b < 4; b++) {
      const bx = Math.round(((elapsed * 18 + b * 66) % (w + 60)) - 30)
      const by = 56 + b * 14 + Math.round(Math.sin(elapsed * 3.5 + b) * 3)
      const wing = Math.floor(elapsed * 6 + b) % 2 === 0 ? -2 : 2
      ctx.fillRect(bx, by, 3, 1)
      ctx.fillRect(bx - 3, by + wing, 3, 1)
      ctx.fillRect(bx + 3, by + wing, 3, 1)
    }
  }

  // Ambient Fireflies (Twilight / Night)
  if (pal.isNight > 0.32) {
    const ffBase = Math.min(1, (pal.isNight - 0.32) / 0.5)
    for (const ff of FIREFLIES) {
      const fx = Math.round(ff.x * w + (reducedMotion ? 0 : Math.sin(elapsed * 1.3 + ff.phase) * 8))
      const fy = Math.round(ff.y * h + (reducedMotion ? 0 : Math.cos(elapsed * 1.1 + ff.phase) * 5))
      const pulse = reducedMotion
        ? 0.78
        : 0.28 + 0.72 * Math.abs(Math.sin(elapsed * 2.1 + ff.phase))
      ctx.fillStyle = `rgba(247,218,98,${(ffBase * pulse * 0.28).toFixed(2)})`
      ctx.fillRect(fx - 1, fy - 1, 4, 4)
      ctx.fillStyle = `rgba(255,242,168,${(ffBase * pulse).toFixed(2)})`
      ctx.fillRect(fx, fy, 2, 2)
    }
  }

  // Interactive particles (hearts, fish jump, ripples, fireflies, embers, shooting stars)
  interactions.draw(ctx)

  // Subtle pixel hover reticle when pointer hovers an interactive prop in open space
  hoveredHitbox = pointerOverUi ? null : findHitbox(pointerVirtualX, pointerVirtualY)
  if (hoveredHitbox) {
    drawHoverReticle(ctx, hoveredHitbox.x, hoveredHitbox.y, hoveredHitbox.w, hoveredHitbox.h, elapsed)
  }
  if (typeof document !== 'undefined') {
    document.body.style.cursor = hoveredHitbox ? 'pointer' : ''
  }

  // 8. PLANE 4 (1.35x): Organic foreground shrub clusters & grass blades
  drawForegroundTufts(
    ctx,
    w,
    h,
    Math.round(smoothedProgress * WORLD_SPAN * 1.35 + smoothedMouseX * 4),
    pal,
  )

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
        interactions.spawnFarmHearts(cx, hit.y + hit.h * 0.6)
        playCluck()
        triggerCatReaction('♥ có-có! moinho turbo!')
        break
      case 'pond':
        interactions.spawnPondSplash(vx, Math.max(hit.y + 10, vy))
        playSplash()
        triggerCatReaction('splash! peixinho!')
        break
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

  // Bonus delight: clicking open starry sky at night anywhere spawns a shooting star!
  const isNightSky = (isDark.value || smoothedProgress > 0.64) && vy < VIRTUAL_H * 0.55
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
  <!-- Fullscreen living 4-plane 16-bit Stardew world with interactive props -->
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 h-full w-full"
    style="image-rendering: pixelated; image-rendering: crisp-edges;"
  ></canvas>
</template>
