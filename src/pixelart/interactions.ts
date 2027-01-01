export type PropKind = 'farm' | 'pond' | 'barn' | 'forest' | 'stars' | 'campfire'

export interface InteractiveHitbox {
  kind: PropKind
  x: number
  y: number
  w: number
  h: number
  hint: string
}

interface HeartParticle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
}

interface RippleParticle {
  x: number
  y: number
  r: number
  maxR: number
}

interface FishJump {
  startX: number
  baseY: number
  dir: 1 | -1
  age: number
  duration: number
  landedSplash: boolean
  tailDropTick: number
}

interface BurstParticle {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  life: number
  maxLife: number
  size: number
  gravity: number
}

interface ShootingStar {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
}

/**
 * Crisp 16-bit Stardew Valley Golden Koi / Sunfish pixel sprites (1x art pixels, zero blur!).
 * Hand-crafted across 3 distinct leap phases (rising -> crest -> diving) so the silhouette
 * immediately reads as a fish with V-forked tail, dorsal/ventral fins, gill arc & bright eye.
 */
const FISH_PALETTE: Record<string, string> = {
  O: '#261A24', // Dark plum outline (matches valleyPainter, never pure black)
  D: '#B84422', // Deep coral-orange lower shade
  M: '#F0822E', // Vibrant koi-orange midtone
  H: '#FFC44D', // Sunlit golden dorsal highlight
  B: '#FFF2CC', // Warm cream belly & fin tips
  E: '#FFFDF5', // Bright white eye sclera
  P: '#18121E', // Crisp dark pupil
  G: '#8A2E1A', // Curved gill accent
}

// Phase 1 (t < 0.32): Leaping UP-RIGHT out of the brook (15x12)
const FISH_RISING = [
  '.........OOO...',
  '.......OOHHMO..',
  '.....OOHHMEMO..',
  '....OHHMMPMMO..',
  '...OHHMGMBBMO..',
  '..OOHMMMMBBO...',
  '..ODMMMBBBO....',
  '.OODMMBBO......',
  'OBMOODDO.......',
  'OMO.OMBO.......',
  '.O..OBMO.......',
  '.....OO........',
]

// Phase 2 (0.32 <= t <= 0.68): Sleek horizontal crest at apex (16x9)
const FISH_CREST = [
  '......OOOO......',
  '.OO..OHHBMOO....',
  'OBMOOHHHHMMMO...',
  'OMMOOHHMMMMEMO..',
  '.OOMMMMGMMMPMO..',
  '.OOMMMMMMMMBMO..',
  'OMMOODMBBBBBO...',
  'OBMO..OODDDMO...',
  '.OO....OOOOO....',
]

// Phase 3 (t > 0.68): Diving DOWN-RIGHT nose-first back into the water (15x12)
const FISH_DIVING = [
  '.OO............',
  'OBMO.OO........',
  'OMMOOBMO.......',
  '.OODMMO........',
  '..OHHMMMOO.....',
  '...OHHHMMMO....',
  '...OOMMGMMMO...',
  '....OOBMMMEMO..',
  '.....OOBMMPMO..',
  '......OOBMMMO..',
  '........OOMO...',
  '.........OO....',
]

function drawFishSprite(
  ctx: CanvasRenderingContext2D,
  grid: string[],
  cx: number,
  cy: number,
  dir: 1 | -1,
  waterlineY: number,
): void {
  const h = grid.length
  const w = grid[0].length
  const left = Math.round(cx - w / 2)
  const top = Math.round(cy - h / 2)

  for (let row = 0; row < h; row++) {
    const py = top + row
    // Clip cleanly below the pond surface so the fish emerges from & submerges into the water
    if (py > waterlineY) continue
    const line = grid[row]
    for (let col = 0; col < w; col++) {
      const ch = line[col]
      if (ch === '.') continue
      const color = FISH_PALETTE[ch]
      if (!color) continue
      const px = dir === 1 ? left + col : left + (w - 1 - col)
      ctx.fillStyle = color
      ctx.fillRect(px, py, 1, 1)
    }
  }
}

export class WorldInteractionEngine {
  hearts: HeartParticle[] = []
  ripples: RippleParticle[] = []
  fishes: FishJump[] = []
  bursts: BurstParticle[] = []
  shootingStars: ShootingStar[] = []

  windmillTurbo = 0
  campfireBoost = 0
  lanternFlare = 0

  spawnFarmHearts(x: number, y: number): void {
    this.windmillTurbo = 2.6
    for (let i = 0; i < 6; i++) {
      this.hearts.push({
        x: x + (i - 2.5) * 7,
        y: y - (i % 3) * 4,
        vx: (i - 2.5) * 4,
        vy: -16 - (i % 3) * 5,
        life: 0,
        maxLife: 1.5 + (i % 2) * 0.35,
      })
    }
  }

