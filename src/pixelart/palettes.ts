export interface RGB {
  r: number
  g: number
  b: number
}

export interface Ramp4 {
  hi: RGB // Highlight (warm-shifted)
  mid: RGB // Unlit mid-tone
  shd: RGB // Shadow (cool-shifted)
  out: RGB // Contextual dark outline (never pure black)
}

export interface BiomePalette {
  skyTop: RGB
  skyMid: RGB
  skyBot: RGB
  horizon: RGB
  mountainFar: RGB
  mountainLit: RGB
  hillFar: RGB
  hillMid: RGB
  groundHi: RGB
  groundMid: RGB
  groundShd: RGB
  treeHi: RGB
  treeMid: RGB
  treeShd: RGB
  treeOut: RGB
  trunkMid: RGB
  trunkShd: RGB
  trunkOut: RGB
  pathHi: RGB
  pathMid: RGB
  pathShd: RGB
  waterHi: RGB
  waterMid: RGB
  waterDeep: RGB
  cloudTop: RGB
  cloudShd: RGB
  hazeTint: RGB
  isNight: number // 0 = day, 1 = deep night
}

/** Deterministic seeded PRNG (pixelcore Law #10 — never Math.random) */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '')
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  }
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return {
    r: lerp(a.r, b.r, t),
    g: lerp(a.g, b.g, t),
    b: lerp(a.b, b.b, t),
  }
}

export function rgbCss(c: RGB): string {
  return `rgb(${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)})`
}

export function rgbaCss(c: RGB, alpha: number): string {
  return `rgba(${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)},${alpha.toFixed(2)})`
}

/**
 * 5 Hue-shifted Stardew-inspired Biome Palettes
 * Warm highlights (yellow/cream shift) + cool shadows (teal/indigo/plum shift).
 * Zero pure black (#000000).
 */
