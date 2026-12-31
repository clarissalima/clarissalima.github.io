import { mulberry32 } from './palettes'
import { PixelSurface } from './pixelBuffer'

export type ValleyMood = 'day' | 'night'

export interface BakedValleyLayers {
  far: HTMLCanvasElement
  mid: HTMLCanvasElement
  main: HTMLCanvasElement
  fore: HTMLCanvasElement
  chimneys: Array<{ layer: 'mid' | 'main'; x: number; y: number }>
  windows: Array<{ layer: 'mid' | 'main'; x: number; y: number; w: number; h: number }>
  lanterns: Array<{ x: number; y: number }>
  windmills: Array<{ x: number; y: number }>
  ponds: Array<{ x: number; y: number; rx: number; ry: number }>
  campfires: Array<{ x: number; y: number }>
}

export const VALLEY_H = 270
export const FAR_W = 1040
export const MID_W = 1480
export const MAIN_W = 2040
export const FORE_W = 2480

interface ValleyTheme {
  out: number // Crisp dark plum/espresso outline (never pure black)
  peakHi: number
  peakMid: number
  peakShd: number
  farTreeHi: number
  farTreeMid: number
  grassHi: number
  grassBright: number
  grassMid: number
  grassShd: number
  grassDeep: number
  pathHi: number
  pathMid: number
  pathShd: number
  pathDeep: number
  cropHi: number
  cropMid: number
  cropShd: number
  cropDeep: number
  woodHi: number
  woodMid: number
  woodShd: number
  woodDeep: number
  roofPeachHi: number
  roofPeachMid: number
  roofPeachShd: number
  roofTerraHi: number
  roofTerraMid: number
  roofTerraShd: number
  roofSlateHi: number
  roofSlateMid: number
  roofSlateShd: number
  winGlass: number
  winHi: number
  winFrame: number
  stoneHi: number
  stoneMid: number
  stoneShd: number
  waterHi: number
  waterMid: number
  waterDeep: number
  treeRamp: [number, number, number, number, number]
  autumnTreeRamp: [number, number, number, number, number]
  pineRamp: [number, number, number, number, number]
  hedgeRamp: [number, number, number, number, number]
}

/** Rich hue-shifted palette inspired directly by the Etsy Stardew Valley reference! */
const DAY_THEME: ValleyTheme = {
  out: 0x261a24,
  peakHi: 0xc2ebf2,
  peakMid: 0x82c7d9,
  peakShd: 0x5c9fb8,
  farTreeHi: 0x6eaeb0,
  farTreeMid: 0x528f96,
  grassHi: 0xe3e66a,
  grassBright: 0xc2d656,
  grassMid: 0x88b848,
  grassShd: 0x538742,
  grassDeep: 0x2e593d,
  pathHi: 0xe6ab6c,
  pathMid: 0xc47e49,
  pathShd: 0x8c5132,
  pathDeep: 0x543026,
  cropHi: 0xfad264,
  cropMid: 0xeb9532,
  cropShd: 0xc45a24,
  cropDeep: 0x7d3221,
  woodHi: 0xd9a066,
  woodMid: 0xa66941,
  woodShd: 0x754531,
  woodDeep: 0x4d2c28,
  roofPeachHi: 0xfad2c2,
  roofPeachMid: 0xeb9b88,
  roofPeachShd: 0xbf655b,
  roofTerraHi: 0xf2935c,
  roofTerraMid: 0xd4603b,
  roofTerraShd: 0x993a2e,
  roofSlateHi: 0x7d8ca3,
  roofSlateMid: 0x556278,
  roofSlateShd: 0x384154,
  winGlass: 0x8cd4eb,
  winHi: 0xe4f9ff,
  winFrame: 0xf5ebd6,
  stoneHi: 0xb8b5ab,
  stoneMid: 0x87847d,
  stoneShd: 0x595759,
  waterHi: 0xb8ecfa,
  waterMid: 0x5ca4cc,
  waterDeep: 0x366994,
  treeRamp: [0x1f2e2b, 0x214a3b, 0x367047, 0x62a84c, 0xb5db5c],
  autumnTreeRamp: [0x2e2124, 0x4f3829, 0x856032, 0xc7953c, 0xf2d163],
  pineRamp: [0x182629, 0x1a3b38, 0x285c47, 0x458552, 0x7eb862],
  hedgeRamp: [0x192626, 0x1d4036, 0x2c6142, 0x4f8c4a, 0x8dc257],
}

const NIGHT_THEME: ValleyTheme = {
  out: 0x12101c,
  peakHi: 0x465a85,
  peakMid: 0x2e3e66,
  peakShd: 0x1f2b4a,
  farTreeHi: 0x25394f,
  farTreeMid: 0x1b2b3d,
  grassHi: 0x497358,
  grassBright: 0x385e4b,
  grassMid: 0x284a40,
  grassShd: 0x1c3633,
  grassDeep: 0x132426,
  pathHi: 0x7d6250,
  pathMid: 0x5c453c,
  pathShd: 0x3f2e2e,
  pathDeep: 0x281d24,
  cropHi: 0xb87b3b,
  cropMid: 0x8a512a,
  cropShd: 0x5c3224,
  cropDeep: 0x381e1d,
  woodHi: 0x705448,
  woodMid: 0x523b37,
  woodShd: 0x3a282a,
  woodDeep: 0x251a22,
  roofPeachHi: 0x855a60,
  roofPeachMid: 0x633f48,
  roofPeachShd: 0x442a36,
  roofTerraHi: 0x8c4d41,
  roofTerraMid: 0x693532,
  roofTerraShd: 0x472327,
  roofSlateHi: 0x4c5875,
  roofSlateMid: 0x343d54,
  roofSlateShd: 0x22283b,
  winGlass: 0xfac952,
  winHi: 0xfff5c4,
  winFrame: 0x543c32,
  stoneHi: 0x656c82,
  stoneMid: 0x484e63,
  stoneShd: 0x303547,
  waterHi: 0x7890c4,
  waterMid: 0x344a7a,
  waterDeep: 0x1c294a,
  treeRamp: [0x101821, 0x132629, 0x1d3b38, 0x2e5c4a, 0x4c825e],
  autumnTreeRamp: [0x191521, 0x302326, 0x4f3529, 0x7a4e32, 0xa87240],
  pineRamp: [0x0f1721, 0x112429, 0x1a383a, 0x2a544c, 0x427862],
  hedgeRamp: [0x0e161f, 0x122628, 0x1b3a36, 0x2c5746, 0x477a58],
}