  private emitWaterSplash(x: number, y: number, count: number): void {
    for (let i = 0; i < 3; i++) {
      this.ripples.push({
        x,
        y,
        r: 2 + i * 3,
        maxR: 20 + i * 6,
      })
    }
    for (let i = 0; i < count; i++) {
      const spread = (i - (count - 1) / 2) * 7
      this.bursts.push({
        x: x + (i - count / 2) * 1.2,
        y: y - 1,
        vx: spread,
        vy: -24 - (i % 3) * 7,
        color: i % 2 === 0 ? '#E8FAFF' : '#7BC2E3',
        life: 0,
        maxLife: 0.58,
        size: i % 3 === 0 ? 2 : 1,
        gravity: 82,
      })
    }
  }

  spawnPondSplash(x: number, y: number, dir: 1 | -1 = 1): void {
    this.emitWaterSplash(x, y, 8)
    this.fishes.push({
      startX: x,
      baseY: y,
      dir,
      age: 0,
      duration: 1.08,
      landedSplash: false,
      tailDropTick: 0,
    })
  }

  spawnBarnFlock(x: number, y: number): void {
    this.lanternFlare = 2.2
    for (let i = 0; i < 10; i++) {
      this.bursts.push({
        x: x + (i - 4.5) * 3,
        y: y - (i % 4) * 3,
        vx: -28 - (i % 3) * 14 + (i > 4 ? 54 : 0),
        vy: -22 - (i % 4) * 6,
        color: i % 2 === 0 ? '#FCE1A6' : '#F4A659',
        life: 0,
        maxLife: 1.35,
        size: 2,
        gravity: 10,
      })
    }
  }

