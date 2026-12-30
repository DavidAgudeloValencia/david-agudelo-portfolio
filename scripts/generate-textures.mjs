// Genera texturas WebP procedurales (<60 KB) para el tablero del caso.
// Uso: node scripts/generate-textures.mjs
import sharp from "sharp"
import { mkdirSync } from "node:fs"

mkdirSync("public/textures", { recursive: true })

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeTile(size, base, opts) {
  const { seed, grain, speckles, fibers } = opts
  const rand = mulberry32(seed)
  const buf = Buffer.alloc(size * size * 3)
  const [br, bg, bb] = base
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = (rand() - 0.5) * grain
      const i = (y * size + x) * 3
      buf[i] = Math.max(0, Math.min(255, br + n))
      buf[i + 1] = Math.max(0, Math.min(255, bg + n))
      buf[i + 2] = Math.max(0, Math.min(255, bb + n))
    }
  }
  // Motas / fibras suaves
  for (let s = 0; s < speckles; s++) {
    const cx = Math.floor(rand() * size)
    const cy = Math.floor(rand() * size)
    const r = 1 + rand() * 3
    const d = (rand() > 0.5 ? 1 : -1) * (6 + rand() * 14)
    for (let y = Math.max(0, Math.floor(cy - r)); y < Math.min(size, cy + r + 1); y++) {
      for (let x = Math.max(0, Math.floor(cx - r)); x < Math.min(size, cx + r + 1); x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 > r * r) continue
        const i = (y * size + x) * 3
        buf[i] = Math.max(0, Math.min(255, buf[i] + d))
        buf[i + 1] = Math.max(0, Math.min(255, buf[i + 1] + d))
        buf[i + 2] = Math.max(0, Math.min(255, buf[i + 2] + d * 0.8))
      }
    }
  }
  for (let f = 0; f < (fibers || 0); f++) {
    const y0 = rand() * size
    const x0 = rand() * size
    const len = 10 + rand() * 40
    const ang = rand() * Math.PI
    const d = (rand() > 0.5 ? 1 : -1) * (5 + rand() * 6)
    for (let k = 0; k < len; k++) {
      const x = Math.round((x0 + Math.cos(ang) * k + size) % size)
      const y = Math.round((y0 + Math.sin(ang) * k * 0.4 + size) % size)
      const i = (y * size + x) * 3
      buf[i] = Math.max(0, Math.min(255, buf[i] + d))
      buf[i + 1] = Math.max(0, Math.min(255, buf[i + 1] + d))
      buf[i + 2] = Math.max(0, Math.min(255, buf[i + 2] + d))
    }
  }
  return sharp(buf, { raw: { width: size, height: size, channels: 3 } })
}

// Papel (#ECE7DA)
await makeTile(360, [236, 231, 218], { seed: 11, grain: 14, speckles: 260, fibers: 90 })
  .webp({ quality: 52 })
  .toFile("public/textures/paper.webp")

// Corcho (#B28B62)
await makeTile(360, [178, 139, 98], { seed: 23, grain: 22, speckles: 900, fibers: 30 })
  .webp({ quality: 50 })
  .toFile("public/textures/cork.webp")

// Grano sutil para superponer (RGBA, alfa bajo)
const nsize = 220
const rand = mulberry32(41)
const rgba = Buffer.alloc(nsize * nsize * 4)
for (let i = 0; i < nsize * nsize; i++) {
  const v = rand()
  rgba[i * 4] = 0
  rgba[i * 4 + 1] = 0
  rgba[i * 4 + 2] = 0
  rgba[i * 4 + 3] = Math.floor(v * 42)
}
await sharp(rgba, { raw: { width: nsize, height: nsize, channels: 4 } })
  .webp({ quality: 45, alphaQuality: 45 })
  .toFile("public/textures/noise.webp")

console.log("texturas listas")
