import { useEffect, useRef } from "react"

/*
 * Rosas digitales en 3D dibujadas con arte ASCII (canvas 2D).
 * La flor es una malla 3D real: pétalos en 4 capas + centro, tallo y hojas.
 * Se rota alrededor de su eje, se proyecta con perspectiva y cada celda de la
 * rejilla recibe el carácter ASCII más cercano (sombreado por profundidad).
 */

const CELL = 11
const FONT = "11px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
const RAMP = ".,:;+*x#%@" // de tenue a brillante (9 niveles)

type RGB = [number, number, number]
const mix = (a: RGB, b: RGB, k: number): RGB => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
]

const PETAL_DEEP: RGB = [232, 10, 108]
const PETAL: RGB = [255, 84, 172]
const ROSE: RGB = [248, 158, 182]
const WHITE: RGB = [255, 232, 240]
const CENTER: RGB = [204, 232, 92]
const LEAF: RGB = [118, 184, 84]
const STEM: RGB = [74, 138, 60]

type Pt = {
  x: number
  y: number
  z: number
  shade: number
  c: RGB
  ch?: string
}

function clamp(v: number, a: number, b: number) {
  return v < a ? a : v > b ? b : v
}

function buildRose(): Pt[] {
  const pts: Pt[] = []
  const addPetal = (
    angle: number,
    R0: number,
    L: number,
    W: number,
    tilt: number,
    cup: number,
    color: RGB,
  ) => {
    const SS = 16
    const TT = 10
    for (let i = 1; i <= SS; i++) {
      const s = i / SS
      const wHalf = W * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.8)), 0.7)
      if (wHalf < 0.002) continue
      for (let j = -TT; j <= TT; j++) {
        const t = j / TT
        const r = R0 + s * L * Math.cos(tilt)
        const phi = angle + (t * wHalf) / Math.max(0.12, r)
        const x = r * Math.cos(phi)
        const z = r * Math.sin(phi)
        const y =
          s * L * Math.sin(tilt) +
          cup * Math.sin(Math.PI * s) +
          0.06 * t * t * s
        const shade =
          0.42 +
          0.58 *
            Math.sin(Math.PI * Math.min(1, s * 1.02)) *
            (1 - 0.42 * t * t)
        pts.push({ x, y, z, shade, c: color })
      }
    }
  }

  // 4 capas de pétalos: exterior (oscuro) → interior (claro)
  const outer = 8
  for (let k = 0; k < outer; k++)
    addPetal((k / outer) * Math.PI * 2 + 0.15, 0.44, 0.52, 0.42, 0.42, 0.16, PETAL_DEEP)
  const mid = 7
  for (let k = 0; k < mid; k++)
    addPetal((k / mid) * Math.PI * 2 + 0.6, 0.27, 0.4, 0.34, 0.72, 0.14, PETAL)
  const inner = 5
  for (let k = 0; k < inner; k++)
    addPetal((k / inner) * Math.PI * 2 + 1.0, 0.13, 0.28, 0.25, 1.0, 0.12, ROSE)
  const bud = 4
  for (let k = 0; k < bud; k++)
    addPetal((k / bud) * Math.PI * 2 + 0.3, 0.04, 0.17, 0.15, 1.25, 0.1, WHITE)

  // centro (estambre) en espiral dorada
  for (let k = 0; k < 70; k++) {
    const a = k * 2.39996
    const r = Math.sqrt(k / 70) * 0.08
    pts.push({
      x: Math.cos(a) * r,
      y: 0.2 - (k / 70) * 0.03,
      z: Math.sin(a) * r,
      shade: 0.95,
      c: CENTER,
    })
  }
  return pts
}

function buildStem(): Pt[] {
  // Tallo grueso: sección circular muestreada en 3D (más ancho abajo, como tallo real)
  const pts: Pt[] = []
  const N = 72
  for (let i = 0; i <= N; i++) {
    const prog = i / N
    const y = -0.05 - prog * 1.75
    const cx = 0.1 * Math.sin(y * 2.2)
    const cz = 0.06 * Math.cos(y * 1.7)
    const r = 0.055 + prog * 0.025
    const steps = 2
    for (let a = -steps; a <= steps; a++) {
      for (let b = -steps; b <= steps; b++) {
        const ox = (a / steps) * r
        const oz = (b / steps) * r
        const d2 = (ox * ox + oz * oz) / (r * r)
        if (d2 > 1) continue
        pts.push({
          x: cx + ox,
          y,
          z: cz + oz,
          shade: 0.62 + 0.25 * (1 - d2),
          c: STEM,
          ch: "|",
        })
      }
    }
  }
  return pts
}