export const DAY_PALETTES: BiomePalette[] = [
  // 0.00 — Manhã na Fazendinha (Spring crisp morning)
  {
    skyTop: hexToRgb('#5F9BC8'),
    skyMid: hexToRgb('#84B9DC'),
    skyBot: hexToRgb('#B1D6EA'),
    horizon: hexToRgb('#DBEAE6'),
    mountainFar: hexToRgb('#8EAAB8'),
    mountainLit: hexToRgb('#B5C8C6'),
    hillFar: hexToRgb('#6E9B7F'),
    hillMid: hexToRgb('#4F8559'),
    groundHi: hexToRgb('#82B657'),
    groundMid: hexToRgb('#60984B'),
    groundShd: hexToRgb('#3F6E42'),
    treeHi: hexToRgb('#8EC058'),
    treeMid: hexToRgb('#579347'),
    treeShd: hexToRgb('#346341'),
    treeOut: hexToRgb('#223F33'),
    trunkMid: hexToRgb('#8D5E3C'),
    trunkShd: hexToRgb('#654032'),
    trunkOut: hexToRgb('#3E2726'),
    pathHi: hexToRgb('#DFBF8A'),
    pathMid: hexToRgb('#C89E68'),
    pathShd: hexToRgb('#9B7149'),
    waterHi: hexToRgb('#A9DCEE'),
    waterMid: hexToRgb('#5E9EC4'),
    waterDeep: hexToRgb('#3A6A94'),
    cloudTop: hexToRgb('#FFFBF2'),
    cloudShd: hexToRgb('#C6D7E6'),
    hazeTint: hexToRgb('#D2E4E4'),
    isNight: 0,
  },
  // 0.25 — Prado & Riacho (Warm late-morning meadow)
  {
    skyTop: hexToRgb('#63A7C7'),
    skyMid: hexToRgb('#8CC5D9'),
    skyBot: hexToRgb('#BCE0DE'),
    horizon: hexToRgb('#E6ECD6'),
    mountainFar: hexToRgb('#89AEAC'),
    mountainLit: hexToRgb('#B4CFC0'),
    hillFar: hexToRgb('#6DA074'),
    hillMid: hexToRgb('#4F8950'),
    groundHi: hexToRgb('#94C25B'),
    groundMid: hexToRgb('#6AA14D'),
    groundShd: hexToRgb('#427441'),
    treeHi: hexToRgb('#9CCB5A'),
    treeMid: hexToRgb('#619C49'),
    treeShd: hexToRgb('#396A3F'),
    treeOut: hexToRgb('#244332'),
    trunkMid: hexToRgb('#96633E'),
    trunkShd: hexToRgb('#6B4433'),
    trunkOut: hexToRgb('#422926'),
    pathHi: hexToRgb('#E6C994'),
    pathMid: hexToRgb('#D0A970'),
    pathShd: hexToRgb('#A1784B'),
    waterHi: hexToRgb('#B7E4F0'),
    waterMid: hexToRgb('#5DA3C2'),
    waterDeep: hexToRgb('#366B91'),
    cloudTop: hexToRgb('#FFFDF5'),
    cloudShd: hexToRgb('#C7DCE3'),
    hazeTint: hexToRgb('#DCE8D8'),
    isNight: 0,
  },
  // 0.50 — Entardecer no Celeiro (Golden hour Stardew sunset)
  {
    skyTop: hexToRgb('#5E4E86'),
    skyMid: hexToRgb('#B86D6C'),
    skyBot: hexToRgb('#EB9C63'),
    horizon: hexToRgb('#F8D188'),
    mountainFar: hexToRgb('#7D5C72'),
    mountainLit: hexToRgb('#B87D70'),
    hillFar: hexToRgb('#6A5A5E'),
    hillMid: hexToRgb('#5B5942'),
    groundHi: hexToRgb('#8C8E46'),
    groundMid: hexToRgb('#68723E'),
    groundShd: hexToRgb('#3E4F33'),
    treeHi: hexToRgb('#B09A48'),
    treeMid: hexToRgb('#6C763B'),
    treeShd: hexToRgb('#3C4D34'),
    treeOut: hexToRgb('#26312C'),
    trunkMid: hexToRgb('#7C4E38'),
    trunkShd: hexToRgb('#543330'),
    trunkOut: hexToRgb('#352124'),
    pathHi: hexToRgb('#CE9A64'),
    pathMid: hexToRgb('#A6754B'),
    pathShd: hexToRgb('#754E3A'),
    waterHi: hexToRgb('#F7C882'),
    waterMid: hexToRgb('#9B707C'),
    waterDeep: hexToRgb('#4C4266'),
    cloudTop: hexToRgb('#FCE1A6'),
    cloudShd: hexToRgb('#BD7D7E'),
    hazeTint: hexToRgb('#E8B17E'),
    isNight: 0.35,
  },
  // 0.75 — Floresta das Lanternas (Cozy indigo twilight)
  {
    skyTop: hexToRgb('#1E2247'),
    skyMid: hexToRgb('#2D3363'),
    skyBot: hexToRgb('#4B4678'),
    horizon: hexToRgb('#785A7D'),
    mountainFar: hexToRgb('#2E3052'),
    mountainLit: hexToRgb('#48466C'),
    hillFar: hexToRgb('#243045'),
    hillMid: hexToRgb('#1E3238'),
    groundHi: hexToRgb('#365947'),
    groundMid: hexToRgb('#254238'),
    groundShd: hexToRgb('#192E2B'),
    treeHi: hexToRgb('#3B664C'),
    treeMid: hexToRgb('#23463C'),
    treeShd: hexToRgb('#17302E'),
    treeOut: hexToRgb('#122026'),
    trunkMid: hexToRgb('#4B3732'),
    trunkShd: hexToRgb('#332528'),
    trunkOut: hexToRgb('#201920'),
    pathHi: hexToRgb('#6E5948'),
    pathMid: hexToRgb('#53423B'),
    pathShd: hexToRgb('#3B2E2F'),
    waterHi: hexToRgb('#7E75A3'),
    waterMid: hexToRgb('#3B4670'),
    waterDeep: hexToRgb('#21294A'),
    cloudTop: hexToRgb('#8C7AA3'),
    cloudShd: hexToRgb('#4A456E'),
    hazeTint: hexToRgb('#4B476D'),
    isNight: 0.85,
  },
  // 1.00 — Fogueira sob as Estrelas (Deep magical night)
  {
    skyTop: hexToRgb('#10142A'),
    skyMid: hexToRgb('#161D38'),
    skyBot: hexToRgb('#212A4C'),
    horizon: hexToRgb('#303A60'),
    mountainFar: hexToRgb('#1A2138'),
    mountainLit: hexToRgb('#2B3554'),
    hillFar: hexToRgb('#152030'),
    hillMid: hexToRgb('#122429'),
    groundHi: hexToRgb('#244335'),
    groundMid: hexToRgb('#1A322A'),
    groundShd: hexToRgb('#122220'),
    treeHi: hexToRgb('#2A4F3E'),
    treeMid: hexToRgb('#1A3830'),
    treeShd: hexToRgb('#112624'),
    treeOut: hexToRgb('#0F1B20'),
    trunkMid: hexToRgb('#3E2F2C'),
    trunkShd: hexToRgb('#2A2024'),
    trunkOut: hexToRgb('#1B161E'),
    pathHi: hexToRgb('#57473C'),
    pathMid: hexToRgb('#42342E'),
    pathShd: hexToRgb('#2E2425'),
    waterHi: hexToRgb('#6476A8'),
    waterMid: hexToRgb('#2A3961'),
    waterDeep: hexToRgb('#18213D'),
    cloudTop: hexToRgb('#3D496E'),
    cloudShd: hexToRgb('#232C4A'),
    hazeTint: hexToRgb('#26304E'),
    isNight: 1,
  },
]

