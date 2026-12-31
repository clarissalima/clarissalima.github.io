import { type BiomePalette, rgbCss, rgbaCss } from './palettes'

/** Helper to draw a rounded pixel cluster (ellipse on integer grid, zero anti-aliasing) */
export function fillPixelOval(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  color: string,
): void {
  ctx.fillStyle = color
  const x0 = Math.round(cx)
  const y0 = Math.round(cy)
  for (let dy = -Math.ceil(ry); dy <= Math.ceil(ry); dy++) {
    const t = dy / ry
    if (Math.abs(t) > 1) continue
    const hw = Math.round(rx * Math.sqrt(1 - t * t))
    if (hw <= 0) continue
    ctx.fillRect(x0 - hw, y0 + dy, hw * 2, 1)
  }
}

/** Draw subtle 2px Bayer-style checker seam between two sky bands (no blurry gradients) */
export function drawSkyDitherSeam(
  ctx: CanvasRenderingContext2D,
  width: number,
  y: number,
  lowerColor: string,
): void {
  ctx.fillStyle = lowerColor
  for (let x = 0; x < width; x += 4) {
    ctx.fillRect(x, y, 2, 2)
    ctx.fillRect(x + 2, y + 2, 2, 2)
  }
}

/** Draw distant faceted pixel mountains with atmospheric haze */
export function drawMountainRange(
  ctx: CanvasRenderingContext2D,
  w: number,
  groundY: number,
  offsetX: number,
  pal: BiomePalette,
): void {
  const tileW = 112
  const shift = ((offsetX % tileW) + tileW) % tileW

  for (let tx = -tileW; tx < w + tileW; tx += tileW) {
    const base = Math.round(tx - shift)
    // Main peak left-lit, right-shaded
    const peakX = base + 52
    const peakH = 56
    for (let row = 0; row < peakH; row += 2) {
      const halfW = Math.round((row / peakH) * 62)
      const y = groundY - 22 - (peakH - row)
      // Lit left slope
      ctx.fillStyle = rgbCss(pal.mountainLit)
      ctx.fillRect(peakX - halfW, y, halfW + 1, 2)
      // Cool shaded right slope
      ctx.fillStyle = rgbCss(pal.mountainFar)
      ctx.fillRect(peakX + 1, y, halfW, 2)
      // Soft snow/mist cap near summit
      if (row < 10 && pal.isNight < 0.8) {
        ctx.fillStyle = rgbaCss(pal.cloudTop, 0.55)
        ctx.fillRect(peakX - Math.floor(halfW * 0.65), y, Math.ceil(halfW * 0.8), 2)
      }
    }

    // Secondary ridge
    const p2X = base + 100
    const p2H = 38
    for (let row = 0; row < p2H; row += 2) {
      const halfW = Math.round((row / p2H) * 44)
      const y = groundY - 20 - (p2H - row)
      ctx.fillStyle = rgbCss(pal.mountainFar)
      ctx.fillRect(p2X - halfW, y, halfW * 2, 2)
    }
  }
}

/** Fluffy pixel cloud with soft blue-shifted bottom cushion */
export function drawPixelCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  pal: BiomePalette,
): void {
  const top = rgbaCss(pal.cloudTop, pal.isNight > 0.7 ? 0.25 : 0.94)
  const shd = rgbaCss(pal.cloudShd, pal.isNight > 0.7 ? 0.22 : 0.88)
  const s = scale

  fillPixelOval(ctx, x + 16 * s, y + 7 * s, 14 * s, 5 * s, shd)
  fillPixelOval(ctx, x + 9 * s, y + 5 * s, 8 * s, 5 * s, top)
  fillPixelOval(ctx, x + 17 * s, y + 3 * s, 9 * s, 6 * s, top)
  fillPixelOval(ctx, x + 25 * s, y + 5 * s, 7 * s, 4 * s, top)
}

/**
 * Iconic Stardew-style fluffy oak tree:
 * Overlapping rounded foliage clusters (NOT a rectangle!), hue-shifted top-left lit,
 * textured bark trunk with root flare, and soft contact shadow.
 */
