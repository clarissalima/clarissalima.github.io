import { mulberry32 } from './palettes'

export type ColorHex = number

/** Pack 0xRRGGBB + alpha (0..255) into little-endian ABGR Uint32 for ImageData */
export function packRgba(hex: number, a = 255): number {
  const r = (hex >>> 16) & 255
  const g = (hex >>> 8) & 255
  const b = hex & 255
  return ((a & 255) << 24) | (b << 16) | (g << 8) | r
}

/** Fast integer pixel-art offscreen surface (true 1px crisp edges, zero blur) */
export class PixelSurface {
  readonly w: number
  readonly h: number
  readonly buf: Uint32Array
  private readonly img: ImageData

  constructor(w: number, h: number) {
    this.w = Math.round(w)
    this.h = Math.round(h)
    const canvas = document.createElement('canvas')
    canvas.width = this.w
    canvas.height = this.h
    const ctx = canvas.getContext('2d')!
    this.img = ctx.createImageData(this.w, this.h)
    this.buf = new Uint32Array(this.img.data.buffer)
  }

  inBounds(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x < this.w && y < this.h
  }

  px(x: number, y: number, hex: number, alpha = 255): void {
    const ix = Math.round(x)
    const iy = Math.round(y)
    if (ix < 0 || iy < 0 || ix >= this.w || iy >= this.h) return
    if (alpha >= 255) {
      this.buf[iy * this.w + ix] = packRgba(hex, 255)
      return
    }
    if (alpha <= 0) return
    const idx = iy * this.w + ix
    const dst = this.buf[idx]
    const da = (dst >>> 24) & 255
    if (da === 0) {
      this.buf[idx] = packRgba(hex, alpha)
      return
    }
    const t = alpha / 255
    const inv = 1 - t
    const dr = dst & 255
    const dg = (dst >>> 8) & 255
    const db = (dst >>> 16) & 255
    const sr = (hex >>> 16) & 255
    const sg = (hex >>> 8) & 255
    const sb = hex & 255
    const r = Math.round(sr * t + dr * inv)
    const g = Math.round(sg * t + dg * inv)
    const b = Math.round(sb * t + db * inv)
    const outA = Math.min(255, Math.round(alpha + da * inv))
    this.buf[idx] = (outA << 24) | (b << 16) | (g << 8) | r
  }

