import { useCallback, useEffect, useRef, useState, type RefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin)

type Props = {
  boardRef: RefObject<HTMLDivElement | null>
  lang: string
}

type Point = { x: number; y: number }

function buildPath(points: Point[]) {
  if (points.length < 2) return ""
  const r = (n: number) => Math.round(n * 10) / 10
  let d = `M ${r(points[0].x)} ${r(points[0].y)}`
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    const dx = b.x - a.x
    const dy = b.y - a.y
    const dir = dy >= 0 ? 1 : -1
    const bend = Math.max(34, Math.abs(dy) * 0.42)
    const c1x = a.x + dx * 0.12
    const c1y = a.y + dir * Math.min(bend, Math.max(34, Math.abs(dy) * 0.9))
    const c2x = b.x - dx * 0.12
    const c2y = b.y - dir * Math.min(bend, Math.max(34, Math.abs(dy) * 0.9))
    d += ` C ${r(c1x)} ${r(c1y)}, ${r(c2x)} ${r(c2y)}, ${r(b.x)} ${r(b.y)}`
  }
  return d
}

export function Thread({ boardRef, lang }: Props) {
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [d, setD] = useState("")
  const pathRef = useRef<SVGPathElement>(null)
  const introDone = useRef(false)

  const measure = useCallback(() => {
    const board = boardRef.current
    if (!board) return
    const boardRect = board.getBoundingClientRect()
    const pins = Array.from(
      board.querySelectorAll<HTMLElement>("[data-pin]"),
    ).filter((el) => el.offsetParent !== null)
    const points: Point[] = pins.map((el) => {
      const rect = el.getBoundingClientRect()
      return {
        x: rect.left - boardRect.left + rect.width / 2,
        y: rect.top - boardRect.top + rect.height / 2,
      }
    })
    setSize({ w: board.offsetWidth, h: board.scrollHeight })
    setD(buildPath(points))
  }, [boardRef])

  useEffect(() => {
    let raf = 0
    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }
    schedule()
    const t = window.setTimeout(schedule, 350)
    const t2 = window.setTimeout(schedule, 1400)
    const board = boardRef.current
    const ro = new ResizeObserver(schedule)
    if (board) ro.observe(board)
    window.addEventListener("resize", schedule)
    window.addEventListener("load", schedule)
    window.addEventListener("da:rethread", schedule)
    if (document.fonts?.ready) void document.fonts.ready.then(schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(t)
      window.clearTimeout(t2)
      ro.disconnect()
      window.removeEventListener("resize", schedule)
      window.removeEventListener("load", schedule)
      window.removeEventListener("da:rethread", schedule)
    }
  }, [boardRef, measure, lang])

  useGSAP(
    () => {
      const path = pathRef.current
      const board = boardRef.current
      if (!path || !board || !d) return
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Mide en qué fracción del hilo cae cada chinche y lo sincroniza con una
        // línea de lectura al 60 % del alto de la ventana: el hilo llega a cada
        // pin cuando ese pin está a la vista, no cuando la escena ya se fue.
        if (typeof path.getTotalLength !== "function") return
        const total = path.getTotalLength()
        if (!total) return
        const boardRect = board.getBoundingClientRect()
        const boardTopDoc = window.scrollY + boardRect.top
        const pinEls = Array.from(
          board.querySelectorAll<HTMLElement>("[data-pin]"),
        ).filter((el) => el.offsetParent !== null)

        const marks = pinEls
          .map((el) => {
            const rect = el.getBoundingClientRect()
            const px = rect.left - boardRect.left + rect.width / 2
            const py = rect.top - boardRect.top + rect.height / 2
            let bestLen = 0
            let bestDist = Infinity
            const samples = 260
            for (let s = 0; s <= samples; s++) {
              const len = (total * s) / samples
              const pt = path.getPointAtLength(len)
              const dist = (pt.x - px) ** 2 + (pt.y - py) ** 2
              if (dist < bestDist) {
                bestDist = dist
                bestLen = len
              }
            }
            return {
              docY: window.scrollY + rect.top + rect.height / 2,
              frac: bestLen / total,
            }
          })
          .sort((a, b) => a.docY - b.docY)

        for (let i = 1; i < marks.length; i++) {
          marks[i].frac = Math.max(marks[i].frac, marks[i - 1].frac)
        }

        const computeTarget = () => {
          if (marks.length === 0) return 1
          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight,
          )
          if (window.scrollY >= maxScroll - 2) return 1
          const focusY = window.scrollY + window.innerHeight * 0.6
          if (focusY <= marks[0].docY) return marks[0].frac
          for (let i = 0; i < marks.length - 1; i++) {
            const a = marks[i]
            const b = marks[i + 1]
            if (focusY <= b.docY) {
              const t = (focusY - a.docY) / Math.max(1, b.docY - a.docY)
              return a.frac + (b.frac - a.frac) * Math.max(0, Math.min(1, t))
            }
          }
          const last = marks[marks.length - 1]
          const docBottom =
            boardTopDoc + document.documentElement.scrollHeight
          const t =
            (focusY - last.docY) / Math.max(1, docBottom - last.docY)
          return last.frac + (1 - last.frac) * Math.max(0, Math.min(1, t))
        }

        const apply = () => {
          const target = Math.max(0, Math.min(1, computeTarget()))
          gsap.set(path, {
            drawSVG: `0% ${(target * 100).toFixed(2)}%`,
          })
        }

        const trigger = ScrollTrigger.create({
          trigger: board,
          start: "top top",
          end: "bottom bottom",
          onUpdate: () => {
            if (introDone.current) apply()
          },
          onRefresh: () => {
            if (introDone.current) apply()
          },
        })

        if (!introDone.current) {
          gsap.set(path, { drawSVG: "0% 0%" })
          const initial = Math.max(0, Math.min(1, computeTarget()))
          gsap.to(path, {
            drawSVG: `0% ${(initial * 100).toFixed(2)}%`,
            duration: 1.1,
            ease: "power2.inOut",
            delay: 0.25,
            onComplete: () => {
              introDone.current = true
              apply()
            },
          })
        } else {
          apply()
        }

        return () => {
          trigger.kill()
        }
      })
      return () => mm.revert()
    },
    { dependencies: [d], revertOnUpdate: true },
  )

  useEffect(() => {
    if (size.h) ScrollTrigger.refresh()
  }, [size.h])

  if (!d) return null

  return (
    <svg
      className="thread-svg"
      viewBox={`0 0 ${size.w} ${size.h}`}
      width={size.w}
      height={size.h}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path ref={pathRef} d={d} />
    </svg>
  )
}