function buildLeaves(): Pt[] {
  const pts: Pt[] = []
  const addLeaf = (y0: number, angle: number, len: number, wid: number) => {
    const SS = 9
    const TT = 5
    const cx = 0.1 * Math.sin(y0 * 2.2)
    const cz = 0.06 * Math.cos(y0 * 1.7)
    for (let i = 1; i <= SS; i++) {
      const a = i / SS
      const hw = wid * Math.sin(Math.PI * Math.pow(a, 0.75))
      for (let j = -TT; j <= TT; j++) {
        const b = j / TT
        const d = a * len
        pts.push({
          x: cx + Math.cos(angle) * d - Math.sin(angle) * b * hw,
          z: cz + Math.sin(angle) * d + Math.cos(angle) * b * hw,
          y: y0 - a * len * 0.35 - 0.05 * b * b,
          shade: 0.5 + 0.42 * Math.sin(Math.PI * a),
          c: LEAF,
        })
      }
    }
  }
  addLeaf(-0.5, 0.5, 0.55, 0.2)
  addLeaf(-0.95, 3.4, 0.5, 0.18)
  return pts
}

type FlowerDef = {
  fx: number
  fy: number
  radius: number // fracción de min(w,h)
  phase: number
  speed: number
  tilt: number
}

const FLOWERS: FlowerDef[] = [
  { fx: 0.5, fy: 0.46, radius: 0.33, phase: 0, speed: 0.3, tilt: 0.36 },
  { fx: 0.17, fy: 0.36, radius: 0.17, phase: 1.8, speed: -0.24, tilt: 0.4 },
  { fx: 0.83, fy: 0.34, radius: 0.15, phase: 3.4, speed: 0.26, tilt: 0.4 },
]

type Dust = { x: number; y: number; vy: number; phase: number; ch: string; c: RGB }