export function drawStardewOak(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  options: { hasApples?: boolean; size?: number } = {},
): void {
  const s = options.size ?? 1
  const cx = Math.round(x)
  const gy = Math.round(groundY)

  // Contact shadow on ground
  fillPixelOval(ctx, cx, gy + 2, 18 * s, 4 * s, rgbaCss(pal.treeOut, 0.28))

  // Textured bark trunk with root flare
  const tw = Math.round(8 * s)
  const th = Math.round(24 * s)
  ctx.fillStyle = rgbCss(pal.trunkOut)
  ctx.fillRect(cx - tw / 2 - 1, gy - th, tw + 2, th)
  ctx.fillStyle = rgbCss(pal.trunkMid)
  ctx.fillRect(cx - tw / 2, gy - th, tw - 2, th - 1)
  ctx.fillStyle = rgbCss(pal.trunkShd)
  ctx.fillRect(cx + tw / 2 - 2, gy - th, 2, th - 1)
  // Root flare
  ctx.fillStyle = rgbCss(pal.trunkMid)
  ctx.fillRect(cx - tw / 2 - 3, gy - 3, 3, 3)
  ctx.fillStyle = rgbCss(pal.trunkShd)
  ctx.fillRect(cx + tw / 2, gy - 3, 3, 3)
  // Bark vertical highlight
  ctx.fillStyle = rgbaCss(pal.pathHi, 0.35)
  ctx.fillRect(cx - tw / 2 + 1, gy - th + 4, 2, Math.round(10 * s))

  // Outer silhouette cushion (colored outline — never pure black!)
  const cy = gy - Math.round(34 * s)
  const out = rgbCss(pal.treeOut)
  const shd = rgbCss(pal.treeShd)
  const mid = rgbCss(pal.treeMid)
  const hi = rgbCss(pal.treeHi)

  fillPixelOval(ctx, cx, cy + 4 * s, 21 * s, 14 * s, out)
  fillPixelOval(ctx, cx - 10 * s, cy + 1 * s, 13 * s, 11 * s, out)
  fillPixelOval(ctx, cx + 10 * s, cy + 2 * s, 13 * s, 11 * s, out)
  fillPixelOval(ctx, cx, cy - 10 * s, 14 * s, 11 * s, out)

  // Deep hue-shifted shadow blobs
  fillPixelOval(ctx, cx, cy + 4 * s, 19 * s, 12 * s, shd)
  fillPixelOval(ctx, cx - 10 * s, cy + 1 * s, 11 * s, 9 * s, shd)
  fillPixelOval(ctx, cx + 10 * s, cy + 2 * s, 11 * s, 9 * s, shd)
  fillPixelOval(ctx, cx, cy - 9 * s, 12 * s, 9 * s, shd)

  // Mid-tone fluffy leaf clusters
  fillPixelOval(ctx, cx - 10 * s, cy - 1 * s, 9 * s, 7 * s, mid)
  fillPixelOval(ctx, cx + 8 * s, cy, 9 * s, 7 * s, mid)
  fillPixelOval(ctx, cx - 2 * s, cy - 2 * s, 11 * s, 8 * s, mid)
  fillPixelOval(ctx, cx - 1 * s, cy - 11 * s, 10 * s, 7 * s, mid)

  // Warm top-left sunlit crown caps (2px+ clusters)
  fillPixelOval(ctx, cx - 11 * s, cy - 4 * s, 6 * s, 4 * s, hi)
  fillPixelOval(ctx, cx - 3 * s, cy - 13 * s, 7 * s, 4 * s, hi)
  fillPixelOval(ctx, cx + 5 * s, cy - 4 * s, 5 * s, 3 * s, hi)

  // Under-canopy ambient occlusion strip on trunk
  ctx.fillStyle = rgbaCss(pal.treeOut, 0.55)
  ctx.fillRect(cx - tw / 2, gy - th, tw, 4)

  // Apples stay visible in both Day & Night (hue-shifted deep berry at night for consistency)
  if (options.hasApples) {
    const spots = [
      [-11, 2],
      [8, -2],
      [-2, -6],
      [12, 5],
      [-6, 6],
    ]
    const appleOut = pal.isNight > 0.5 ? '#3B1824' : '#8C2F2B'
    const appleMid = pal.isNight > 0.5 ? '#7A2E3A' : '#D64C42'
    const appleHi = pal.isNight > 0.5 ? '#B85A66' : '#F7A188'
    for (const [ox, oy] of spots) {
      const ax = Math.round(cx + ox * s)
      const ay = Math.round(cy + oy * s)
      ctx.fillStyle = appleOut
      ctx.fillRect(ax - 1, ay, 4, 4)
      ctx.fillStyle = appleMid
      ctx.fillRect(ax, ay, 3, 3)
      ctx.fillStyle = appleHi
      ctx.fillRect(ax, ay, 1, 1)
    }
  }
}

/** Layered Stardew evergreen pine tree with contact shadow */
export function drawStardewPine(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  tall = false,
): void {
  const cx = Math.round(x)
  const gy = Math.round(groundY)
  const extra = tall ? 14 : 0

  fillPixelOval(ctx, cx, gy + 2, 16, 3, rgbaCss(pal.treeOut, 0.3))

  // Trunk
  ctx.fillStyle = rgbCss(pal.trunkOut)
  ctx.fillRect(cx - 4, gy - 14, 8, 14)
  ctx.fillStyle = rgbCss(pal.trunkMid)
  ctx.fillRect(cx - 3, gy - 14, 4, 14)
  ctx.fillStyle = rgbCss(pal.trunkShd)
  ctx.fillRect(cx + 1, gy - 14, 2, 14)

  const tiers = [
    { y: gy - 13, hw: 18, h: 12 },
    { y: gy - 23 - extra * 0.25, hw: 15, h: 12 },
    { y: gy - 33 - extra * 0.5, hw: 11, h: 12 },
    { y: gy - 43 - extra * 0.75, hw: 7, h: 12 },
    { y: gy - 52 - extra, hw: 3, h: 10 },
  ]

  for (const tier of tiers) {
    const ty = Math.round(tier.y)
    // Colored outline triangle
    for (let r = 0; r < tier.h; r += 2) {
      const rw = Math.round(((tier.h - r) / tier.h) * tier.hw)
      ctx.fillStyle = rgbCss(pal.treeOut)
      ctx.fillRect(cx - rw - 1, ty - r - 1, rw * 2 + 2, 3)
    }
    // Fill shaded right, mid left, sunlit edge
    for (let r = 0; r < tier.h; r += 2) {
      const rw = Math.round(((tier.h - r) / tier.h) * tier.hw)
      ctx.fillStyle = rgbCss(pal.treeShd)
      ctx.fillRect(cx, ty - r, rw, 2)
      ctx.fillStyle = rgbCss(pal.treeMid)
      ctx.fillRect(cx - rw, ty - r, rw + 1, 2)
      if (rw >= 4) {
        ctx.fillStyle = rgbCss(pal.treeHi)
        ctx.fillRect(cx - rw, ty - r, Math.max(2, Math.floor(rw * 0.45)), 2)
      }
    }
  }
}