  rect(x: number, y: number, w: number, h: number, hex: number, alpha = 255): void {
    const x0 = Math.max(0, Math.round(x))
    const y0 = Math.max(0, Math.round(y))
    const x1 = Math.min(this.w, Math.round(x + w))
    const y1 = Math.min(this.h, Math.round(y + h))
    if (x0 >= x1 || y0 >= y1) return
    if (alpha >= 255) {
      const col = packRgba(hex, 255)
      for (let py = y0; py < y1; py++) {
        this.buf.fill(col, py * this.w + x0, py * this.w + x1)
      }
      return
    }
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        this.px(px, py, hex, alpha)
      }
    }
  }

  oval(cx: number, cy: number, rx: number, ry: number, hex: number, alpha = 255): void {
    const x0 = Math.round(cx)
    const y0 = Math.round(cy)
    const iry = Math.ceil(ry)
    for (let dy = -iry; dy <= iry; dy++) {
      const t = dy / Math.max(0.5, ry)
      if (Math.abs(t) > 1) continue
      const hw = Math.round(rx * Math.sqrt(1 - t * t))
      if (hw <= 0) continue
      this.rect(x0 - hw, y0 + dy, hw * 2, 1, hex, alpha)
    }
  }

  line(x0: number, y0: number, x1: number, y1: number, hex: number, thickness = 1): void {
    let ix0 = Math.round(x0)
    let iy0 = Math.round(y0)
    const ix1 = Math.round(x1)
    const iy1 = Math.round(y1)
    const dx = Math.abs(ix1 - ix0)
    const dy = -Math.abs(iy1 - iy0)
    const sx = ix0 < ix1 ? 1 : -1
    const sy = iy0 < iy1 ? 1 : -1
    let err = dx + dy
    while (true) {
      if (thickness <= 1) {
        this.px(ix0, iy0, hex)
      } else {
        this.rect(ix0, iy0, thickness, thickness, hex)
      }
      if (ix0 === ix1 && iy0 === iy1) break
      const e2 = 2 * err
      if (e2 >= dy) {
        err += dy
        ix0 += sx
      }
      if (e2 <= dx) {
        err += dx
        iy0 += sy
      }
    }
  }

  /**
   * Paint a rich Stardew-style organic foliage cluster canopy with 1px dark colored outline,
   * 4-step hue-shifted leaf puffs, scalloped leaf edges, and dappled interior highlights.
   */
  foliageCanopy(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    ramp: [number, number, number, number, number], // [outline, deep, shadow, mid, highlight]
    seed: number,
    blossomHex?: number,
  ): void {
    const rng = mulberry32(seed)
    const [cOut, cDeep, cShd, cMid, cHi] = ramp

    // Build organic multi-lobe silhouette mask in a local bounding box
    const pad = 5
    const bw = Math.ceil(rx * 2 + pad * 2)
    const bh = Math.ceil(ry * 2 + pad * 2)
    const ox = Math.round(cx - rx - pad)
    const oy = Math.round(cy - ry - pad)
    const mask = new Uint8Array(bw * bh)

    const stampBlob = (bx: number, by: number, brx: number, bry: number, val: number) => {
      const ryi = Math.ceil(bry)
      for (let dy = -ryi; dy <= ryi; dy++) {
        const ny = dy / Math.max(0.5, bry)
        if (Math.abs(ny) > 1) continue
        const hw = Math.round(brx * Math.sqrt(1 - ny * ny))
        const ly = Math.round(by + dy)
        if (ly < 1 || ly >= bh - 1) continue
        for (let dx = -hw; dx <= hw; dx++) {
          const lx = Math.round(bx + dx)
          if (lx < 1 || lx >= bw - 1) continue
          mask[ly * bw + lx] = Math.max(mask[ly * bw + lx], val)
        }
      }
    }

    const lcx = rx + pad
    const lcy = ry + pad
    // Core volume
    stampBlob(lcx, lcy + 1, rx * 0.86, ry * 0.82, 1)
    // Perimeter organic leaf lobes (breaks up any smooth oval into scalloped Stardew puffs!)
    const lobeCount = Math.max(7, Math.round((rx + ry) * 0.42))
    for (let i = 0; i < lobeCount; i++) {
      const ang = (i / lobeCount) * Math.PI * 2 + (rng() - 0.5) * 0.25
      const dist = 0.52 + rng() * 0.24
      const lx = lcx + Math.cos(ang) * rx * dist
      const ly = lcy + Math.sin(ang) * ry * dist
      const lr = 3.2 + rng() * (rx * 0.26)
      stampBlob(lx, ly, lr, lr * 0.88, 1)
    }

    // 1. Crisp 1px dark colored outline wherever mask touches empty air
    for (let y = 1; y < bh - 1; y++) {
      for (let x = 1; x < bw - 1; x++) {
        if (mask[y * bw + x] === 1) continue
        if (
          mask[y * bw + (x - 1)] === 1 ||
          mask[y * bw + (x + 1)] === 1 ||
          mask[(y - 1) * bw + x] === 1 ||
          mask[(y + 1) * bw + x] === 1
        ) {
          this.px(ox + x, oy + y, cOut)
        }
      }
    }

    // 2. Fill interior with directional lighting (top-left warm light -> bottom-right deep shadow)
    for (let y = 1; y < bh - 1; y++) {
      for (let x = 1; x < bw - 1; x++) {
        if (mask[y * bw + x] !== 1) continue
        const nx = (x - lcx) / Math.max(1, rx)
        const ny = (y - lcy) / Math.max(1, ry)
        // Subtle 2px organic cluster wave modulation (never 1px random noise!)
        const gx = Math.floor((ox + x) / 2)
        const gy = Math.floor((oy + y) / 2)
        const clusterWave = Math.sin(gx * 1.15 + gy * 0.7 + seed) * 0.22 + Math.cos(gx * 0.6 - gy * 1.3) * 0.14
        const light = -nx * 0.36 - ny * 0.62 + clusterWave

        let col = cMid
        if (light > 0.36) col = cHi
        else if (light > -0.05) col = cMid
        else if (light > -0.44) col = cShd
        else col = cDeep

        this.px(ox + x, oy + y, col)
      }
    }

    // 3. Sculptural sunlit leaf clusters on upper-left puffs (signature Stardew texture!)
    const clusterCount = Math.max(6, Math.round(rx * 0.75))
    for (let i = 0; i < clusterCount; i++) {
      const lx = Math.round(lcx + (rng() - 0.58) * rx * 1.3)
      const ly = Math.round(lcy + (rng() - 0.68) * ry * 1.2)
      if (lx < 2 || ly < 2 || lx >= bw - 3 || ly >= bh - 3) continue
      if (mask[ly * bw + lx] !== 1) continue
      const col = ly < lcy - ry * 0.08 ? cHi : cMid
      // 3x2 rounded leaf tuft + dark crevice pixel right beneath it
      this.px(ox + lx, oy + ly, col)
      this.px(ox + lx + 1, oy + ly, col)
      this.px(ox + lx + 2, oy + ly, col)
      this.px(ox + lx + 1, oy + ly - 1, col)
      if (mask[(ly + 1) * bw + (lx + 1)] === 1) {
        this.px(ox + lx + 1, oy + ly + 1, ly < lcy ? cShd : cDeep)
      }
    }

    // 4. Optional fruit/blossom specks (2x2 with bright glint)
    if (blossomHex !== undefined) {
      const count = Math.max(3, Math.round(rx * 0.25))
      for (let i = 0; i < count; i++) {
        const lx = Math.round(lcx + (rng() - 0.5) * rx * 1.2)
        const ly = Math.round(lcy + (rng() - 0.4) * ry * 1.1)
        if (lx < 2 || ly < 2 || lx >= bw - 3 || ly >= bh - 3) continue
        if (mask[ly * bw + lx] !== 1) continue
        this.rect(ox + lx, oy + ly, 2, 2, blossomHex)
        this.px(ox + lx, oy + ly, 0xfff3d4, 150)
      }
    }
  }

  toCanvas(): HTMLCanvasElement {
    const canvas = document.createElement('canvas')
    canvas.width = this.w
    canvas.height = this.h
    const ctx = canvas.getContext('2d')!
    ctx.putImageData(this.img, 0, 0)
    return canvas
  }
}
