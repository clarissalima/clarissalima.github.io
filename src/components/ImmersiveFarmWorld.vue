<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useScrollProgress } from '@/composables/useScrollProgress'
import { useTheme } from '@/composables/useTheme'
import {
  BIOME_LABELS,
  lerp,
  mulberry32,
  rgbCss,
  sampleBiomePalette,
} from '@/pixelart/palettes'
import {
  drawCampfireScene,
  drawForegroundTufts,
  drawLanternPost,
  drawMountainRange,
  drawPixelCloud,
  drawPondAndBridge,
  drawSkyDitherSeam,
  drawStardewBarn,
  drawStardewFarmhouse,
  drawStardewOak,
  drawStardewPine,
  drawStardewWindmill,
  fillPixelOval,
} from '@/pixelart/sprites'

const { scrollProgress } = useScrollProgress()
const { isDark } = useTheme()

const canvasRef = ref<HTMLCanvasElement | null>(null)

const VIRTUAL_H = 270
let virtualW = 480
let rafId: number | null = null
let smoothedProgress = 0
let mouseX = 0
let mouseY = 0
let smoothedMouseX = 0
let smoothedMouseY = 0
let reducedMotion = false
let startTime = 0

// Seeded deterministic world dressing (pixelcore Law #10 — never Math.random)
const rng = mulberry32(4219)

const STARS = Array.from({ length: 64 }, () => ({
  x: rng(),
  y: rng() * 0.56,
  big: rng() > 0.82,
  phase: rng() * Math.PI * 2,
}))

const FIREFLIES = Array.from({ length: 24 }, () => ({
  x: rng(),
  y: 0.54 + rng() * 0.38,
  phase: rng() * Math.PI * 2,
}))

const FLOWERS = Array.from({ length: 58 }, () => ({
  x: Math.floor(rng() * 1400) - 80,
  yOffset: Math.floor(rng() * 12),
  color: rng() < 0.34 ? '#E87373' : rng() < 0.68 ? '#F4C553' : '#FAF6EC',
  stem: rng() > 0.4,
}))

const BUTTERFLIES = Array.from({ length: 5 }, (_, i) => ({
  baseX: 90 + i * 115 + Math.floor(rng() * 40),
  baseY: 168 + Math.floor(rng() * 34),
  color: i % 2 === 0 ? '#F7CA4D' : '#F49EB2',
  phase: rng() * Math.PI * 2,
}))