const NIGHT_OVERRIDE: BiomePalette = {
  ...DAY_PALETTES[4],
  skyTop: hexToRgb('#10142A'),
  skyMid: hexToRgb('#171F3D'),
  skyBot: hexToRgb('#222E52'),
  horizon: hexToRgb('#324066'),
  mountainFar: hexToRgb('#1C243D'),
  mountainLit: hexToRgb('#313D5E'),
  groundHi: hexToRgb('#284A3A'),
  groundMid: hexToRgb('#1D372E'),
  groundShd: hexToRgb('#142624'),
  treeHi: hexToRgb('#2E5944'),
  treeMid: hexToRgb('#1D3E35'),
  treeShd: hexToRgb('#132A28'),
  treeOut: hexToRgb('#101E24'),
  isNight: 1,
}

export function sampleBiomePalette(progress: number, forceNight: boolean): BiomePalette {
  const clamped = Math.max(0, Math.min(1, progress))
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
    mountainFar: lerpRgb(a.mountainFar, b.mountainFar, t),
    mountainLit: lerpRgb(a.mountainLit, b.mountainLit, t),
    hillFar: lerpRgb(a.hillFar, b.hillFar, t),
    hillMid: lerpRgb(a.hillMid, b.hillMid, t),
    groundHi: lerpRgb(a.groundHi, b.groundHi, t),
    groundMid: lerpRgb(a.groundMid, b.groundMid, t),
    groundShd: lerpRgb(a.groundShd, b.groundShd, t),
    treeHi: lerpRgb(a.treeHi, b.treeHi, t),
    treeMid: lerpRgb(a.treeMid, b.treeMid, t),
    treeShd: lerpRgb(a.treeShd, b.treeShd, t),
    treeOut: lerpRgb(a.treeOut, b.treeOut, t),
    trunkMid: lerpRgb(a.trunkMid, b.trunkMid, t),
    trunkShd: lerpRgb(a.trunkShd, b.trunkShd, t),
    trunkOut: lerpRgb(a.trunkOut, b.trunkOut, t),
    pathHi: lerpRgb(a.pathHi, b.pathHi, t),
    pathMid: lerpRgb(a.pathMid, b.pathMid, t),
    pathShd: lerpRgb(a.pathShd, b.pathShd, t),
    waterHi: lerpRgb(a.waterHi, b.waterHi, t),
    waterMid: lerpRgb(a.waterMid, b.waterMid, t),
    waterDeep: lerpRgb(a.waterDeep, b.waterDeep, t),
    cloudTop: lerpRgb(a.cloudTop, b.cloudTop, t),
    cloudShd: lerpRgb(a.cloudShd, b.cloudShd, t),
    hazeTint: lerpRgb(a.hazeTint, b.hazeTint, t),
    isNight: lerp(a.isNight, b.isNight, t),
  }

  if (!forceNight) return mixed

  const nt = 0.88
  return {
    skyTop: lerpRgb(mixed.skyTop, NIGHT_OVERRIDE.skyTop, nt),
    skyMid: lerpRgb(mixed.skyMid, NIGHT_OVERRIDE.skyMid, nt),
    skyBot: lerpRgb(mixed.skyBot, NIGHT_OVERRIDE.skyBot, nt),
    horizon: lerpRgb(mixed.horizon, NIGHT_OVERRIDE.horizon, nt),
    mountainFar: lerpRgb(mixed.mountainFar, NIGHT_OVERRIDE.mountainFar, nt),
    mountainLit: lerpRgb(mixed.mountainLit, NIGHT_OVERRIDE.mountainLit, nt),
    hillFar: lerpRgb(mixed.hillFar, NIGHT_OVERRIDE.hillFar, nt),
    hillMid: lerpRgb(mixed.hillMid, NIGHT_OVERRIDE.hillMid, nt),
    groundHi: lerpRgb(mixed.groundHi, NIGHT_OVERRIDE.groundHi, nt),
    groundMid: lerpRgb(mixed.groundMid, NIGHT_OVERRIDE.groundMid, nt),
    groundShd: lerpRgb(mixed.groundShd, NIGHT_OVERRIDE.groundShd, nt),
    treeHi: lerpRgb(mixed.treeHi, NIGHT_OVERRIDE.treeHi, nt),
    treeMid: lerpRgb(mixed.treeMid, NIGHT_OVERRIDE.treeMid, nt),
    treeShd: lerpRgb(mixed.treeShd, NIGHT_OVERRIDE.treeShd, nt),
    treeOut: lerpRgb(mixed.treeOut, NIGHT_OVERRIDE.treeOut, nt),
    trunkMid: lerpRgb(mixed.trunkMid, NIGHT_OVERRIDE.trunkMid, nt),
    trunkShd: lerpRgb(mixed.trunkShd, NIGHT_OVERRIDE.trunkShd, nt),
    trunkOut: lerpRgb(mixed.trunkOut, NIGHT_OVERRIDE.trunkOut, nt),
    pathHi: lerpRgb(mixed.pathHi, NIGHT_OVERRIDE.pathHi, nt),
    pathMid: lerpRgb(mixed.pathMid, NIGHT_OVERRIDE.pathMid, nt),
    pathShd: lerpRgb(mixed.pathShd, NIGHT_OVERRIDE.pathShd, nt),
    waterHi: lerpRgb(mixed.waterHi, NIGHT_OVERRIDE.waterHi, nt),
    waterMid: lerpRgb(mixed.waterMid, NIGHT_OVERRIDE.waterMid, nt),
    waterDeep: lerpRgb(mixed.waterDeep, NIGHT_OVERRIDE.waterDeep, nt),
    cloudTop: lerpRgb(mixed.cloudTop, NIGHT_OVERRIDE.cloudTop, nt),
    cloudShd: lerpRgb(mixed.cloudShd, NIGHT_OVERRIDE.cloudShd, nt),
    hazeTint: lerpRgb(mixed.hazeTint, NIGHT_OVERRIDE.hazeTint, nt),
    isNight: 1,
  }
}

export const BIOME_LABELS = [
  { max: 0.22, label: 'Manhã na Fazendinha', dot: '#EBB64B' },
  { max: 0.44, label: 'Prado & Riacho', dot: '#6DA35C' },
  { max: 0.64, label: 'Entardecer no Celeiro', dot: '#E38A3B' },
  { max: 0.84, label: 'Floresta das Lanternas', dot: '#8B7EC4' },
  { max: 1.01, label: 'Fogueira sob as Estrelas', dot: '#F4C553' },
]