  spawnForestFireflies(x: number, y: number): void {
    this.lanternFlare = 2.4
    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2
      this.bursts.push({
        x: x + Math.cos(angle) * 6,
        y: y + Math.sin(angle) * 6,
        vx: Math.cos(angle) * (12 + (i % 4) * 5),
        vy: Math.sin(angle) * 10 - 12,
        color: i % 3 === 0 ? '#FFF4B8' : '#F4C553',
        life: 0,
        maxLife: 1.7 + (i % 3) * 0.3,
        size: 2,
        gravity: -4,
      })
    }
  }

  spawnShootingStar(x: number, y: number): void {
    this.shootingStars.push({
      x: Math.max(24, x - 34),
      y: Math.max(14, y - 16),
      vx: 155,
      vy: 56,
      life: 0,
      maxLife: 0.75,
    })
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      this.bursts.push({
        x,
        y,
        vx: Math.cos(angle) * 16,
        vy: Math.sin(angle) * 16,
        color: '#FFF4C4',
        life: 0,
        maxLife: 0.7,
        size: 2,
        gravity: 0,
      })
    }
  }

  spawnCampfireEmbers(x: number, y: number): void {
    this.campfireBoost = 1.0
    for (let i = 0; i < 18; i++) {
      const spread = ((i % 7) - 3) * 7
      this.bursts.push({
        x: x + ((i % 5) - 2) * 2,
        y: y - 8,
        vx: spread,
        vy: -30 - (i % 5) * 11,
        color: i % 3 === 0 ? '#FFF0B3' : i % 3 === 1 ? '#F7A83B' : '#E35B2B',
        life: 0,
        maxLife: 1.2 + (i % 3) * 0.3,
        size: i % 2 === 0 ? 2 : 1,
        gravity: 8,
      })
    }
  }

  update(dt: number): void {
    if (this.windmillTurbo > 0) this.windmillTurbo = Math.max(0, this.windmillTurbo - dt)
    if (this.campfireBoost > 0) this.campfireBoost = Math.max(0, this.campfireBoost - dt * 0.55)
    if (this.lanternFlare > 0) this.lanternFlare = Math.max(0, this.lanternFlare - dt)

    this.hearts = this.hearts.filter((h) => {
      h.life += dt
      h.x += h.vx * dt
      h.y += h.vy * dt
      return h.life < h.maxLife
    })

    this.ripples = this.ripples.filter((r) => {
      r.r += dt * 22
      return r.r < r.maxR
    })

    this.fishes = this.fishes.filter((f) => {
      f.age += dt
      const t = Math.min(1, f.age / f.duration)

      // Shed crisp glistening water droplets along the leaping arc
      f.tailDropTick += dt
      if (f.tailDropTick >= 0.14 && t > 0.08 && t < 0.84) {
        f.tailDropTick = 0
        const fx = f.startX + f.dir * t * 34
        const fy = f.baseY - Math.sin(t * Math.PI) * 26
        this.bursts.push({
          x: fx - f.dir * 5,
          y: fy + 2,
          vx: -f.dir * 4,
          vy: 4,
          color: '#E8FAFF',
          life: 0,
          maxLife: 0.38,
          size: 1,
          gravity: 65,
        })
      }

      // Trigger crisp re-entry splash + concentric ripples when diving back into the pond!
      if (!f.landedSplash && t >= 0.88) {
        f.landedSplash = true
        this.emitWaterSplash(f.startX + f.dir * 32, f.baseY, 7)
      }

      return f.age < f.duration
    })

    this.bursts = this.bursts.filter((b) => {
      b.life += dt
      b.vy += b.gravity * dt
      b.x += b.vx * dt
      b.y += b.vy * dt
      return b.life < b.maxLife
    })

    this.shootingStars = this.shootingStars.filter((s) => {
      s.life += dt
      s.x += s.vx * dt
      s.y += s.vy * dt
      return s.life < s.maxLife
    })
  }

  draw(ctx: CanvasRenderingContext2D): void {
    // 1. Water ripples
    for (const r of this.ripples) {
      const alpha = Math.max(0, 1 - r.r / r.maxR) * 0.85
      ctx.fillStyle = `rgba(232,248,255,${alpha.toFixed(2)})`
      const rx = Math.round(r.r)
      const ry = Math.max(1, Math.round(r.r * 0.3))
      ctx.fillRect(Math.round(r.x - rx), Math.round(r.y), 2, 1)
      ctx.fillRect(Math.round(r.x + rx - 2), Math.round(r.y), 2, 1)
      ctx.fillRect(Math.round(r.x - rx * 0.6), Math.round(r.y - ry), Math.max(2, Math.round(rx * 1.2)), 1)
      ctx.fillRect(Math.round(r.x - rx * 0.6), Math.round(r.y + ry), Math.max(2, Math.round(rx * 1.2)), 1)
    }

    // 2. Jumping 16-bit Stardew golden koi / sunfish (3 crisp pixel-art leap poses!)
    for (const f of this.fishes) {
      const t = Math.min(1, f.age / f.duration)
      const fx = f.startX + f.dir * t * 34
      // Starts slightly submerged and arcs cleanly above baseY before diving back in
      const fy = f.baseY + 2 - Math.sin(t * Math.PI) * 26
      const sprite = t < 0.32 ? FISH_RISING : t <= 0.68 ? FISH_CREST : FISH_DIVING
      drawFishSprite(ctx, sprite, fx, fy, f.dir, Math.round(f.baseY + 1))
    }

    // 3. Pixel Stardew hearts (5x5 pixel heart)
    for (const h of this.hearts) {
      const alpha = Math.max(0, 1 - h.life / h.maxLife)
      const hx = Math.round(h.x)
      const hy = Math.round(h.y)
      ctx.fillStyle = `rgba(226,84,96,${alpha.toFixed(2)})`
      ctx.fillRect(hx + 1, hy, 2, 2)
      ctx.fillRect(hx + 4, hy, 2, 2)
      ctx.fillRect(hx, hy + 1, 7, 2)
      ctx.fillRect(hx + 1, hy + 3, 5, 1)
      ctx.fillRect(hx + 2, hy + 4, 3, 1)
      ctx.fillRect(hx + 3, hy + 5, 1, 1)
      ctx.fillStyle = `rgba(255,216,220,${alpha.toFixed(2)})`
      ctx.fillRect(hx + 1, hy + 1, 1, 1)
    }

    // 4. General bursts (fireflies, sparks, splashes, birds)
    for (const b of this.bursts) {
      const alpha = Math.max(0, 1 - b.life / b.maxLife)
      ctx.globalAlpha = alpha
      ctx.fillStyle = b.color
      ctx.fillRect(Math.round(b.x), Math.round(b.y), b.size, b.size)
    }
    ctx.globalAlpha = 1

    // 5. User-triggered shooting stars
    for (const s of this.shootingStars) {
      const alpha = Math.max(0, 1 - s.life / s.maxLife)
      const sx = Math.round(s.x)
      const sy = Math.round(s.y)
      ctx.fillStyle = `rgba(255,250,224,${alpha.toFixed(2)})`
      ctx.fillRect(sx, sy, 4, 2)
      ctx.fillStyle = `rgba(244,197,83,${(alpha * 0.65).toFixed(2)})`
      ctx.fillRect(sx - 6, sy - 2, 6, 2)
      ctx.fillStyle = `rgba(244,197,83,${(alpha * 0.3).toFixed(2)})`
      ctx.fillRect(sx - 13, sy - 5, 7, 1)
    }
  }
}
