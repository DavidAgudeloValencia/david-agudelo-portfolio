import { useEffect, useRef } from "react"

export type AsciiTheme = "koi" | "medieval"

const FONT =
  "14px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"

/* ── maths ── */
const clamp = (v: number, a: number, b: number) =>
  v < a ? a : v > b ? b : v
const smoothstep = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a), 0, 1)
  return k * k * (3 - 2 * k)
}

function seededRand(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

/* ── colour ── */
type RGB = [number, number, number]
const hexToRgb = (hex: string): RGB => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const mixRgb = (a: RGB, b: RGB, k: number): RGB => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
]
const css = (c: RGB) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`

const WATER: RGB = [12, 46, 46]

/* ── koi body geometry (fractions of length; s: 0 = snout, 1 = tail tip) ── */
const BODY_END = 0.76
const BODY_SCALE = 1.55
function halfW(s: number) {
  if (s < 0.08) return 0.12 * Math.pow(Math.sin((s / 0.08) * (Math.PI / 2)), 0.5)
  if (s < 0.35) return 0.12 + 0.04 * smoothstep(0.08, 0.35, s)
  return 0.05 + 0.11 * (1 - smoothstep(0.35, BODY_END, s))
}
function tailW(s: number) {
  return 0.08 + 0.16 * Math.pow(smoothstep(0.74, 1, s), 0.7)
}

type Mark = { s: number; rs: number }
type Fish = {
  x: number
  y: number
  dir: 1 | -1
  speed: number
  len: number
  phase: number
  light: RGB
  accent: RGB
  marks: Mark[]
}

const VARIANTS: { light: string; accent: string }[] = [
  { light: "#f6f2ea", accent: "#d63a24" }, // vermilion (kohaku)
  { light: "#dee4e8", accent: "#e6a434" }, // gold
  { light: "#faf0e4", accent: "#ee8480" }, // sakura
]

type Star = { x: number; y: number; phase: number }

export function AsciiWallpaper({ theme }: { theme: AsciiTheme }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const cv = canvas
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let cell = 16
    let cols = 0
    let rows = 0
    let raf = 0
    let last = 0
    let t = 0

    const fish: Fish[] = []
    const stars: Star[] = []
    const rand = seededRand(20261223)

    function buildFish() {
      fish.length = 0
      const count = cols > 100 ? 9 : 7
      for (let i = 0; i < count; i++) {
        const v = VARIANTS[i % VARIANTS.length]
        const len = 9 + rand() * 4
        const marks: Mark[] = [
          { s: 0.28 + rand() * 0.06, rs: 0.11 + rand() * 0.03 },
          { s: 0.58 + rand() * 0.06, rs: 0.1 + rand() * 0.03 },
        ]
        fish.push({
          x: cols * 0.22 + rand() * cols * 0.48,
          y: 4 + rand() * Math.max(2, rows - 16),
          dir: rand() > 0.5 ? 1 : -1,
          speed: 3 + rand() * 3,
          len,
          phase: rand() * Math.PI * 2,
          light: hexToRgb(v.light),
          accent: hexToRgb(v.accent),
          marks,
        })
      }
    }

    function buildStars() {
      stars.length = 0
      for (let i = 0; i < Math.floor(cols * rows * 0.03); i++) {
        stars.push({
          x: Math.floor(rand() * cols),
          y: Math.floor(rand() * rows * 0.72),
          phase: rand() * Math.PI * 2,
        })
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = cv.clientWidth || window.innerWidth
      height = cv.clientHeight || window.innerHeight
      cv.width = Math.max(1, Math.floor(width * dpr))
      cv.height = Math.max(1, Math.floor(height * dpr))
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      cell = Math.max(13, Math.floor(height / 56))
      cols = Math.ceil(width / cell)
      rows = Math.ceil(height / cell)
      if (theme === "koi") buildFish()
      else buildStars()
    }

    /* sombrea multiplicando (conserva el tono): 0 = iluminado, 1 = sombra */
    function shadeColor(base: RGB, shade: number): RGB {
      const f = shade < 0.5 ? 1 + (0.5 - shade) * 0.32 : 1 - (shade - 0.5) * 0.5
      return [
        Math.min(255, base[0] * f),
        Math.min(255, base[1] * f),
        Math.min(255, base[2] * f),
      ]
    }

    function renderFish(f: Fish) {
      const L = f.len
      const x0 = Math.floor(f.x - L - 2)
      const x1 = Math.ceil(f.x + 2)
      const y0 = Math.floor(f.y - L * 0.4 - 2)
      const y1 = Math.ceil(f.y + L * 0.4 + 2)

      for (let cy = y0; cy <= y1; cy++) {
        for (let cx = x0; cx <= x1; cx++) {
          const d = f.dir === 1 ? f.x - cx : cx - f.x
          const s = d / L
          if (s < -0.12 || s > 1.04) continue
          const sc = clamp(s, 0, 1)

          const wave =
            Math.sin(sc * 6 - t * 5 + f.phase) * (0.15 + 0.85 * sc * sc) * L * 0.1
          const sy = f.y + wave
          const a = cy - sy
          const aw = Math.abs(a)
          const hw = halfW(sc) * L * BODY_SCALE

          const px = cx * cell
          const py = cy * cell

          if (sc <= BODY_END && aw <= hw) {
            const an = a / hw
            // ojo (punto oscuro cerca de la cabeza, parte alta)
            if (sc > 0.05 && sc < 0.14 && an < -0.2 && an > -0.7) {
              ctx!.fillStyle = "#1e1b18"
              ctx!.fillRect(px + cell * 0.15, py + cell * 0.15, cell * 0.7, cell * 0.7)
              continue
            }
            // cuerpo sólido con sombreado
            const red = f.marks.some((m) => Math.abs(sc - m.s) < m.rs)
            const base = red ? f.accent : f.light
            const shade = clamp(0.52 + 0.48 * an, 0, 1)
            ctx!.fillStyle = css(shadeColor(base, shade))
            ctx!.fillRect(px, py, cell, cell)
          } else if (sc > BODY_END && aw <= tailW(sc) * L * BODY_SCALE) {
            // cola sólida conectada al cuerpo, translúcida pero visible
            const fade = 1 - (sc - BODY_END) / (1 - BODY_END)
            const alpha = 0.5 + 0.5 * fade
            ctx!.fillStyle = css(mixRgb(f.light, WATER, 1 - alpha))
            ctx!.fillRect(px, py, cell, cell)
          }
        }
      }
    }

    function drawKoi() {
      ctx!.font = FONT
      ctx!.textBaseline = "top"

      // agua: múltiples tonos (cian → azul profundo) + caustics de colores
      for (let y = 0; y < rows; y++) {
        const depth = y / rows // 0 = superficie, 1 = fondo
        for (let x = 0; x < cols; x++) {
          const n1 =
            Math.sin(x * 0.22 + t * 1.5) +
            Math.sin(y * 0.3 - t * 1.1) +
            Math.sin((x + y) * 0.13 + t * 0.6)
          const n2 =
            Math.cos(x * 0.35 - t * 0.8) +
            Math.sin(y * 0.2 + t * 1.2) +
            Math.cos((x - y) * 0.18 + t * 0.45)
          const n = n1 + n2 * 0.7
          const light = clamp((n + 3.6) / 7.2, 0, 1)
          // matiz variable (espacial + deriva lenta en el tiempo)
          const hue = Math.sin(x * 0.06 + y * 0.05 + t * 0.25) * 14
          const r = 8 + light * 30 - depth * 2 + hue * 0.3
          const g = 46 + light * 58 - depth * 16 + hue * 0.4
          const b = 60 + light * 56 + depth * 10 - hue * 0.25
          ctx!.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`
          ctx!.fillRect(x * cell, y * cell, cell, cell)
          if (n > 2.4) {
            ctx!.fillStyle = "rgba(220,245,240,0.75)" // blanco-cian
            ctx!.fillText("≈", x * cell, y * cell)
          } else if (n > 1.2) {
            ctx!.fillStyle = "rgba(150,220,205,0.55)" // cian
            ctx!.fillText("~", x * cell, y * cell)
          } else if (n > 0.2) {
            ctx!.fillStyle = "rgba(110,175,190,0.4)" // azul-teal
            ctx!.fillText("·", x * cell, y * cell)
          }
        }
      }

      for (const f of fish) renderFish(f)
    }

    function drawMedieval() {
      for (let y = 0; y < rows; y++) {
        const p = y / rows
        ctx!.fillStyle = css([
          Math.floor(16 + p * 34),
          Math.floor(12 + p * 26),
          Math.floor(42 + p * 26),
        ])
        ctx!.fillRect(0, y * cell, width, cell)
      }
      ctx!.font = FONT
      ctx!.textBaseline = "top"

      for (const s of stars) {
        const tw = (Math.sin(t * 1.6 + s.phase) + 1) / 2
        if (tw > 0.4) {
          ctx!.fillStyle = `rgba(235,230,214,${0.2 + tw * 0.8})`
          const c = tw > 0.85 ? "✦" : tw > 0.6 ? "·" : "*"
          ctx!.fillText(c, s.x * cell, s.y * cell)
        }
      }

      const mx = cols - 9
      ctx!.fillStyle = "#e8d9a8"
      ctx!.fillText("◯", mx * cell, 2 * cell)
      ctx!.fillStyle = "#1a1430"
      ctx!.fillText("◒", mx * cell, 2 * cell)

      for (let x = 0; x < cols; x++) {
        const mh = Math.floor(4 + 3 * Math.abs(Math.sin(x * 0.35 + 1)))
        const base = rows - 8
        for (let y = base; y < rows; y++) {
          if (y >= base - mh && y < base) {
            ctx!.fillStyle = "#181226"
            ctx!.fillText("▲", x * cell, y * cell)
          }
        }
      }

      const cy0 = rows - 6
      for (let x = 0; x < cols; x++) {
        const tower = x % 14 < 5 && Math.floor(x / 14) % 2 === 0
        const th = tower ? 4 : 2
        for (let y = cy0; y < rows; y++) {
          const wallTop = cy0 - th
          if (y < wallTop) continue
          let ch: string
          if (tower && y === wallTop) ch = "▲"
          else if (!tower && y === wallTop) ch = "▄"
          else if (y < cy0) ch = "█"
          else ch = x % 2 === 0 ? "▓" : "▒"
          ctx!.fillStyle = tower ? "#2c2640" : "#221c34"
          ctx!.fillText(ch, x * cell, y * cell)
        }
      }

      const dx = Math.floor(((Math.sin(t * 0.4) + 1) / 2) * (cols - 16))
      const dy = Math.floor(3 + Math.sin(t * 1.3) * 1.5)
      ctx!.fillStyle = "#c05a3a"
      ctx!.fillText("🐉", dx * cell, dy * cell)
      ctx!.fillStyle = "rgba(255,180,120,0.5)"
      for (let i = 1; i <= 3; i++) {
        ctx!.fillText("·", (dx - i) * cell, (dy + i) * cell)
      }
    }

    function draw() {
      if (theme === "koi") drawKoi()
      else drawMedieval()
    }

    function step(dt: number) {
      const minX = cols * 0.22
      const maxX = cols * 0.7
      for (const f of fish) {
        f.x += f.speed * f.dir * dt
        if (f.x > maxX) {
          f.x = maxX
          f.dir = -1
        } else if (f.x < minX) {
          f.x = minX
          f.dir = 1
        }
      }
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      if (!last) last = now
      const dt = Math.min((now - last) / 1000, 0.1)
      if (dt < 1 / 30) return
      last = now
      t += dt
      step(dt)
      draw()
    }

    resize()
    window.addEventListener("resize", resize)
    draw()

    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [theme])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 size-full"
    />
  )
}