/** Paint a sculpted rolling grass terrace with tufted vertical grass strokes (ZERO flat bars!) */
function paintTuftedTerrace(
  s: PixelSurface,
  yBaseFn: (x: number) => number,
  yEnd: number,
  theme: ValleyTheme,
  seed: number,
  brightTop = true,
): void {
  const rng = mulberry32(seed)
  for (let x = 0; x < s.w; x++) {
    const crest = Math.round(yBaseFn(x))
    // Organic tufted top silhouette (2px alternating grass blades)
    const tuft = ((x * 7 + Math.floor(Math.sin(x * 0.25) * 3)) % 3) - 1
    const y0 = Math.max(0, crest + tuft)
    const span = Math.max(1, yEnd - y0)

    for (let y = y0; y < Math.min(s.h, yEnd); y++) {
      const depth = (y - y0) / span
      // Organic 2x3 grass blade cluster modulation
      const bx = Math.floor(x / 2)
      const by = Math.floor(y / 3)
      const wave =
        Math.sin(bx * 0.9 + by * 1.4 + seed) * 0.16 +
        Math.cos(bx * 0.35 - by * 0.7) * 0.12
      const v = depth + wave

      let col = theme.grassMid
      if (brightTop && v < 0.2) col = theme.grassHi
      else if (v < 0.44) col = theme.grassBright
      else if (v < 0.72) col = theme.grassMid
      else if (v < 0.9) col = theme.grassShd
      else col = theme.grassDeep

      s.px(x, y, col)
    }

    // Crisp sunlit tuft tips & tiny dark crease along crest
    if (brightTop && x % 2 === 0) {
      s.px(x, y0, theme.grassHi)
      if (x % 4 === 0 && y0 + 2 < s.h) {
        s.px(x, y0 + 2, theme.grassBright)
      }
    }
  }

  // Scatter organic 3px grass tuft blades & occasional clover across the terrace
  const count = Math.round(s.w * 0.32)
  for (let i = 0; i < count; i++) {
    const gx = Math.floor(rng() * (s.w - 4)) + 2
    const crest = Math.round(yBaseFn(gx))
    const gy = crest + 4 + Math.floor(rng() * Math.max(4, yEnd - crest - 8))
    if (gy >= s.h - 2) continue
    const isLight = gy < crest + 18
    const col = isLight ? theme.grassHi : theme.grassShd
    s.px(gx, gy, col)
    s.px(gx + 1, gy - 1, col)
    s.px(gx + 2, gy, col)
    if (rng() > 0.88) {
      // Tiny wildflower dot with leaf
      const fCol = rng() > 0.5 ? 0xfaf0b8 : rng() > 0.5 ? 0xf59eb0 : 0xffffff
      s.rect(gx, gy - 2, 2, 2, fCol)
    }
  }
}

/** Paint a rich S-curving ochre dirt path with stepping pebbles, shaded edges & overhanging grass */
function paintWindingPath(
  s: PixelSurface,
  pts: Array<[number, number, number]>, // [x, y, halfWidth]
  theme: ValleyTheme,
  seed: number,
): void {
  const rng = mulberry32(seed)
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0, w0] = pts[i]
    const [x1, y1, w1] = pts[i + 1]
    const dist = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))
    const steps = Math.max(1, Math.ceil(dist * 1.3))
    for (let st = 0; st <= steps; st++) {
      const t = st / steps
      const cx = Math.round(x0 + (x1 - x0) * t)
      const cy = Math.round(y0 + (y1 - y0) * t)
      const hw = Math.round(w0 + (w1 - w0) * t)

      // Dark earth outer border
      s.oval(cx, cy + 1, hw + 2, Math.max(2, hw * 0.48 + 1), theme.pathDeep)
      // Shaded dirt
      s.oval(cx, cy, hw + 1, Math.max(2, hw * 0.45), theme.pathShd)
      // Main warm ochre path
      s.oval(cx, cy - 1, hw, Math.max(1.5, hw * 0.38), theme.pathMid)
      // Sunlit center ridge / stepped cobblestone detail every 3 steps!
      if (st % 3 === 0) {
        const px = cx + Math.round((rng() - 0.5) * hw * 0.45)
        s.rect(px - 2, cy - 1, Math.max(3, Math.round(hw * 0.72)), 2, theme.pathHi)
        s.rect(px - 2, cy + 1, Math.max(2, Math.round(hw * 0.6)), 1, theme.pathShd)
      }
      // Occasional grass blade poking softly over the path border
      if (st % 7 === 0) {
        s.px(cx - hw - 1, cy, theme.grassMid)
        s.px(cx + hw + 1, cy - 1, theme.grassBright)
      }
    }
  }
}

/** Paint a rustic Stardew split-rail wooden fence with crisp outlines and grass tufts at bases */
function paintRusticFence(
  s: PixelSurface,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  theme: ValleyTheme,
  postSpacing = 12,
): void {
  const dx = x1 - x0
  const dy = y1 - y0
  const len = Math.hypot(dx, dy)
  if (len < 4) return

  // Horizontal wooden rails (dark outline + warm rail)
  for (const offset of [-6, -3]) {
    s.line(x0, y0 + offset - 1, x1, y1 + offset - 1, theme.out, 1)
    s.line(x0, y0 + offset + 1, x1, y1 + offset + 1, theme.out, 1)
    s.line(x0, y0 + offset, x1, y1 + offset, theme.woodMid, 1)
  }

  // Vertical posts
  const count = Math.max(2, Math.floor(len / postSpacing) + 1)
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1)
    const px = Math.round(x0 + dx * t)
    const py = Math.round(y0 + dy * t)
    s.rect(px - 1, py - 9, 4, 11, theme.out)
    s.rect(px, py - 8, 2, 9, theme.woodMid)
    s.px(px, py - 8, theme.woodHi)
    s.px(px + 1, py - 4, theme.woodShd)
    // Grass tuft gripping the foot of the post
    s.px(px - 1, py + 1, theme.grassShd)
    s.px(px + 2, py + 1, theme.grassBright)
  }
}

/** Paint a full-bodied Stardew tree with forked bark trunk, root flare, shadow & clustered canopy */
function paintDetailedTree(
  s: PixelSurface,
  cx: number,
  groundY: number,
  rx: number,
  ry: number,
  trunkH: number,
  ramp: [number, number, number, number, number],
  theme: ValleyTheme,
  seed: number,
  blossomHex?: number,
): void {
  const x = Math.round(cx)
  const gy = Math.round(groundY)

  // Ground ambient occlusion shadow
  s.oval(x, gy + 2, rx * 0.9, Math.max(3, rx * 0.25), theme.grassDeep, 140)

  // Tapered trunk with crisp 1px dark outline, bark grain & Y-forked limbs
  const halfW = Math.max(2, Math.round(rx * 0.16))
  for (let row = 0; row < trunkH; row++) {
    const y = gy - row
    const flare = row < 4 ? Math.round((4 - row) * 0.7) : 0
    const hw = halfW + flare
    s.rect(x - hw - 1, y, hw * 2 + 2, 1, theme.out)
    s.rect(x - hw, y, hw * 2, 1, theme.woodMid)
    s.rect(x - hw, y, Math.max(1, hw - 1), 1, theme.woodHi)
    s.rect(x + Math.max(0, hw - 2), y, 2, 1, theme.woodShd)
  }
  // Forked upper branches peeking just beneath canopy
  s.line(x - 1, gy - trunkH + 2, x - Math.round(rx * 0.42), gy - trunkH - 5, theme.out, 2)
  s.line(x + 1, gy - trunkH + 2, x + Math.round(rx * 0.42), gy - trunkH - 5, theme.out, 2)
  s.line(x - 1, gy - trunkH + 2, x - Math.round(rx * 0.38), gy - trunkH - 4, theme.woodShd, 1)
  s.line(x + 1, gy - trunkH + 2, x + Math.round(rx * 0.38), gy - trunkH - 4, theme.woodShd, 1)

  // Clustered organic Stardew canopy
  s.foliageCanopy(x, gy - trunkH - ry * 0.58, rx, ry, ramp, seed, blossomHex)
}