/**
 * Rich Stardew Farmhouse:
 * Stone foundation, wood planks, ambient occlusion under eaves, scalloped terracotta
 * roof shingles, stone chimney with drifting smoke puffs, flower boxes, wooden porch,
 * and warm golden glowing windows that cast light pools onto the grass at dusk/night!
 */
export function drawStardewFarmhouse(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  time: number,
  reducedMotion: boolean,
): void {
  const bx = Math.round(x)
  const gy = Math.round(groundY)
  const isLit = pal.isNight > 0.32

  // Ground contact shadow
  fillPixelOval(ctx, bx + 48, gy + 3, 52, 6, rgbaCss(pal.treeOut, 0.28))

  // Stone chimney
  ctx.fillStyle = isLit ? '#3C323B' : '#5E4B49'
  ctx.fillRect(bx + 68, gy - 64, 11, 24)
  ctx.fillStyle = isLit ? '#554752' : '#8A7670'
  ctx.fillRect(bx + 70, gy - 62, 7, 20)
  ctx.fillStyle = isLit ? '#6C5D68' : '#A8948C'
  ctx.fillRect(bx + 67, gy - 66, 13, 3)

  // Chimney smoke puffs (multi-stage cluster lobes)
  for (let i = 0; i < 4; i++) {
    const cycle = reducedMotion ? i * 0.24 : (time * 0.26 + i * 0.25) % 1
    const sx = Math.round(bx + 72 + cycle * 16 + Math.sin(cycle * 6) * 2)
    const sy = Math.round(gy - 70 - cycle * 26)
    const r = 2.5 + cycle * 4
    const alpha = (1 - cycle) * 0.62
    fillPixelOval(
      ctx,
      sx,
      sy,
      r,
      r * 0.8,
      isLit ? `rgba(176,184,210,${alpha.toFixed(2)})` : `rgba(255,250,240,${alpha.toFixed(2)})`,
    )
  }

  // Main wooden wall (outline -> fill -> plank seams -> eave AO)
  const wallOut = isLit ? '#261D22' : '#4E3124'
  const wallMid = isLit ? '#564742' : '#E8D2AF'
  const wallHi = isLit ? '#695851' : '#F4E4C8'
  const wallShd = isLit ? '#3D3232' : '#C9B08A'

  ctx.fillStyle = wallOut
  ctx.fillRect(bx + 8, gy - 38, 80, 38)
  ctx.fillStyle = wallMid
  ctx.fillRect(bx + 10, gy - 36, 76, 32)
  ctx.fillStyle = wallHi
  ctx.fillRect(bx + 10, gy - 36, 36, 32)
  ctx.fillStyle = wallShd
  ctx.fillRect(bx + 74, gy - 36, 12, 32)

  // Horizontal wood siding grooves
  for (let py = gy - 30; py < gy - 6; py += 6) {
    ctx.fillStyle = wallShd
    ctx.fillRect(bx + 10, py, 76, 1)
  }

  // Ambient occlusion shadow band right beneath roof eave
  ctx.fillStyle = rgbaCss(pal.treeOut, 0.35)
  ctx.fillRect(bx + 10, gy - 36, 76, 4)

  // Stone foundation
  ctx.fillStyle = isLit ? '#3A3A4A' : '#7D7872'
  ctx.fillRect(bx + 9, gy - 7, 78, 7)
  for (let sx = bx + 11; sx < bx + 84; sx += 9) {
    ctx.fillStyle = isLit ? '#525268' : '#A8A298'
    ctx.fillRect(sx, gy - 6, 7, 4)
  }

  // Scalloped terracotta pitched roof
  const roofOut = isLit ? '#2E1A22' : '#5E2421'
  const roofShd = isLit ? '#592B2B' : '#8F3C32'
  const roofMid = isLit ? '#753935' : '#B85140'
  const roofHi = isLit ? '#8F4941' : '#D46E57'

  for (let row = 0; row < 20; row += 2) {
    const hw = 48 - Math.round((row / 20) * 18)
    const y = gy - 38 - row
    ctx.fillStyle = roofOut
    ctx.fillRect(bx + 48 - hw - 1, y - 1, hw * 2 + 2, 3)
    ctx.fillStyle = roofMid
    ctx.fillRect(bx + 48 - hw, y, hw * 2, 2)
    // Highlight left half of roof
    ctx.fillStyle = roofHi
    ctx.fillRect(bx + 48 - hw, y, hw, 1)
    // Scalloped shingle notches every 6px
    if (row % 4 === 0) {
      ctx.fillStyle = roofShd
      for (let tx = bx + 48 - hw + 2; tx < bx + 48 + hw - 2; tx += 6) {
        ctx.fillRect(tx, y + 1, 4, 1)
      }
    }
  }
  // Roof ridge beam
  ctx.fillStyle = roofHi
  ctx.fillRect(bx + 18, gy - 58, 60, 2)

  // Covered wooden porch + steps
  ctx.fillStyle = isLit ? '#3B2822' : '#6B4429'
  ctx.fillRect(bx + 36, gy - 6, 24, 6)
  ctx.fillStyle = isLit ? '#5E4133' : '#9E6E44'
  ctx.fillRect(bx + 38, gy - 5, 20, 2)
  ctx.fillRect(bx + 36, gy - 2, 24, 2)

  // Front wooden door with brass knob & arch
  ctx.fillStyle = wallOut
  ctx.fillRect(bx + 40, gy - 24, 16, 20)
  ctx.fillStyle = isLit ? '#4E3128' : '#7D4E2B'
  ctx.fillRect(bx + 42, gy - 22, 12, 18)
  ctx.fillStyle = isLit ? '#694435' : '#A1693B'
  ctx.fillRect(bx + 43, gy - 21, 5, 16)
  // Door windowpane
  ctx.fillStyle = isLit ? '#F7CB59' : '#9CD0E6'
  ctx.fillRect(bx + 44, gy - 19, 8, 5)
  ctx.fillStyle = '#F2C14E'
  ctx.fillRect(bx + 51, gy - 12, 2, 2)

  // Cozy framed windows with flower boxes underneath
  const drawWindow = (wx: number, wy: number) => {
    ctx.fillStyle = wallOut
    ctx.fillRect(wx - 1, wy - 1, 16, 14)
    ctx.fillStyle = isLit ? '#3A2B26' : '#7A4F2B'
    ctx.fillRect(wx, wy, 14, 12)
    ctx.fillStyle = isLit ? '#F7CB59' : '#9AD0E6'
    ctx.fillRect(wx + 2, wy + 2, 10, 8)
    if (!isLit) {
      // Diagonal sky reflection highlight
      ctx.fillStyle = '#D9F1FA'
      ctx.fillRect(wx + 2, wy + 2, 3, 4)
      ctx.fillRect(wx + 5, wy + 2, 2, 2)
    } else {
      // Bright warm core inside window
      ctx.fillStyle = '#FFF0B5'
      ctx.fillRect(wx + 3, wy + 3, 8, 4)
    }
    // Cross muntins
    ctx.fillStyle = isLit ? '#C98E26' : '#7A4F2B'
    ctx.fillRect(wx + 6, wy + 2, 2, 8)
    ctx.fillRect(wx + 2, wy + 5, 10, 2)

    // Flower box beneath window
    ctx.fillStyle = isLit ? '#4E3128' : '#7D4E2B'
    ctx.fillRect(wx - 1, wy + 12, 16, 4)
    ctx.fillStyle = rgbCss(pal.treeMid)
    ctx.fillRect(wx, wy + 10, 14, 3)
    ctx.fillStyle = '#E66A6A'
    ctx.fillRect(wx + 1, wy + 9, 2, 2)
    ctx.fillRect(wx + 10, wy + 9, 2, 2)
    ctx.fillStyle = '#F7CA4D'
    ctx.fillRect(wx + 5, wy + 9, 3, 2)

    // Warm light pool cast on the porch & grass at dusk/night!
    if (isLit) {
      ctx.fillStyle = `rgba(247,203,89,${(0.18 * pal.isNight).toFixed(2)})`
      fillPixelOval(ctx, wx + 7, gy + 2, 16, 5, `rgba(247,203,89,${(0.18 * pal.isNight).toFixed(2)})`)
      ctx.fillStyle = `rgba(247,203,89,${(0.1 * pal.isNight).toFixed(2)})`
      ctx.fillRect(wx - 2, wy + 13, 18, gy - (wy + 13))
    }
  }

  drawWindow(bx + 18, gy - 28)
  drawWindow(bx + 62, gy - 28)

  // Warm porch lantern
  ctx.fillStyle = '#F7CB59'
  ctx.fillRect(bx + 57, gy - 20, 3, 4)
  if (isLit) {
    fillPixelOval(ctx, bx + 58, gy - 18, 9, 8, `rgba(247,203,89,${(0.22 * pal.isNight).toFixed(2)})`)
  }
}