const currentBiome = computed(() => {
  const p = scrollProgress.value
  return BIOME_LABELS.find((b) => p < b.max) ?? BIOME_LABELS[BIOME_LABELS.length - 1]
})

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

  const w = virtualW
  const h = VIRTUAL_H
  const groundY = h - 44
  const pal = sampleBiomePalette(smoothedProgress, isDark.value)
  const isNarrow = w < 210

  ctx.imageSmoothingEnabled = false

  // 1. Layered 16-bit Sky Bands with 2px dither seams (no blurry gradients)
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

  // 3. Pixel Sun (clear upper-right sky on both desktop AND narrow mobile!) / Crescent Moon
  if (pal.isNight < 0.68) {
    const sunX = Math.round(
      (isNarrow ? w * 0.8 : w * 0.76) - smoothedProgress * (w * 0.16) + smoothedMouseX * 0.45,
    )
    const sunY = Math.round((isNarrow ? 26 : 42) + smoothedProgress * 116)
    const sunGlow = smoothedProgress > 0.34 ? 'rgba(245,162,93,0.22)' : 'rgba(250,218,108,0.22)'
    const sunOuter = smoothedProgress > 0.34 ? '#F29A52' : '#F0C44B'
    const sunCore = smoothedProgress > 0.34 ? '#FCE0A2' : '#FFF4C8'

    fillPixelOval(ctx, sunX, sunY, isNarrow ? 14 : 18, isNarrow ? 14 : 18, sunGlow)
    fillPixelOval(ctx, sunX, sunY, isNarrow ? 9 : 12, isNarrow ? 9 : 12, sunOuter)
    fillPixelOval(ctx, sunX, sunY, isNarrow ? 6 : 8, isNarrow ? 6 : 8, sunCore)
  }

  if (pal.isNight > 0.2) {
    const moonX = Math.round(
      (isNarrow ? w * 0.8 : w * 0.79) - smoothedProgress * (w * 0.12) + smoothedMouseX * 0.4,
    )
    const moonY = Math.round(58 - Math.min(1, pal.isNight) * 24)
    fillPixelOval(ctx, moonX, moonY, 17, 17, `rgba(244,197,83,${(0.14 * pal.isNight).toFixed(2)})`)
    fillPixelOval(ctx, moonX, moonY, 11, 11, '#F4C553')
    fillPixelOval(ctx, moonX + 5, moonY - 2, 9, 9, rgbCss(pal.skyTop))
    ctx.fillStyle = '#FFF4C8'
    ctx.fillRect(moonX - 5, moonY - 3, 3, 3)
  }

  // 4. Fluffy Two-tone Pixel Clouds (plane 0.08x)
  const cloudCount = isNarrow ? 3 : 5
  for (let c = 0; c < cloudCount; c++) {
    const drift = reducedMotion ? 0 : elapsed * (2.6 + c * 0.7)
    const wrap = w + 120
    const cx = Math.round((((c * 145 + drift - smoothedProgress * 75) % wrap) + wrap) % wrap - 60)
    const cy = 28 + (c % 2) * 24 + (c === 2 ? 12 : 0) + Math.round(smoothedMouseY * 0.35)
    drawPixelCloud(ctx, cx, cy, c % 2 === 0 ? 1.15 : 0.85, pal)
  }

  // 5. PLANE 1 (0.10x parallax): Distant misty mountain range
  drawMountainRange(ctx, w, groundY, Math.round(smoothedProgress * 95 + smoothedMouseX * 0.8), pal)

  // 6. PLANE 2 (0.28x parallax): Soft rolling hills
  const hillOffset = Math.round(smoothedProgress * 220 + smoothedMouseX * 1.5)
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

  // 7. PLANE 3 (1.0x): Ground layers, path, and handcrafted Stardew landmarks
  ctx.fillStyle = rgbCss(pal.groundHi)
  ctx.fillRect(0, groundY, w, 4)
  ctx.fillStyle = rgbCss(pal.groundMid)
  ctx.fillRect(0, groundY + 4, w, 16)
  ctx.fillStyle = rgbCss(pal.groundShd)
  ctx.fillRect(0, groundY + 20, w, h - (groundY + 20))

  // Textured dirt path winding across the farm
  ctx.fillStyle = rgbCss(pal.pathShd)
  ctx.fillRect(0, groundY + 12, w, 9)
  ctx.fillStyle = rgbCss(pal.pathMid)
  ctx.fillRect(0, groundY + 13, w, 7)
  ctx.fillStyle = rgbCss(pal.pathHi)
  ctx.fillRect(0, groundY + 14, w, 2)

  const worldSpan = 1040
  const camX = Math.round(smoothedProgress * worldSpan + smoothedMouseX * 2.5)

  // Pebbles along dirt path (2px clusters, zero 1px noise)
  ctx.fillStyle = rgbCss(pal.pathShd)
  for (let px = -40; px < 1400; px += 46) {
    const sx = px - camX
    if (sx < -6 || sx > w + 6) continue
    ctx.fillRect(sx, groundY + 18, 3, 2)
    ctx.fillRect(sx + 18, groundY + 15, 2, 1)
  }

  // Wildflowers sprinkled across the ground
  for (const fl of FLOWERS) {
    const fx = Math.round(fl.x - camX * 0.96)
    if (fx < -4 || fx > w + 4) continue
    if (fl.stem) {
      ctx.fillStyle = rgbCss(pal.treeShd)
      ctx.fillRect(fx, groundY + 2 + (fl.yOffset % 7), 1, 3)
    }
    ctx.fillStyle = fl.color
    ctx.fillRect(fx - 1, groundY + (fl.yOffset % 7), 3, 2)
  }

  // BIOME 1 (0%): Stardew Farmhouse + Windmill + Apple Tree + Fence + Pumpkin Patch
  const farmX = Math.round(w * 0.5 - 40 - camX)
  if (farmX > -190 && farmX < w + 140) {
    drawStardewOak(ctx, farmX - 96, groundY, pal, { hasApples: true, size: 1.05 })
    drawStardewWindmill(ctx, farmX - 42, groundY, pal, elapsed, reducedMotion)
    drawStardewFarmhouse(ctx, farmX, groundY, pal, elapsed, reducedMotion)

    // Wooden farm fence
    const fenceX = farmX + 98
    ctx.fillStyle = rgbCss(pal.trunkOut)
    for (let f = 0; f < 72; f += 16) {
      ctx.fillRect(fenceX + f, groundY - 9, 4, 12)
      ctx.fillStyle = rgbCss(pal.trunkMid)
      ctx.fillRect(fenceX + f + 1, groundY - 8, 2, 10)
      ctx.fillStyle = rgbCss(pal.trunkOut)
    }
    ctx.fillStyle = rgbCss(pal.trunkMid)
    ctx.fillRect(fenceX, groundY - 7, 68, 2)
    ctx.fillRect(fenceX, groundY - 3, 68, 2)

    // Tilled soil & plump pumpkins
    ctx.fillStyle = pal.isNight > 0.5 ? '#362722' : '#6B4628'
    ctx.fillRect(fenceX + 4, groundY + 2, 60, 8)
    for (const pox of [10, 26, 44]) {
      fillPixelOval(ctx, fenceX + pox + 4, groundY + 5, 5, 4, '#C96624')
      fillPixelOval(ctx, fenceX + pox + 3, groundY + 4, 4, 3, '#E88A35')
      ctx.fillStyle = '#4E7A45'
      ctx.fillRect(fenceX + pox + 3, groundY, 2, 2)
    }
  }

  // BIOME 2 (25%): Meadow Pond with Sky Reflections, Footbridge & Apple Trees
  const meadowX = Math.round(w * 0.5 - 40 + 290 - camX)
  if (meadowX > -150 && meadowX < w + 160) {
    drawStardewOak(ctx, meadowX - 58, groundY, pal, { hasApples: true, size: 1.0 })
    drawStardewOak(ctx, meadowX + 66, groundY, pal, { hasApples: true, size: 0.92 })
    drawPondAndBridge(ctx, meadowX + 6, groundY, pal, elapsed, reducedMotion)
    // Wooden trail signpost
    ctx.fillStyle = rgbCss(pal.trunkOut)
    ctx.fillRect(meadowX - 42, groundY - 18, 4, 18)
    ctx.fillStyle = rgbCss(pal.trunkMid)
    ctx.fillRect(meadowX - 48, groundY - 17, 16, 7)
    ctx.fillStyle = '#FAF3E3'
    ctx.fillRect(meadowX - 46, groundY - 15, 11, 2)
  }

  // BIOME 3 (50%): Golden Sunset Red Barn & Hay Bales
  const barnX = Math.round(w * 0.5 - 40 + 540 - camX)
  if (barnX > -150 && barnX < w + 160) {
    drawStardewPine(ctx, barnX - 38, groundY, pal, false)
    drawStardewBarn(ctx, barnX, groundY, pal)
    drawStardewOak(ctx, barnX + 114, groundY, pal, { hasApples: false, size: 0.95 })
  }

  // BIOME 4 (75%): Twilight Pine Forest & Glowing Lantern Posts
  const forestX = Math.round(w * 0.5 - 40 + 800 - camX)
  if (forestX > -180 && forestX < w + 200) {
    drawStardewPine(ctx, forestX - 46, groundY, pal, true)
    drawLanternPost(ctx, forestX - 10, groundY, pal, elapsed, reducedMotion)
    drawStardewPine(ctx, forestX + 28, groundY, pal, false)
    drawStardewPine(ctx, forestX + 68, groundY, pal, true)
    drawLanternPost(ctx, forestX + 106, groundY, pal, elapsed, reducedMotion)
    drawStardewPine(ctx, forestX + 144, groundY, pal, false)
  }

  // BIOME 5 (100%): Starlit Campfire Clearing with Log Bench & Book
  const campX = Math.round(w * 0.5 - (camX - worldSpan) * 0.85)
  if (campX > -110 && campX < w + 120 && smoothedProgress > 0.68) {
    drawStardewPine(ctx, campX - 88, groundY, pal, true)
    drawStardewPine(ctx, campX - 58, groundY, pal, false)
    drawStardewPine(ctx, campX + 86, groundY, pal, true)
    drawLanternPost(ctx, campX - 40, groundY, pal, elapsed, reducedMotion)
    drawCampfireScene(ctx, campX - 6, groundY + 5, elapsed, reducedMotion)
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
      // Soft halo around firefly core
      ctx.fillStyle = `rgba(247,218,98,${(ffBase * pulse * 0.28).toFixed(2)})`
      ctx.fillRect(fx - 1, fy - 1, 4, 4)
      ctx.fillStyle = `rgba(255,242,168,${(ffBase * pulse).toFixed(2)})`
      ctx.fillRect(fx, fy, 2, 2)
    }
  }

  // 8. PLANE 4 (1.35x parallax): Foreground silhouette grass tufts
  drawForegroundTufts(
    ctx,
    w,
    h,
    Math.round(smoothedProgress * worldSpan * 1.35 + smoothedMouseX * 4),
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
  <!-- Fullscreen living 4-plane 16-bit Stardew world reacting smoothly to scroll! -->
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 h-full w-full"
    style="image-rendering: pixelated; image-rendering: crisp-edges;"
  ></canvas>

  <!-- Subtle bottom-left biome HUD pill (lifts cleanly above footer at bottom of page) -->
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