/** Paint a multi-tiered clustered Stardew pine tree with dark outline & directional hue-shifting */
function paintDetailedPine(
  s: PixelSurface,
  cx: number,
  groundY: number,
  width: number,
  height: number,
  theme: ValleyTheme,
  seed: number,
): void {
  const x = Math.round(cx)
  const gy = Math.round(groundY)
  const [cOut, cDeep, cShd, cMid, cHi] = theme.pineRamp
  const rng = mulberry32(seed)

  s.oval(x, gy + 2, width * 0.65, 3, theme.grassDeep, 150)

  // Bark trunk
  s.rect(x - 3, gy - 11, 6, 12, theme.out)
  s.rect(x - 2, gy - 10, 2, 10, theme.woodMid)
  s.rect(x, gy - 10, 2, 10, theme.woodShd)

  // 5 organic scalloped evergreen tiers (bottom to top)
  const tiers = 5
  for (let t = 0; t < tiers; t++) {
    const frac = t / (tiers - 1)
    const ty = Math.round(gy - 9 - frac * (height - 14))
    const tierH = Math.round((height / tiers) * 1.15)
    const tierHW = Math.max(3, Math.round((width * 0.52) * (1 - frac * 0.72)))

    for (let r = 0; r < tierH; r++) {
      const rf = r / Math.max(1, tierH)
      const hw = Math.max(1, Math.round(tierHW * (1 - rf * 0.88)))
      const y = ty - r
      // Scalloped bough notch on bottom rows
      const notch = r < 2 && hw > 4 ? 1 : 0
      s.rect(x - hw - 1, y, hw * 2 + 2, 1, cOut)
      s.rect(x - hw, y, hw * 2, 1, cShd)
      // Lit left flank
      s.rect(x - hw, y, Math.max(1, hw), 1, cMid)
      if (hw > 3 && rf > 0.22) {
        s.rect(x - hw + 1, y, Math.max(1, Math.floor(hw * 0.45)), 1, cHi)
      }
      // Deep shadow under tier lip
      if (r === 0) {
        s.rect(x - hw + notch, y, Math.max(1, hw * 2 - notch * 2), 1, cDeep)
      }
    }

    // Small needle cluster accent on left edge
    if (rng() > 0.35 && tierHW > 5) {
      s.rect(x - tierHW + 2, ty - 2, 2, 2, cHi)
    }
  }
  s.px(x, gy - height, cOut)
  s.px(x, gy - height + 1, cHi)
}

/** Paint a lush multi-tone harvest crop field (golden-orange wheat/marigolds/pumpkins like the reference!) */
function paintHarvestCropField(
  s: PixelSurface,
  x0: number,
  y0: number,
  w: number,
  h: number,
  theme: ValleyTheme,
  seed: number,
): void {
  const rng = mulberry32(seed)

  // Rich dark soil + green undergrowth base
  s.rect(x0, y0, w, h, theme.grassDeep)
  for (let y = y0; y < y0 + h; y += 3) {
    s.rect(x0, y, w, 1, theme.grassShd)
  }

  // Softly break up the straight top border with overlapping meadow tufts
  for (let gx = x0; gx < x0 + w; gx += 3) {
    const overhang = Math.floor(rng() * 3)
    s.rect(gx, y0 - 1, 3, 2 + overhang, rng() > 0.45 ? theme.grassMid : theme.grassBright)
  }

  // Dense staggered organic harvest stalks/clusters (row by row, back to front!)
  for (let ry = y0 + 4; ry < y0 + h - 2; ry += 4) {
    for (let rx = x0 + 2; rx < x0 + w - 3; rx += 4) {
      const jx = rx + Math.round((rng() - 0.5) * 2)
      const jy = ry + Math.round((rng() - 0.5) * 1.5)
      // Green stem base
      s.rect(jx, jy + 1, 2, 3, theme.grassShd)
      s.px(jx + 2, jy + 2, theme.grassDeep)
      // Sculpted golden-orange crop head (outline -> deep -> mid -> warm sunlit tip)
      s.rect(jx - 1, jy - 3, 4, 5, theme.out, 155)
      s.rect(jx, jy - 2, 3, 4, theme.cropDeep)
      s.rect(jx, jy - 3, 3, 3, theme.cropShd)
      s.rect(jx, jy - 3, 2, 2, theme.cropMid)
      if (rng() > 0.3) {
        s.px(jx, jy - 3, theme.cropHi)
        s.px(jx + 1, jy - 4, theme.cropHi)
      }
    }
  }
}

/**
 * Paint a richly detailed 3/4-perspective Stardew Valley Cottage (matching the Etsy reference!):
 * - Shaded wooden gable wall on left + sunlit plank/shingled roof face on right
 * - Individually drawn scalloped roof tile rows + white/cream eave trim
 * - Crisp 1px dark espresso outline around every architectural contour
 * - Multi-pane windows with sky reflection (day) or glowing warm amber (night)
 * - Porch railing, wooden steps, flower beds & garden bushes hugging the foundation!
 */