/** Cozy conical windmill with spinning latticed pixel sails */
export function drawStardewWindmill(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  time: number,
  reducedMotion: boolean,
  angleOverride?: number,
): void {
  const cx = Math.round(x)
  const gy = Math.round(groundY)
  const isLit = pal.isNight > 0.38

  fillPixelOval(ctx, cx, gy + 2, 20, 4, rgbaCss(pal.treeOut, 0.25))

  // Tapered stone/wood tower
  for (let row = 0; row < 54; row += 2) {
    const hw = Math.round(14 - (row / 54) * 5)
    ctx.fillStyle = isLit ? '#261E24' : '#4E3124'
    ctx.fillRect(cx - hw - 1, gy - row - 2, hw * 2 + 2, 2)
    ctx.fillStyle = isLit ? '#4E4345' : '#DEC7A4'
    ctx.fillRect(cx - hw, gy - row - 2, hw * 2, 2)
    ctx.fillStyle = isLit ? '#635657' : '#F2E2C4'
    ctx.fillRect(cx - hw, gy - row - 2, hw, 2)
    if (row % 10 === 0) {
      ctx.fillStyle = isLit ? '#393033' : '#B89E78'
      ctx.fillRect(cx - hw, gy - row - 2, hw * 2, 1)
    }
  }

  // Conical terracotta roof
  for (let row = 0; row < 12; row += 2) {
    const hw = Math.round(11 - (row / 12) * 8)
    ctx.fillStyle = isLit ? '#6E3732' : '#A64B3C'
    ctx.fillRect(cx - hw, gy - 56 - row, hw * 2, 2)
    ctx.fillStyle = isLit ? '#8A4840' : '#CF6651'
    ctx.fillRect(cx - hw, gy - 56 - row, hw, 2)
  }

  // Door
  ctx.fillStyle = isLit ? '#3D281E' : '#7A4F2B'
  ctx.fillRect(cx - 4, gy - 12, 8, 12)
  ctx.fillStyle = '#F7CB59'
  ctx.fillRect(cx + 1, gy - 6, 1, 1)

  // Rotating wooden sails with canvas cloth
  const hubY = gy - 48
  const angle = reducedMotion ? 0.55 : (angleOverride ?? time * 0.55)
  for (let b = 0; b < 4; b++) {
    const a = angle + b * (Math.PI / 2)
    for (let step = 2; step <= 28; step += 2) {
      const bx = Math.round(cx + Math.cos(a) * step)
      const by = Math.round(hubY + Math.sin(a) * step)
      ctx.fillStyle = isLit ? '#523C30' : '#7A5230'
      ctx.fillRect(bx - 1, by - 1, 2, 2)
      if (step >= 8) {
        const px = Math.round(bx - Math.sin(a) * 4)
        const py = Math.round(by + Math.cos(a) * 4)
        ctx.fillStyle = isLit ? '#B0A899' : '#FAF3E3'
        ctx.fillRect(px - 1, py - 1, 4, 4)
        ctx.fillStyle = isLit ? '#8A8177' : '#D9CCB2'
        ctx.fillRect(px, py + 2, 2, 1)
      }
    }
  }
  ctx.fillStyle = '#E3B144'
  ctx.fillRect(cx - 2, hubY - 2, 4, 4)
}