export function FlowerWallpaper() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const cv = canvas
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rose = buildRose()
    const stem = buildStem()
    const leaves = buildLeaves()

    let w = 0
    let h = 0
    let cols = 0
    let rows = 0
    let raf = 0
    let last = 0
    let t = 0
    let dt = 0

    let depthBuf = new Float32Array(0)
    let charBuf = new Uint16Array(0)
    let rBuf = new Float32Array(0)
    let gBuf = new Float32Array(0)
    let bBuf = new Float32Array(0)

    let dust: Dust[] = []

    function build() {
      cols = Math.ceil(w / CELL)
      rows = Math.ceil(h / CELL)
      const n = cols * rows
      depthBuf = new Float32Array(n)
      charBuf = new Uint16Array(n)
      rBuf = new Float32Array(n)
      gBuf = new Float32Array(n)
      bBuf = new Float32Array(n)

      const count = Math.floor((w * h) / 26000)
      const chars = [".", "+", "*", "·", "o"]
      const palette: RGB[] = [PETAL, ROSE, [150, 215, 220], CENTER, WHITE]
      dust = []
      for (let i = 0; i < count; i++) {
        dust.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vy: -4 - Math.random() * 10,
          phase: Math.random() * Math.PI * 2,
          ch: chars[Math.floor(Math.random() * chars.length)],
          c: palette[Math.floor(Math.random() * palette.length)],
        })
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = cv.clientWidth || window.innerWidth
      h = cv.clientHeight || window.innerHeight
      cv.width = Math.max(1, Math.floor(w * dpr))
      cv.height = Math.max(1, Math.floor(h * dpr))
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
    }

    function rasterize(points: Pt[], def: FlowerDef, bloom: number, unit: number) {
      const cx = def.fx * w
      const cy = def.fy * h
      const ang = def.phase + t * def.speed
      const cosA = Math.cos(ang)
      const sinA = Math.sin(ang)
      const tilt = def.tilt + Math.sin(t * 0.5 + def.phase) * 0.03
      const cosX = Math.cos(tilt)
      const sinX = Math.sin(tilt)
      const camDist = 3.4
      const sizePx = def.radius * unit * bloom
      const focal = sizePx * 3.2

      depthBuf.fill(Infinity)
      charBuf.fill(0)

      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        // rotación alrededor del eje Y (vertical)
        const x1 = p.x * cosA - p.z * sinA
        const z1 = p.x * sinA + p.z * cosA
        // inclinación de cámara (mirando un poco desde arriba)
        const y2 = p.y * cosX + z1 * sinX
        const z2 = -p.y * sinX + z1 * cosX
        const depth = camDist + z2
        if (depth <= 0.2) continue
        const sx = cx + (x1 * focal) / depth
        const sy = cy - (y2 * focal) / depth
        const gx = Math.floor(sx / CELL)
        const gy = Math.floor(sy / CELL)
        if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue
        const idx = gy * cols + gx
        if (depth >= depthBuf[idx]) continue

        const depthNorm = clamp((z2 + 1.2) / 2.4, 0, 1)
        const bright = clamp(p.shade * (1.02 - 0.42 * depthNorm), 0, 1)
        const rampIdx = Math.min(RAMP.length - 1, Math.floor(bright * RAMP.length))
        const ch = p.ch ?? RAMP[rampIdx]
        const base = mix(p.c, [255, 255, 255], bright * 0.25)
        const k = 0.42 + 0.58 * bright

        depthBuf[idx] = depth
        charBuf[idx] = ch.charCodeAt(0)
        rBuf[idx] = base[0] * k
        gBuf[idx] = base[1] * k
        bBuf[idx] = base[2] * k
      }

      ctx!.font = FONT
      ctx!.textAlign = "center"
      ctx!.textBaseline = "middle"
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const idx = gy * cols + gx
          const code = charBuf[idx]
          if (!code) continue
          ctx!.fillStyle = `rgb(${rBuf[idx] | 0},${gBuf[idx] | 0},${bBuf[idx] | 0})`
          ctx!.fillText(String.fromCharCode(code), gx * CELL + CELL / 2, gy * CELL + CELL / 2)
        }
      }
    }

    function draw() {
      const g = ctx!.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, "#05060a")
      g.addColorStop(0.55, "#0a0a12")
      g.addColorStop(1, "#0d0712")
      ctx!.fillStyle = g
      ctx!.fillRect(0, 0, w, h)

      const unit = Math.min(w, h)

      // suave resplandor detrás de la rosa principal
      const glow = ctx!.createRadialGradient(w * 0.5, h * 0.46, 0, w * 0.5, h * 0.46, unit * 0.42)
      glow.addColorStop(0, "rgba(255,72,170,0.10)")
      glow.addColorStop(0.5, "rgba(255,72,170,0.035)")
      glow.addColorStop(1, "rgba(255,72,170,0)")
      ctx!.fillStyle = glow
      ctx!.fillRect(0, 0, w, h)

      const bloomRaw = Math.min(1, t / 3.2)
      const bloom = 0.35 + 0.65 * bloomRaw * bloomRaw * (3 - 2 * bloomRaw)

      for (const def of FLOWERS) {
        rasterize(stem, def, bloom, unit)
        rasterize(leaves, def, bloom, unit)
        rasterize(rose, def, bloom, unit)
      }

      // polvo brillante flotando
      ctx!.font = FONT
      ctx!.textAlign = "center"
      ctx!.textBaseline = "middle"
      for (const p of dust) {
        p.y += p.vy * dt
        if (p.y < -20) {
          p.y = h + 20
          p.x = Math.random() * w
        }
        const tw = 0.3 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.phase))
        ctx!.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${tw.toFixed(3)})`
        ctx!.fillText(p.ch, p.x, p.y)
      }

      // viñeta
      const vig = ctx!.createRadialGradient(w / 2, h / 2, unit * 0.4, w / 2, h / 2, Math.max(w, h) * 0.8)
      vig.addColorStop(0, "rgba(0,0,0,0)")
      vig.addColorStop(1, "rgba(0,0,0,0.5)")
      ctx!.fillStyle = vig
      ctx!.fillRect(0, 0, w, h)
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      if (!last) last = now
      dt = Math.min((now - last) / 1000, 0.1)
      if (dt < 1 / 30) return
      last = now
      t += dt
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
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />
}