function paint3DCottage(
  s: PixelSurface,
  x: number,
  groundY: number,
  options: {
    scale?: number
    roofStyle: 'peach' | 'terracotta' | 'slate'
    twinChimney?: boolean
    sideShed?: boolean
    gambrel?: boolean
    seed: number
  },
  theme: ValleyTheme,
  meta: {
    layer: 'mid' | 'main'
    chimneys: BakedValleyLayers['chimneys']
    windows: BakedValleyLayers['windows']
  },
): void {
  const sc = options.scale ?? 1
  const bx = Math.round(x)
  const gy = Math.round(groundY)
  const gW = Math.round(32 * sc) // Left gable wall width
  const fW = Math.round(44 * sc) // Right front/side width
  const wallH = Math.round(24 * sc)
  const roofH = Math.round(20 * sc)
  const totalW = gW + fW

  const roofHi =
    options.roofStyle === 'peach'
      ? theme.roofPeachHi
      : options.roofStyle === 'terracotta'
        ? theme.roofTerraHi
        : theme.roofSlateHi
  const roofMid =
    options.roofStyle === 'peach'
      ? theme.roofPeachMid
      : options.roofStyle === 'terracotta'
        ? theme.roofTerraMid
        : theme.roofSlateMid
  const roofShd =
    options.roofStyle === 'peach'
      ? theme.roofPeachShd
      : options.roofStyle === 'terracotta'
        ? theme.roofTerraShd
        : theme.roofSlateShd

  // Ground contact shadow
  s.oval(bx + totalW * 0.5, gy + 2, totalW * 0.58, 5 * sc, theme.grassDeep, 160)

  // Optional rustic wooden side shed attached on left (like the hilltop cottage in the reference!)
  if (options.sideShed) {
    const sw = Math.round(16 * sc)
    const sh = Math.round(14 * sc)
    s.rect(bx - sw - 1, gy - sh - 1, sw + 2, sh + 2, theme.out)
    s.rect(bx - sw, gy - sh, sw, sh, theme.roofSlateMid)
    for (let sx = bx - sw + 2; sx < bx; sx += 3) {
      s.rect(sx, gy - sh, 1, sh, theme.roofSlateShd)
    }
    // Slanted shed roof
    for (let r = 0; r < 5; r++) {
      s.line(bx - sw - 2, gy - sh - r + 2, bx, gy - sh - r - 2, r === 4 ? theme.out : theme.roofSlateHi, 1)
    }
  }

  // Stone/brick chimney(s) peeking behind roof ridge
  const chX = bx + gW + Math.round(fW * 0.34)
  const chY = gy - wallH - roofH - Math.round(6 * sc)
  const drawChimney = (cx: number) => {
    const cw = Math.max(5, Math.round(6 * sc))
    const ch = Math.max(8, Math.round(10 * sc))
    s.rect(cx - 1, chY - 1, cw + 2, ch + 2, theme.out)
    s.rect(cx, chY, cw, ch, theme.stoneMid)
    s.rect(cx, chY, Math.max(2, Math.floor(cw * 0.5)), ch, theme.stoneHi)
    s.rect(cx - 1, chY, cw + 2, 2, theme.stoneShd)
    meta.chimneys.push({ layer: meta.layer, x: cx + Math.floor(cw / 2), y: chY - 1 })
  }
  drawChimney(chX)
  if (options.twinChimney) {
    drawChimney(chX + Math.round(9 * sc))
  }

  // 1. LEFT GABLE WALL (shaded warm cedar with horizontal plank lines)
  s.rect(bx - 1, gy - wallH - 1, gW + 2, wallH + 2, theme.out)
  s.rect(bx, gy - wallH, gW, wallH, theme.woodShd)
  for (let py = gy - wallH + 3; py < gy - 2; py += 3) {
    s.rect(bx, py, gW, 1, theme.woodDeep)
    s.rect(bx + 1, py - 1, gW - 2, 1, theme.woodMid, 120)
  }

  // Triangular/Gambrel gable apex above left wall
  const apexX = bx + Math.round(gW * 0.5)
  for (let r = 0; r < roofH; r++) {
    const rf = r / Math.max(1, roofH)
    const widthFrac = options.gambrel
      ? rf < 0.52
        ? 1 - rf * 0.55
        : Math.max(0, 0.71 - (rf - 0.52) * 1.48)
      : 1 - rf
    const hw = Math.round((gW * 0.5) * widthFrac)
    const y = gy - wallH - r
    s.rect(apexX - hw - 1, y, hw * 2 + 2, 1, theme.out)
    s.rect(apexX - hw, y, hw * 2, 1, r % 3 === 0 ? theme.woodDeep : theme.woodShd)
  }

  // 2. RIGHT FRONT WALL (warmer sunlit timber planks + stone base!)
  const fx = bx + gW
  s.rect(fx - 1, gy - wallH - 1, fW + 2, wallH + 2, theme.out)
  s.rect(fx, gy - wallH, fW, wallH, theme.woodMid)
  s.rect(fx, gy - wallH, fW, Math.round(wallH * 0.45), theme.woodHi, 110)
  // Vertical/horizontal timber seams
  for (let py = gy - wallH + 3; py < gy - 4; py += 3) {
    s.rect(fx, py, fW, 1, theme.woodShd)
  }
  // Stone foundation strip
  s.rect(bx, gy - 4, totalW, 4, theme.stoneShd)
  for (let sx = bx + 1; sx < bx + totalW - 3; sx += 5) {
    s.rect(sx, gy - 3, 4, 2, theme.stoneMid)
    s.px(sx, gy - 3, theme.stoneHi)
  }
  // Deep ambient occlusion shadow under roof eave overhang
  s.rect(fx, gy - wallH, fW, 3, theme.out, 120)

  // 3. ANGLED 3/4 SHINGLED ROOF SLOPE (individual course tiles + scalloped bright eave trim!)
  for (let r = 0; r <= roofH; r++) {
    const rf = r / Math.max(1, roofH)
    const widthFrac = options.gambrel
      ? rf < 0.52
        ? 1 - rf * 0.55
        : Math.max(0, 0.71 - (rf - 0.52) * 1.48)
      : 1 - rf
    const leftEdge = apexX + Math.round((gW * 0.5) * widthFrac) - 2
    const slopeW = fW + 5
    const y = gy - wallH - r + 1

    // Crisp outline on top/bottom/sides of roof (matches exact slope width fW + 5!)
    if (r === roofH) {
      s.rect(apexX - 1, y - 1, slopeW + 2, 2, theme.out)
    }
    s.px(leftEdge - 1, y, theme.out)
    s.px(leftEdge + slopeW, y, theme.out)

    // Base shingle color gradient (sunlit top -> rich mid -> shaded eave)
    const baseCol = rf > 0.62 ? roofHi : rf > 0.2 ? roofMid : roofShd
    s.rect(leftEdge, y, slopeW, 1, baseCol)

    // Individual tile notches & highlights every 4px vertically!
    if (r > 1 && r < roofH - 1 && r % 3 === 0) {
      const stagger = ((r / 3) % 2) * 3
      for (let tx = leftEdge + 2 + stagger; tx < leftEdge + slopeW - 2; tx += 6) {
        s.rect(tx, y, 4, 1, roofShd)
        s.px(tx, y - 1, roofHi)
      }
    }
  }
  // Left gable fascia bargeboard trim (crisp roof outline over gable!)
  s.line(bx - 2, gy - wallH + 1, apexX, gy - wallH - roofH, theme.out, 2)
  s.line(bx - 1, gy - wallH + 1, apexX, gy - wallH - roofH + 1, roofHi, 1)
  // Scalloped eave edge along bottom of roof slope
  const eaveY = gy - wallH + 2
  for (let ex = fx - 2; ex < fx + fW + 3; ex += 4) {
    s.rect(ex, eaveY, 3, 2, theme.out)
    s.rect(ex, eaveY - 1, 3, 2, roofHi)
  }

  // 4. WINDOWS & DOOR (multi-pane sky-blue in day, glowing warm amber at night!)
  const drawPaneWindow = (wx: number, wy: number, ww: number, wh: number) => {
    s.rect(wx - 1, wy - 1, ww + 2, wh + 2, theme.out)
    s.rect(wx, wy, ww, wh, theme.winFrame)
    s.rect(wx + 1, wy + 1, ww - 2, wh - 2, theme.winGlass)
    // Top-left crisp glass reflection glint
    s.rect(wx + 1, wy + 1, Math.max(2, Math.floor((ww - 2) * 0.45)), 2, theme.winHi)
    // Cross muntin bars
    s.rect(wx + Math.floor(ww / 2), wy + 1, 1, wh - 2, theme.out)
    s.rect(wx + 1, wy + Math.floor(wh / 2), ww - 2, 1, theme.out)
    // Little wooden sill
    s.rect(wx - 1, wy + wh, ww + 2, 2, theme.out)
    s.rect(wx, wy + wh, ww, 1, theme.winFrame)
    meta.windows.push({ layer: meta.layer, x: wx + 1, y: wy + 1, w: ww - 2, h: wh - 2 })
  }

  // Gable attic window
  const aw = Math.max(6, Math.round(8 * sc))
  const ah = Math.max(6, Math.round(7 * sc))
  drawPaneWindow(apexX - Math.floor(aw / 2), gy - wallH - Math.round(roofH * 0.56), aw, ah)

  // Gable main door + steps (warm wood door with upper glass pane)
  const dw = Math.max(8, Math.round(10 * sc))
  const dh = Math.max(12, Math.round(15 * sc))
  const dx = bx + Math.round((gW - dw) * 0.5)
  s.rect(dx - 1, gy - dh - 1, dw + 2, dh + 1, theme.out)
  s.rect(dx, gy - dh, dw, dh, theme.woodDeep)
  s.rect(dx + 1, gy - dh + 1, dw - 2, dh - 1, theme.woodMid)
  s.rect(dx + 2, gy - dh + 2, dw - 4, Math.max(4, Math.round(5 * sc)), theme.winGlass)
  s.px(dx + dw - 3, gy - Math.round(dh * 0.42), 0xf4c553)
  meta.windows.push({ layer: meta.layer, x: dx + 2, y: gy - dh + 2, w: dw - 4, h: 4 })

  // Front face windows
  const fw1 = Math.max(8, Math.round(10 * sc))
  const fh1 = Math.max(7, Math.round(9 * sc))
  drawPaneWindow(fx + Math.round(6 * sc), gy - wallH + Math.round(7 * sc), fw1, fh1)
  if (fW >= 34) {
    drawPaneWindow(fx + fW - fw1 - Math.round(6 * sc), gy - wallH + Math.round(7 * sc), fw1, fh1)
  }

  // 5. COZY GARDEN SHRUBS & FLOWER BEDS tucked along foundation
  const rng = mulberry32(options.seed + 77)
  s.foliageCanopy(bx - 3, gy - 2, 7 * sc, 5 * sc, theme.hedgeRamp, options.seed + 11, 0xf29eb4)
  s.foliageCanopy(fx + fW - 4, gy - 2, 8 * sc, 5 * sc, theme.hedgeRamp, options.seed + 23, 0xfad264)
  // Tiny front porch wooden planter railing
  const railX = fx + Math.round(fW * 0.35)
  const railW = Math.round(fW * 0.48)
  s.rect(railX, gy - 5, railW, 5, theme.out)
  s.rect(railX + 1, gy - 4, railW - 2, 3, theme.woodMid)
  s.rect(railX + 1, gy - 4, railW - 2, 1, theme.woodHi)
  // Blossoms peeking above planter
  for (let px = railX + 2; px < railX + railW - 3; px += 4) {
    const fcol = rng() > 0.5 ? 0xf58c9d : 0xfad264
    s.rect(px, gy - 7, 3, 2, theme.grassShd)
    s.rect(px, gy - 8, 2, 2, fcol)
  }
}