/** Meadow pond with animated sky/sun reflections, lily pads & arched wooden footbridge */
export function drawPondAndBridge(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  time: number,
  reducedMotion: boolean,
): void {
  const cx = Math.round(x)
  const gy = Math.round(groundY) + 12

  // Bank rim (cool wet dirt)
  fillPixelOval(ctx, cx, gy, 54, 13, rgbCss(pal.pathShd))
  // Outer water
  fillPixelOval(ctx, cx, gy + 1, 50, 10, rgbCss(pal.waterDeep))
  // Inner reflective water
  fillPixelOval(ctx, cx, gy + 1, 45, 8, rgbCss(pal.waterMid))

  // Animated horizontal sky/moon shimmer ripples
  for (let r = 0; r < 5; r++) {
    const wave = reducedMotion ? 0 : Math.sin(time * 2.2 + r * 1.6) * 4
    const rx = Math.round(cx - 28 + r * 13 + wave)
    const ry = gy - 2 + (r % 3) * 3
    ctx.fillStyle = rgbCss(pal.waterHi)
    ctx.fillRect(rx, ry, r % 2 === 0 ? 10 : 6, 1)
  }

  // Lily pads with tiny pink blossom
  fillPixelOval(ctx, cx - 26, gy + 2, 5, 2, rgbCss(pal.treeMid))
  fillPixelOval(ctx, cx + 22, gy + 3, 6, 2, rgbCss(pal.treeHi))
  ctx.fillStyle = '#F29EB0'
  ctx.fillRect(cx + 21, gy + 1, 2, 2)

  // Arched wooden footbridge spanning the pond
  ctx.fillStyle = rgbCss(pal.trunkOut)
  ctx.fillRect(cx - 18, gy - 8, 36, 3)
  for (let px = cx - 17; px < cx + 17; px += 4) {
    const arch = Math.round(Math.sin(((px - (cx - 17)) / 34) * Math.PI) * 4)
    ctx.fillStyle = rgbCss(pal.trunkMid)
    ctx.fillRect(px, gy - 6 - arch, 3, 7)
    ctx.fillStyle = rgbCss(pal.pathHi)
    ctx.fillRect(px, gy - 7 - arch, 3, 2)
  }
  // Bridge posts
  ctx.fillStyle = rgbCss(pal.trunkOut)
  ctx.fillRect(cx - 18, gy - 14, 3, 12)
  ctx.fillRect(cx + 15, gy - 14, 3, 12)
  ctx.fillStyle = rgbCss(pal.trunkMid)
  ctx.fillRect(cx - 17, gy - 13, 1, 10)
  ctx.fillRect(cx + 16, gy - 13, 1, 10)
}