/** Paint a classic 3/4 Stardew Red Gambrel Barn + Timber Silo + Golden Hay Bales */
function paint3DRedBarn(
  s: PixelSurface,
  x: number,
  groundY: number,
  theme: ValleyTheme,
  meta: {
    windows: BakedValleyLayers['windows']
    lanterns: BakedValleyLayers['lanterns']
  },
): void {
  const bx = Math.round(x)
  const gy = Math.round(groundY)

  // Ground shadow
  s.oval(bx + 46, gy + 3, 56, 7, theme.grassDeep, 165)

  // Cylindrical timber/stone silo tucked behind right side
  const sx = bx + 78
  s.rect(sx - 1, gy - 54, 18, 55, theme.out)
  s.rect(sx, gy - 53, 16, 53, theme.stoneMid)
  s.rect(sx, gy - 53, 7, 53, theme.stoneHi)
  s.rect(sx + 12, gy - 53, 4, 53, theme.stoneShd)
  for (let sy = gy - 46; sy < gy - 4; sy += 8) {
    s.rect(sx, sy, 16, 1, theme.out)
  }
  s.oval(sx + 8, gy - 54, 9, 6, theme.out)
  s.oval(sx + 8, gy - 54, 8, 5, theme.roofSlateMid)
  s.oval(sx + 6, gy - 55, 4, 3, theme.roofSlateHi)

  // Main barn red siding (front gambrel + angled right flank)
  const redOut = theme.out
  const redHi = theme.roofTerraHi
  const redMid = theme.roofTerraMid
  const redShd = theme.roofTerraShd
  const trim = theme.winFrame

  // Left/front face
  s.rect(bx, gy - 34, 48, 35, redOut)
  s.rect(bx + 1, gy - 33, 46, 33, redMid)
  s.rect(bx + 1, gy - 33, 22, 33, redHi, 115)
  for (let px = bx + 6; px < bx + 46; px += 5) {
    s.rect(px, gy - 33, 1, 33, redShd)
  }
  // Right shaded 3/4 side wall
  s.rect(bx + 47, gy - 34, 32, 35, redOut)
  s.rect(bx + 48, gy - 33, 30, 33, redShd)
  for (let px = bx + 53; px < bx + 77; px += 5) {
    s.rect(px, gy - 33, 1, 33, theme.woodDeep)
  }

  // Gambrel gable + pitched dark-slate roof slope
  const cx = bx + 24
  for (let r = 0; r < 24; r++) {
    const rf = r / 24
    const wf = rf < 0.52 ? 1 - rf * 0.55 : Math.max(0, 0.71 - (rf - 0.52) * 1.48)
    const hw = Math.round(24 * wf)
    const y = gy - 34 - r
    // Front red gable
    s.rect(cx - hw - 1, y, hw * 2 + 2, 1, redOut)
    s.rect(cx - hw, y, hw * 2, 1, r % 4 === 0 ? redShd : redMid)
    // Right roof slope
    const rx = cx + hw
    s.rect(rx, y, 33, 1, rf > 0.55 ? theme.roofSlateHi : theme.roofSlateMid)
    s.px(rx + 33, y, redOut)
    if (r % 4 === 0) {
      for (let tx = rx + 2; tx < rx + 30; tx += 6) {
        s.rect(tx, y, 4, 1, theme.roofSlateShd)
      }
    }
  }
  // Crisp white gable trim & ridge
  s.rect(cx - 1, gy - 59, 36, 2, redOut)
  s.rect(cx, gy - 58, 34, 1, theme.roofSlateHi)

  // Cream cross-braced double barn doors
  s.rect(bx + 9, gy - 23, 30, 23, redOut)
  s.rect(bx + 10, gy - 22, 28, 22, theme.woodShd)
  s.rect(bx + 10, gy - 22, 28, 2, trim)
  s.rect(bx + 10, gy - 22, 2, 22, trim)
  s.rect(bx + 36, gy - 22, 2, 22, trim)
  s.rect(bx + 23, gy - 22, 2, 22, trim)
  s.line(bx + 11, gy - 21, bx + 22, gy - 1, trim, 1)
  s.line(bx + 22, gy - 21, bx + 11, gy - 1, trim, 1)
  s.line(bx + 25, gy - 21, bx + 36, gy - 1, trim, 1)
  s.line(bx + 36, gy - 21, bx + 25, gy - 1, trim, 1)

  // Glowing hayloft window & hanging barn lantern
  s.rect(cx - 6, gy - 44, 12, 10, redOut)
  s.rect(cx - 5, gy - 43, 10, 8, trim)
  s.rect(cx - 4, gy - 42, 8, 6, 0xfac952)
  s.rect(cx - 3, gy - 41, 4, 3, 0xfff5c4)
  meta.windows.push({ layer: 'main', x: cx - 4, y: gy - 42, w: 8, h: 6 })
  meta.lanterns.push({ x: cx, y: gy - 26 })

  // Golden hay bales & bush
  const hx = bx + 84
  s.rect(hx - 1, gy - 11, 20, 12, theme.out)
  s.rect(hx, gy - 10, 18, 10, theme.cropMid)
  s.rect(hx, gy - 10, 18, 3, theme.cropHi)
  s.rect(hx + 5, gy - 10, 1, 10, theme.woodDeep)
  s.rect(hx + 12, gy - 10, 1, 10, theme.woodDeep)
  s.rect(hx + 4, gy - 17, 13, 8, theme.out)
  s.rect(hx + 5, gy - 16, 11, 6, theme.cropMid)
  s.rect(hx + 5, gy - 16, 11, 2, theme.cropHi)
}

/** Paint a tapered stone-and-timber windmill tower base (rotating sails render live on top!) */
function paintWindmillTower(
  s: PixelSurface,
  cx: number,
  groundY: number,
  theme: ValleyTheme,
  windmills: BakedValleyLayers['windmills'],
): void {
  const x = Math.round(cx)
  const gy = Math.round(groundY)
  s.oval(x, gy + 2, 18, 4, theme.grassDeep, 150)

  for (let row = 0; row < 48; row++) {
    const hw = Math.round(13 - (row / 48) * 4.5)
    const y = gy - row
    s.rect(x - hw - 1, y, hw * 2 + 2, 1, theme.out)
    s.rect(x - hw, y, hw * 2, 1, theme.woodMid)
    s.rect(x - hw, y, hw, 1, theme.woodHi)
    if (row % 9 === 0) {
      s.rect(x - hw, y, hw * 2, 1, theme.woodShd)
    }
  }
  // Conical terracotta roof cap
  for (let row = 0; row < 12; row++) {
    const hw = Math.max(1, Math.round(10 - (row / 12) * 8))
    const y = gy - 48 - row
    s.rect(x - hw - 1, y, hw * 2 + 2, 1, theme.out)
    s.rect(x - hw, y, hw * 2, 1, theme.roofTerraMid)
    s.rect(x - hw, y, Math.max(1, hw), 1, theme.roofTerraHi)
  }
  // Arched door
  s.rect(x - 4, gy - 12, 9, 12, theme.out)
  s.rect(x - 3, gy - 11, 7, 11, theme.woodDeep)
  s.rect(x - 2, gy - 10, 3, 10, theme.woodShd)
  s.px(x + 2, gy - 6, 0xf4c553)

  windmills.push({ x, y: gy - 44 })
}

/** Paint a crystalline meadow brook/pond with mossy stones, lily pads & arched wood-stone bridge */
function paintMeadowBrookAndBridge(
  s: PixelSurface,
  cx: number,
  gy: number,
  theme: ValleyTheme,
  ponds: BakedValleyLayers['ponds'],
): void {
  const x = Math.round(cx)
  const y = Math.round(gy) + 12

  // Terraced mossy earthen bank
  s.oval(x, y, 66, 17, theme.out, 140)
  s.oval(x, y, 64, 16, theme.pathShd)
  s.oval(x, y + 1, 59, 13, theme.waterDeep)
  s.oval(x, y + 1, 53, 10, theme.waterMid)
  s.oval(x - 6, y, 36, 6, theme.waterHi, 95)

  // Bank rocks & reeds
  for (const [rx, ry] of [
    [-56, -4],
    [-46, 8],
    [48, -5],
    [54, 7],
    [32, 12],
  ]) {
    s.rect(x + rx - 1, y + ry - 1, 7, 5, theme.out)
    s.rect(x + rx, y + ry, 5, 3, theme.stoneMid)
    s.rect(x + rx, y + ry, 3, 1, theme.stoneHi)
  }
  // Cattail reeds
  for (const rx of [-48, -44, 44, 49]) {
    s.rect(x + rx, y - 10, 2, 11, theme.grassDeep)
    s.rect(x + rx, y - 12, 2, 4, theme.woodShd)
  }

  // Lily pads + pink water lily blossom
  s.oval(x - 28, y + 3, 6, 3, theme.out)
  s.oval(x - 28, y + 3, 5, 2, theme.grassMid)
  s.oval(x + 26, y + 4, 7, 3, theme.out)
  s.oval(x + 26, y + 4, 6, 2, theme.grassBright)
  s.rect(x + 25, y + 1, 3, 3, 0xf59eb4)
  s.px(x + 26, y + 1, 0xfff5d4)

  // Arched wooden-and-stone footbridge
  for (let px = x - 20; px <= x + 20; px += 3) {
    const t = (px - (x - 20)) / 40
    const arch = Math.round(Math.sin(t * Math.PI) * 5)
    s.rect(px - 1, y - 8 - arch, 4, 10, theme.out)
    s.rect(px, y - 7 - arch, 2, 8, theme.woodMid)
    s.rect(px, y - 7 - arch, 2, 2, theme.woodHi)
  }
  // Handrail posts & curved top rail
  for (const px of [x - 20, x - 10, x, x + 10, x + 20]) {
    const t = (px - (x - 20)) / 40
    const arch = Math.round(Math.sin(t * Math.PI) * 5)
    s.rect(px - 1, y - 15 - arch, 3, 9, theme.out)
    s.rect(px, y - 14 - arch, 1, 7, theme.woodHi)
  }
  s.line(x - 20, y - 14, x, y - 19, theme.out, 2)
  s.line(x, y - 19, x + 20, y - 14, theme.out, 2)
  s.line(x - 20, y - 14, x, y - 19, theme.woodHi, 1)
  s.line(x, y - 19, x + 20, y - 14, theme.woodHi, 1)

  ponds.push({ x, y, rx: 52, ry: 10 })
}

/** Paint a curved Stardew street lantern post (warm dynamic glow pool renders live!) */
function paintStreetLantern(
  s: PixelSurface,
  x: number,
  groundY: number,
  theme: ValleyTheme,
  lanterns: BakedValleyLayers['lanterns'],
): void {
  const px = Math.round(x)
  const gy = Math.round(groundY)
  s.oval(px + 2, gy + 1, 7, 2, theme.grassDeep, 150)
  s.rect(px, gy - 36, 4, 37, theme.out)
  s.rect(px + 1, gy - 35, 2, 35, theme.woodMid)
  s.px(px + 1, gy - 35, theme.woodHi)
  // Curved bracket arm
  s.rect(px + 2, gy - 37, 11, 3, theme.out)
  s.rect(px + 3, gy - 36, 9, 1, theme.woodHi)
  // Hanging lantern box
  s.rect(px + 9, gy - 34, 6, 9, theme.out)
  s.rect(px + 10, gy - 32, 4, 5, 0xfac952)
  s.rect(px + 11, gy - 31, 2, 3, 0xfff5c4)
  lanterns.push({ x: px + 12, y: gy - 29 })
}