/** Iconic Stardew Red Gambrel Barn with cross-braced doors, hay bales & warm lantern */
export function drawStardewBarn(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
): void {
  const bx = Math.round(x)
  const gy = Math.round(groundY)
  const isLit = pal.isNight > 0.35

  fillPixelOval(ctx, bx + 44, gy + 3, 48, 6, rgbaCss(pal.treeOut, 0.28))

  // Main barn body
  const redOut = isLit ? '#2E161E' : '#57201C'
  const redMid = isLit ? '#662C2B' : '#A64236'
  const redHi = isLit ? '#7D3936' : '#C75846'
  const trim = isLit ? '#C9C0AE' : '#FAF3E3'

  ctx.fillStyle = redOut
  ctx.fillRect(bx + 6, gy - 40, 76, 40)
  ctx.fillStyle = redMid
  ctx.fillRect(bx + 8, gy - 38, 72, 36)
  ctx.fillStyle = redHi
  ctx.fillRect(bx + 8, gy - 38, 30, 36)

  // Vertical board-and-batten lines
  ctx.fillStyle = redOut
  for (let px = bx + 16; px < bx + 78; px += 8) {
    ctx.fillRect(px, gy - 38, 1, 36)
  }

  // Gambrel roof silhouette
  for (let r = 0; r < 22; r += 2) {
    const hw = r < 10 ? 44 - r * 1.4 : 30 - (r - 10) * 1.7
    ctx.fillStyle = isLit ? '#241B29' : '#40343A'
    ctx.fillRect(bx + 44 - Math.round(hw) - 1, gy - 40 - r - 1, Math.round(hw) * 2 + 2, 3)
    ctx.fillStyle = isLit ? '#3E3342' : '#635356'
    ctx.fillRect(bx + 44 - Math.round(hw), gy - 40 - r, Math.round(hw) * 2, 2)
  }

  // White cross-braced double barn doors
  ctx.fillStyle = redOut
  ctx.fillRect(bx + 26, gy - 26, 36, 26)
  ctx.fillStyle = isLit ? '#4E2C24' : '#7D4E2B'
  ctx.fillRect(bx + 28, gy - 24, 32, 24)
  ctx.fillStyle = trim
  ctx.fillRect(bx + 28, gy - 24, 32, 2)
  ctx.fillRect(bx + 28, gy - 24, 2, 24)
  ctx.fillRect(bx + 58, gy - 24, 2, 24)
  ctx.fillRect(bx + 43, gy - 24, 2, 24)
  // Diagonal cross braces
  for (let d = 0; d < 12; d += 2) {
    ctx.fillRect(bx + 30 + d, gy - 22 + d * 1.5, 2, 2)
    ctx.fillRect(bx + 46 + d, gy - 22 + d * 1.5, 2, 2)
  }

  // Glowing hayloft window & hanging lantern
  ctx.fillStyle = '#F7CB59'
  ctx.fillRect(bx + 40, gy - 34, 8, 6)
  ctx.fillStyle = trim
  ctx.fillRect(bx + 43, gy - 34, 2, 6)
  if (isLit) {
    fillPixelOval(ctx, bx + 44, gy - 29, 14, 10, `rgba(247,203,89,${(0.22 * pal.isNight).toFixed(2)})`)
    fillPixelOval(ctx, bx + 44, gy + 2, 22, 6, `rgba(247,203,89,${(0.18 * pal.isNight).toFixed(2)})`)
  }

  // Golden hay bales
  const hayX = bx + 84
  ctx.fillStyle = isLit ? '#4D3D22' : '#7D5B26'
  ctx.fillRect(hayX, gy - 11, 18, 11)
  ctx.fillStyle = isLit ? '#8C743B' : '#DBA93B'
  ctx.fillRect(hayX + 1, gy - 10, 16, 9)
  ctx.fillStyle = isLit ? '#B09451' : '#F2CA62'
  ctx.fillRect(hayX + 1, gy - 10, 16, 3)
  ctx.fillStyle = '#7D5B26'
  ctx.fillRect(hayX + 6, gy - 10, 1, 9)
  ctx.fillRect(hayX + 12, gy - 10, 1, 9)
}

/** Wooden twilight lamp post casting a soft warm light pool onto the forest floor */
export function drawLanternPost(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  time: number,
  reducedMotion: boolean,
): void {
  const px = Math.round(x)
  const gy = Math.round(groundY)
  const pulse = reducedMotion ? 1 : 0.88 + Math.sin(time * 2.8 + x) * 0.12
  const glowAmt = Math.max(0, (pal.isNight - 0.18) / 0.82) * pulse

  // Contact shadow
  fillPixelOval(ctx, px + 2, gy + 1, 8, 2, rgbaCss(pal.treeOut, 0.35))

  // Wooden post & hanging arm
  ctx.fillStyle = rgbCss(pal.trunkOut)
  ctx.fillRect(px, gy - 36, 4, 36)
  ctx.fillRect(px, gy - 36, 12, 3)
  ctx.fillStyle = rgbCss(pal.trunkMid)
  ctx.fillRect(px + 1, gy - 35, 2, 35)
  ctx.fillRect(px + 2, gy - 35, 9, 1)

  // Warm ambient light bloom + ground pool
  if (glowAmt > 0.05) {
    fillPixelOval(ctx, px + 11, gy - 29, 22, 20, `rgba(247,203,89,${(0.11 * glowAmt).toFixed(2)})`)
    fillPixelOval(ctx, px + 11, gy - 29, 12, 11, `rgba(255,222,120,${(0.24 * glowAmt).toFixed(2)})`)
    fillPixelOval(ctx, px + 11, gy + 2, 20, 5, `rgba(247,203,89,${(0.22 * glowAmt).toFixed(2)})`)
  }

  // Lantern housing & bright core
  ctx.fillStyle = '#2B2229'
  ctx.fillRect(px + 9, gy - 33, 5, 2)
  ctx.fillRect(px + 9, gy - 26, 5, 2)
  ctx.fillStyle = glowAmt > 0.05 ? '#FFE899' : '#D4C8B4'
  ctx.fillRect(px + 10, gy - 31, 3, 5)
}