/** Bake ALL 4 ultra-detailed Stardew Valley parallax layers once per mood! */
export function bakeValleyWorld(mood: ValleyMood): BakedValleyLayers {
  const theme = mood === 'night' ? NIGHT_THEME : DAY_THEME
  const chimneys: BakedValleyLayers['chimneys'] = []
  const windows: BakedValleyLayers['windows'] = []
  const lanterns: BakedValleyLayers['lanterns'] = []
  const windmills: BakedValleyLayers['windmills'] = []
  const ponds: BakedValleyLayers['ponds'] = []
  const campfires: BakedValleyLayers['campfires'] = []

  // =========================================================================
  // LAYER 1: FAR HORIZON (Billowy rounded cumulus-mountain peaks like the reference!)
  // =========================================================================
  const far = new PixelSurface(FAR_W, VALLEY_H)
  const rngFar = mulberry32(101)
  // Soft undulating cumulus-peak silhouette (NEVER sharp identical triangles!)
  for (let x = 18; x < FAR_W; x += 38) {
    const peakH = 18 + Math.floor(rngFar() * 24)
    const cx = x + Math.floor((rngFar() - 0.5) * 14)
    const baseY = 92
    const rx = 16 + Math.floor(rngFar() * 14)
    // Shaded cool blue-teal billow body
    far.oval(cx + 3, baseY - peakH * 0.35, rx + 2, peakH * 0.78, theme.peakShd)
    far.oval(cx - 4, baseY - peakH * 0.45, rx * 0.82, peakH * 0.72, theme.peakMid)
    // Secondary shoulder puffs for authentic cumulus-mountain silhouette
    far.oval(cx - rx * 0.65, baseY - peakH * 0.18, rx * 0.58, peakH * 0.45, theme.peakMid)
    far.oval(cx + rx * 0.62, baseY - peakH * 0.14, rx * 0.52, peakH * 0.4, theme.peakShd)
    // Crisp bright sunlit upper-left ridge highlights
    far.oval(cx - 5, baseY - peakH * 0.65, rx * 0.46, peakH * 0.36, theme.peakHi)
    far.oval(cx - rx * 0.52, baseY - peakH * 0.3, rx * 0.32, peakH * 0.24, theme.peakHi)
  }
  // Distant misty teal treeline right below the cumulus peaks
  for (let x = 0; x < FAR_W; x++) {
    const h = 14 + Math.round(Math.sin(x * 0.09) * 5 + Math.cos(x * 0.21) * 3 + Math.sin(x * 0.03) * 4)
    const y0 = 98 - h
    far.rect(x, y0, 1, h + 18, theme.farTreeMid)
    far.rect(x, y0, 1, 3, theme.farTreeHi)
  }

  // =========================================================================
  // LAYER 2: MID TERRACE (Rolling sunlit hilltop farms, twin-chimney cottages)
  // =========================================================================
  const mid = new PixelSurface(MID_W, VALLEY_H)
  const midCrest = (x: number) => 98 + Math.sin(x * 0.011) * 8 + Math.cos(x * 0.029) * 4
  paintTuftedTerrace(mid, midCrest, 166, theme, 202, true)

  // Winding sunlit upper hilltop trails
  paintWindingPath(
    mid,
    [
      [40, 146, 5],
      [140, 132, 6],
      [255, 118, 6],
      [395, 130, 5],
      [520, 142, 5],
    ],
    theme,
    210,
  )
  paintWindingPath(
    mid,
    [
      [760, 144, 5],
      [880, 128, 6],
      [1020, 138, 5],
    ],
    theme,
    215,
  )

  // Hilltop split-rail fences
  paintRusticFence(mid, 82, 112, 168, 110, theme, 10)
  paintRusticFence(mid, 460, 126, 560, 128, theme, 11)
  paintRusticFence(mid, 830, 122, 920, 120, theme, 11)

  // Hilltop oaks & autumn golden-leaf tree (matching the reference upper left!)
  paintDetailedTree(mid, 54, 116, 17, 15, 14, theme.treeRamp, theme, 301)
  paintDetailedTree(mid, 92, 112, 15, 14, 13, theme.autumnTreeRamp, theme, 302)
  paintDetailedTree(mid, 420, 112, 16, 14, 13, theme.treeRamp, theme, 303)
  paintDetailedTree(mid, 456, 115, 13, 12, 11, theme.treeRamp, theme, 304)

  // Hilltop Twin-Chimney Cottage (iconic upper-center landmark from reference!)
  paint3DCottage(
    mid,
    240,
    118,
    { scale: 0.82, roofStyle: 'terracotta', twinChimney: true, sideShed: true, seed: 401 },
    theme,
    { layer: 'mid', chimneys, windows },
  )
  // Detailed covered wooden farm wagon / coop shelter beside hilltop cottage (arched ribbed canvas top + timber legs!)
  mid.oval(331, 121, 14, 3, theme.grassDeep, 140)
  // Arched ribbed canvas canopy
  mid.oval(331, 108, 12, 6, theme.out)
  mid.oval(331, 108, 11, 5, theme.winFrame)
  mid.rect(320, 108, 22, 5, theme.pathHi)
  for (let wx = 323; wx <= 339; wx += 4) {
    mid.rect(wx, 104, 1, 9, theme.woodShd)
  }
  // Timber slatted wagon frame & supporting legs
  mid.rect(319, 113, 24, 5, theme.out)
  mid.rect(320, 114, 22, 3, theme.woodMid)
  mid.rect(320, 114, 22, 1, theme.woodHi)
  mid.rect(321, 118, 3, 4, theme.out)
  mid.rect(338, 118, 3, 4, theme.out)
  mid.px(322, 119, theme.woodMid)
  mid.px(339, 119, theme.woodMid)
  mid.foliageCanopy(316, 119, 6, 4, theme.hedgeRamp, 409, 0xf58c9d)

  // Second distant cottage along mid-terrace (visible near Sunset / Observatory!)
  paint3DCottage(
    mid,
    720,
    122,
    { scale: 0.78, roofStyle: 'peach', twinChimney: false, sideShed: false, seed: 405 },
    theme,
    { layer: 'mid', chimneys, windows },
  )
  paintDetailedTree(mid, 675, 122, 16, 14, 12, theme.autumnTreeRamp, theme, 307)
  paintDetailedTree(mid, 815, 124, 17, 15, 13, theme.treeRamp, theme, 308)

  // Pines on far-right mid-terrace (Forest & Campfire backdrop!)
  for (let px = 950; px < MID_W - 20; px += 38) {
    paintDetailedPine(mid, px, midCrest(px) + 18, 26, 38 + (px % 14), theme, 340 + px)
  }
  // Distant cozy lit cottage perched on the Starlit Campfire hill!
  paint3DCottage(
    mid,
    1240,
    116,
    { scale: 0.72, roofStyle: 'terracotta', twinChimney: true, seed: 412 },
    theme,
    { layer: 'mid', chimneys, windows },
  )

  // =========================================================================
  // LAYER 3: MAIN PLAY VALLEY (3 terraced ground bands + all 6 rich stations!)
  // =========================================================================
  const main = new PixelSurface(MAIN_W, VALLEY_H)

  // Upper-mid terrace meadow
  const t1Fn = (x: number) => 136 + Math.sin(x * 0.014 + 0.8) * 7 + Math.cos(x * 0.032) * 3
  paintTuftedTerrace(main, t1Fn, 206, theme, 501, true)

  // Hedge shadow line dividing middle village terrace from lower harvest terrace
  for (let x = 0; x < MAIN_W; x += 14) {
    const hy = 194 + Math.round(Math.sin(x * 0.02) * 4)
    main.foliageCanopy(x, hy, 10, 6, theme.hedgeRamp, 550 + x)
  }

  // Lower harvest terrace base
  const t2Fn = (x: number) => 198 + Math.sin(x * 0.018) * 4
  paintTuftedTerrace(main, t2Fn, VALLEY_H, theme, 502, false)

  // --- STATION 00 (Fazendinha Village, x ~ 140..490, visible on RIGHT at 0%!) ---
  // Sprawling golden-orange harvest crop fields across the lower terrace (signature reference look!)
  paintHarvestCropField(main, 30, 208, 170, 44, theme, 601)
  paintHarvestCropField(main, 232, 208, 152, 44, theme, 602)
  paintHarvestCropField(main, 412, 208, 130, 44, theme, 603)

  // Winding terraced ochre dirt roads linking the cottages through the harvest fields!
  paintWindingPath(
    main,
    [
      [195, 166, 8],
      [216, 188, 9],
      [210, 222, 10],
      [204, 256, 10],
    ],
    theme,
    610,
  )
  paintWindingPath(
    main,
    [
      [355, 168, 8],
      [388, 186, 10],
      [398, 222, 11],
      [390, 258, 11],
    ],
    theme,
    611,
  )
  paintWindingPath(
    main,
    [
      [120, 176, 6],
      [245, 174, 7],
      [370, 176, 7],
      [510, 170, 7],
    ],
    theme,
    612,
  )

  // Rustic wooden pasture fences
  paintRusticFence(main, 120, 152, 208, 154, theme, 12)
  paintRusticFence(main, 392, 162, 492, 160, theme, 12)
  paintRusticFence(main, 236, 246, 378, 246, theme, 14)

  // 3/4 Slate-roof Workshop Cottage (left side of farm village)
  paint3DCottage(
    main,
    182,
    166,
    { scale: 0.88, roofStyle: 'slate', seed: 701 },
    theme,
    { layer: 'main', chimneys, windows },
  )
  // Conical Windmill rising behind the farm
  paintWindmillTower(main, 272, 158, theme, windmills)
  // 3/4 Peach-Gambrel Main Farmhouse (iconic hero cottage matching the Etsy reference!)
  paint3DCottage(
    main,
    296,
    174,
    { scale: 1.06, roofStyle: 'peach', gambrel: true, seed: 702 },
    theme,
    { layer: 'main', chimneys, windows },
  )
  // 3/4 Terracotta-Roof Garden Cottage on the right flank
  paint3DCottage(
    main,
    404,
    170,
    { scale: 0.94, roofStyle: 'terracotta', seed: 703 },
    theme,
    { layer: 'main', chimneys, windows },
  )

  // Rich clustered farm trees
  paintDetailedTree(main, 142, 170, 19, 17, 15, theme.treeRamp, theme, 710, 0xd64c42)
  paintDetailedTree(main, 490, 174, 20, 17, 16, theme.autumnTreeRamp, theme, 711)

  // --- STATION 01 (Prado & Riacho, x ~ 530..790, visible on LEFT at 20%!) ---
  paintHarvestCropField(main, 560, 224, 195, 32, theme, 604)
  paintWindingPath(
    main,
    [
      [510, 170, 7],
      [604, 176, 8],
      [698, 174, 8],
      [810, 176, 8],
    ],
    theme,
    615,
  )
  paintDetailedTree(main, 566, 172, 22, 19, 16, theme.treeRamp, theme, 720, 0xd94e43)
  paintDetailedTree(main, 738, 174, 21, 18, 16, theme.treeRamp, theme, 721, 0xd94e43)
  paintMeadowBrookAndBridge(main, 650, 178, theme, ponds)
  paintRusticFence(main, 526, 192, 588, 192, theme, 12)
  paintRusticFence(main, 720, 192, 792, 192, theme, 12)

  // --- STATION 02 (Entardecer no Celeiro, x ~ 840..1120, visible on RIGHT at 42%!) ---
  paintHarvestCropField(main, 820, 208, 280, 44, theme, 606)
  paintWindingPath(
    main,
    [
      [810, 176, 8],
      [940, 184, 9],
      [948, 224, 10],
      [938, 258, 10],
    ],
    theme,
    616,
  )
  paintWindingPath(
    main,
    [
      [940, 184, 8],
      [1120, 178, 8],
    ],
    theme,
    617,
  )
  paintDetailedPine(main, 848, 174, 34, 52, theme, 730)
  paint3DRedBarn(main, 892, 180, theme, { windows, lanterns })
  paintDetailedTree(main, 1034, 178, 22, 18, 16, theme.autumnTreeRamp, theme, 731)
  paintRusticFence(main, 816, 246, 922, 246, theme, 14)
  paintRusticFence(main, 976, 246, 1094, 246, theme, 14)

  // --- STATION 03 (Floresta das Lanternas, x ~ 1120..1410, visible on LEFT at 62%!) ---
  paintWindingPath(
    main,
    [
      [1120, 178, 8],
      [1240, 184, 9],
      [1390, 180, 8],
    ],
    theme,
    618,
  )
  paintDetailedPine(main, 1142, 178, 38, 64, theme, 740)
  paintStreetLantern(main, 1178, 182, theme, lanterns)
  paintDetailedPine(main, 1218, 176, 34, 54, theme, 741)
  paint3DCottage(
    main,
    1242,
    176,
    { scale: 0.84, roofStyle: 'slate', seed: 706 },
    theme,
    { layer: 'main', chimneys, windows },
  )
  paintStreetLantern(main, 1326, 182, theme, lanterns)
  paintDetailedPine(main, 1362, 178, 40, 66, theme, 742)
  paintDetailedPine(main, 1404, 182, 32, 48, theme, 743)

  // --- STATION 04 & 05 (Observatory Overlook & Starlit Campfire Glade, x ~ 1440..1980!) ---
  paintWindingPath(
    main,
    [
      [1390, 180, 8],
      [1580, 186, 8],
      [1740, 192, 10],
      [1940, 186, 8],
    ],
    theme,
    619,
  )
  paintDetailedTree(main, 1495, 182, 20, 17, 15, theme.treeRamp, theme, 750)
  paintStreetLantern(main, 1545, 184, theme, lanterns)
  paint3DCottage(
    main,
    1575,
    182,
    { scale: 0.9, roofStyle: 'peach', seed: 708 },
    theme,
    { layer: 'main', chimneys, windows },
  )

  // Campfire Clearing (centered cleanly at Station 05!)
  const campX = 1768
  const campY = 194
  paintDetailedPine(main, campX - 96, 184, 40, 66, theme, 760)
  paintDetailedPine(main, campX - 64, 188, 32, 50, theme, 761)
  paintStreetLantern(main, campX - 42, 190, theme, lanterns)
  paintDetailedPine(main, campX + 76, 184, 38, 62, theme, 762)
  paintDetailedPine(main, campX + 108, 188, 32, 48, theme, 763)

  // Cozy wooden log bench beside campfire + tiny resting open book!
  const lx = campX + 24
  const ly = campY + 3
  main.oval(lx + 14, ly + 4, 16, 3, theme.grassDeep, 160)
  main.rect(lx - 1, ly - 6, 30, 10, theme.out)
  main.rect(lx, ly - 5, 28, 8, theme.woodShd)
  main.rect(lx, ly - 5, 28, 3, theme.woodMid)
  main.rect(lx + 1, ly - 5, 26, 1, theme.woodHi)
  // Tiny detailed pixel book resting on the log bench
  main.rect(lx + 9, ly - 9, 11, 5, theme.out)
  main.rect(lx + 10, ly - 8, 9, 3, 0x4e7a45)
  main.rect(lx + 11, ly - 8, 7, 2, 0xfaf2de)

  campfires.push({ x: campX, y: campY })

  // =========================================================================
  // LAYER 4: FOREGROUND FRAMING TREES & HEDGEROW (1.22x parallax, bottom edge!)
  // =========================================================================
  const fore = new PixelSurface(FORE_W, VALLEY_H)
  const rngFore = mulberry32(909)

  // Continuous low rich forest hedgerow right along the bottom 12px
  for (let fx = 0; fx < FORE_W; fx += 18) {
    const r = 10 + Math.floor(rngFore() * 7)
    fore.foliageCanopy(fx, VALLEY_H - 3, r, Math.round(r * 0.68), theme.hedgeRamp, 910 + fx)
  }

  // Sculpted foreground oak/pine saplings framing the bottom edge like the Etsy reference!
  for (let fx = 28; fx < FORE_W - 20; fx += 88) {
    const jx = fx + Math.floor((rngFore() - 0.5) * 24)
    const kind = rngFore()
    if (kind < 0.48) {
      paintDetailedTree(
        fore,
        jx,
        VALLEY_H - 4,
        14 + Math.floor(rngFore() * 6),
        13 + Math.floor(rngFore() * 5),
        11,
        theme.hedgeRamp,
        theme,
        950 + fx,
        rngFore() > 0.6 ? 0xf7d060 : undefined,
      )
    } else if (kind < 0.8) {
      paintDetailedPine(
        fore,
        jx,
        VALLEY_H - 4,
        22 + Math.floor(rngFore() * 8),
        30 + Math.floor(rngFore() * 12),
        theme,
        970 + fx,
      )
    }
    // Tiny warm golden/cream foreground wildflowers peeking out of the dark hedge
    if (rngFore() > 0.35) {
      fore.rect(jx + 26, VALLEY_H - 9, 2, 2, mood === 'night' ? 0xf4c553 : 0xfaf0a0)
    }
  }

  return {
    far: far.toCanvas(),
    mid: mid.toCanvas(),
    main: main.toCanvas(),
    fore: fore.toCanvas(),
    chimneys,
    windows,
    lanterns,
    windmills,
    ponds,
    campfires,
  }
}