/** Starlit animated campfire with warm ground pool, rising sparks, log bench & pixel book! */
export function drawCampfireScene(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time: number,
  reducedMotion: boolean,
  boost = 0,
): void {
  const cx = Math.round(x)
  const gy = Math.round(groundY) + 5
  const flick = reducedMotion ? 0 : Math.floor(time * 7) % 3
  const extra = Math.round(boost * 5)

  // Wide warm campfire light pool on ground
  fillPixelOval(ctx, cx, gy + 2, 48 + flick * 2 + extra * 3, 12 + extra, 'rgba(244,158,62,0.16)')
  fillPixelOval(ctx, cx, gy + 2, 30 + flick + extra * 2, 8 + extra, 'rgba(247,190,82,0.26)')
  fillPixelOval(ctx, cx, gy + 2, 16 + extra, 5, 'rgba(255,226,130,0.36)')

  // Stone ring
  const stones = [-11, -6, -1, 4, 9]
  for (const sx of stones) {
    ctx.fillStyle = '#4B4E61'
    ctx.fillRect(cx + sx, gy, 5, 4)
    ctx.fillStyle = '#7C7F94'
    ctx.fillRect(cx + sx + 1, gy, 3, 2)
  }

  // Crossed logs
  ctx.fillStyle = '#4A2C1D'
  ctx.fillRect(cx - 8, gy - 3, 17, 4)
  ctx.fillStyle = '#784A2C'
  ctx.fillRect(cx - 7, gy - 3, 15, 2)

  // Multi-layer pixel flames
  const fh = (reducedMotion ? 1 : flick) + extra
  ctx.fillStyle = '#CC4E2B'
  ctx.fillRect(cx - 6, gy - 11 - fh, 13, 9 + fh)
  ctx.fillRect(cx - 4, gy - 16 - fh, 9, 6 + Math.floor(extra * 0.5))
  ctx.fillRect(cx - 2, gy - 19 - fh, 4, 4)
  ctx.fillStyle = '#F29B38'
  ctx.fillRect(cx - 4, gy - 9 - fh, 9, 7 + fh)
  ctx.fillRect(cx - 2, gy - 14 - fh, 5, 5)
  ctx.fillStyle = '#FFF0B3'
  ctx.fillRect(cx - 2, gy - 6 - Math.floor(extra * 0.4), 5, 4 + Math.floor(extra * 0.4))

  // Rising golden ember sparks
  if (!reducedMotion) {
    for (let s = 0; s < 6; s++) {
      const cycle = (time * 0.55 + s * 0.167) % 1
      const sx = Math.round(cx + Math.sin(cycle * 8 + s * 2.1) * 9)
      const sy = Math.round(gy - 16 - cycle * 38)
      const alpha = (1 - cycle) * 0.95
      ctx.fillStyle = `rgba(255,224,132,${alpha.toFixed(2)})`
      ctx.fillRect(sx, sy, s % 2 === 0 ? 2 : 1, s % 2 === 0 ? 2 : 1)
    }
  }

  // Cozy log bench beside campfire + tiny resting open book!
  const lx = cx + 26
  fillPixelOval(ctx, lx + 12, gy + 3, 15, 3, 'rgba(15,24,28,0.45)')
  ctx.fillStyle = '#3B241A'
  ctx.fillRect(lx, gy - 6, 24, 9)
  ctx.fillStyle = '#6E462E'
  ctx.fillRect(lx + 1, gy - 5, 22, 7)
  ctx.fillStyle = '#9E6D44'
  ctx.fillRect(lx + 1, gy - 5, 22, 2)
  // Tiny cozy book on log bench
  ctx.fillStyle = '#4E7A45'
  ctx.fillRect(lx + 8, gy - 8, 9, 3)
  ctx.fillStyle = '#FAF3E3'
  ctx.fillRect(lx + 9, gy - 7, 7, 2)
}

/** Organic rounded foreground grass blades & shrub clusters (4th depth plane at 1.35x parallax) */
export function drawForegroundTufts(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  offsetX: number,
  pal: BiomePalette,
): void {
  const tileW = 84
  const shift = ((offsetX % tileW) + tileW) % tileW
  const out = rgbCss(pal.treeOut)
  const shd = rgbCss(pal.treeShd)
  const mid = rgbCss(pal.treeMid)

  for (let tx = -tileW; tx < w + tileW; tx += tileW) {
    const bx = Math.round(tx - shift)

    // Soft low rounded bush cluster (left)
    fillPixelOval(ctx, bx + 8, h - 2, 11, 6, out)
    fillPixelOval(ctx, bx + 8, h - 2, 9, 4, shd)
    fillPixelOval(ctx, bx + 5, h - 4, 5, 2, mid)

    // Tapered organic grass blades (middle)
    ctx.fillStyle = out
    ctx.fillRect(bx + 26, h - 6, 3, 6)
    ctx.fillRect(bx + 29, h - 10, 2, 10)
    ctx.fillRect(bx + 30, h - 12, 1, 3)
    ctx.fillRect(bx + 32, h - 8, 2, 8)
    ctx.fillRect(bx + 33, h - 10, 1, 3)
    ctx.fillStyle = shd
    ctx.fillRect(bx + 29, h - 9, 1, 5)
    ctx.fillRect(bx + 32, h - 7, 1, 4)

    // Smaller soft fern/bush cluster (right) with subtle blossom
    fillPixelOval(ctx, bx + 58, h - 1, 9, 5, out)
    fillPixelOval(ctx, bx + 58, h - 1, 7, 3, shd)
    if (pal.isNight < 0.72) {
      ctx.fillStyle = '#F2C14E'
      ctx.fillRect(bx + 55, h - 5, 2, 2)
      ctx.fillStyle = '#FFF2C4'
      ctx.fillRect(bx + 55, h - 5, 1, 1)
    } else {
      ctx.fillStyle = '#A8B8D8'
      ctx.fillRect(bx + 55, h - 5, 2, 2)
    }
  }
}

/** Adorable Stardew pixel chicken (14x14 silhouette) pecking & walking in whole pixels */
export function drawStardewChicken(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  pal: BiomePalette,
  time: number,
  phase: number,
  variant: 'white' | 'brown',
  reducedMotion: boolean,
): void {
  const walk = reducedMotion ? 0 : Math.round(Math.sin(time * 0.75 + phase) * 8)
  const hop = reducedMotion ? 0 : Math.abs(Math.sin(time * 4.5 + phase)) > 0.85 ? -2 : 0
  const pecking = !reducedMotion && Math.sin(time * 1.6 + phase * 2) > 0.72
  const cx = Math.round(x + walk)
  const cy = Math.round(groundY + 1 + hop)

  // Contact shadow
  fillPixelOval(ctx, cx + 4, groundY + 4, 6, 2, rgbaCss(pal.treeOut, 0.25))

  const out = pal.isNight > 0.5 ? '#262433' : '#574338'
  const body =
    variant === 'white'
      ? pal.isNight > 0.5
        ? '#D8D4CC'
        : '#FFF9EC'
      : pal.isNight > 0.5
        ? '#8C6248'
        : '#C98A55'
  const shd =
    variant === 'white'
      ? pal.isNight > 0.5
        ? '#9E9BA8'
        : '#DFD2BC'
      : pal.isNight > 0.5
        ? '#634336'
        : '#9E623B'

  // Legs
  ctx.fillStyle = '#D6892E'
  ctx.fillRect(cx + 2, cy + 1, 1, 3)
  ctx.fillRect(cx + 6, cy + 1, 1, 3)

  // Rounded body + colored outline
  ctx.fillStyle = out
  ctx.fillRect(cx - 1, cy - 6, 11, 8)
  ctx.fillStyle = body
  ctx.fillRect(cx, cy - 5, 9, 6)
  ctx.fillStyle = shd
  ctx.fillRect(cx + 1, cy - 1, 7, 2)
  // Tail feathers
  ctx.fillStyle = body
  ctx.fillRect(cx - 2, cy - 7, 3, 3)
  // Wing cluster
  ctx.fillStyle = shd
  ctx.fillRect(cx + 2, cy - 4, 4, 2)

  // Head (dips down when pecking!)
  const hx = cx + 7
  const hy = pecking ? cy - 3 : cy - 8
  ctx.fillStyle = out
  ctx.fillRect(hx - 1, hy - 1, 5, 5)
  ctx.fillStyle = body
  ctx.fillRect(hx, hy, 3, 3)
  // Red comb & beak
  ctx.fillStyle = '#D64C42'
  ctx.fillRect(hx + 1, hy - 2, 2, 2)
  ctx.fillStyle = '#E8A53A'
  ctx.fillRect(hx + 3, hy + 1, 2, 2)
  // Tiny eye
  ctx.fillStyle = '#241B22'
  ctx.fillRect(hx + 2, hy + 1, 1, 1)
}

/** Subtle slanted atmospheric god-rays (morning sun shafts / twilight moonlight beams) */
export function drawGodRays(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pal: BiomePalette,
  time: number,
  reducedMotion: boolean,
): void {
  const sway = reducedMotion ? 0 : Math.sin(time * 0.45) * 4
  const isDay = pal.isNight < 0.45
  const color = isDay ? 'rgba(255,248,214,0.055)' : 'rgba(176,196,245,0.045)'
  ctx.fillStyle = color

  const rays = [
    { x: w * 0.62 + sway, width: 22 },
    { x: w * 0.76 - sway * 0.6, width: 14 },
    { x: w * 0.44 + sway * 0.5, width: 18 },
  ]

  for (const ray of rays) {
    for (let y = 0; y < h - 38; y += 4) {
      const rx = Math.round(ray.x - y * 0.28)
      ctx.fillRect(rx, y, ray.width, 4)
    }
  }
}

/** Glowing Stardrop pixel constellation in the open sky for the Skills station */
export function drawStardropConstellation(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  time: number,
  alpha: number,
  reducedMotion: boolean,
): void {
  if (alpha <= 0.05) return
  const pts: [number, number][] = [
    [0, -24],
    [7, -8],
    [22, -6],
    [10, 4],
    [14, 20],
    [0, 11],
    [-14, 20],
    [-10, 4],
    [-22, -6],
    [-7, -8],
  ]

  // Faint constellation lines (stepped pixel segments)
  ctx.fillStyle = `rgba(170,196,255,${(alpha * 0.24).toFixed(2)})`
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i]
    const [x1, y1] = pts[(i + 1) % pts.length]
    const steps = 8
    for (let s = 1; s < steps; s++) {
      const px = Math.round(cx + x0 + ((x1 - x0) * s) / steps)
      const py = Math.round(cy + y0 + ((y1 - y0) * s) / steps)
      ctx.fillRect(px, py, 1, 1)
    }
  }

  // Twinkling constellation stars
  for (let i = 0; i < pts.length; i++) {
    const [ox, oy] = pts[i]
    const twinkle = reducedMotion ? 0.9 : 0.55 + 0.45 * Math.sin(time * 2.4 + i * 0.9)
    const sx = Math.round(cx + ox)
    const sy = Math.round(cy + oy)
    ctx.fillStyle = `rgba(244,197,83,${(alpha * twinkle * 0.3).toFixed(2)})`
    ctx.fillRect(sx - 2, sy - 2, 5, 5)
    ctx.fillStyle = `rgba(255,246,204,${(alpha * twinkle).toFixed(2)})`
    ctx.fillRect(sx - 1, sy - 1, 3, 3)
  }
}

/** Crisp Stardew pixel hover brackets highlighting clickable world props */
export function drawHoverReticle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  time: number,
): void {
  const pulse = Math.round(Math.sin(time * 6))
  const rx = Math.round(x) - 3 - pulse
  const ry = Math.round(y) - 3 - pulse
  const rw = Math.round(w) + 6 + pulse * 2
  const rh = Math.round(h) + 6 + pulse * 2
  const arm = 5

  ctx.fillStyle = 'rgba(244,197,83,0.92)'
  // Top-left
  ctx.fillRect(rx, ry, arm, 2)
  ctx.fillRect(rx, ry, 2, arm)
  // Top-right
  ctx.fillRect(rx + rw - arm, ry, arm, 2)
  ctx.fillRect(rx + rw - 2, ry, 2, arm)
  // Bottom-left
  ctx.fillRect(rx, ry + rh - 2, arm, 2)
  ctx.fillRect(rx, ry + rh - arm, 2, arm)
  // Bottom-right
  ctx.fillRect(rx + rw - arm, ry + rh - 2, arm, 2)
  ctx.fillRect(rx + rw - 2, ry + rh - arm, 2, arm)
}
