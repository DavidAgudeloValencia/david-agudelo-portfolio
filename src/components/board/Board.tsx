import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Thread } from "@/components/board/Thread"
import { EvidenceScene } from "@/components/board/EvidenceScene"
import {
  ContactScene,
  ExperienceScene,
  MethodScene,
  OpenLinesScene,
  ProfileScene,
  ToolsScene,
} from "@/components/board/Scenes"
import { navigateTo } from "@/App"

gsap.registerPlugin(ScrollTrigger)

const SECTIONS = [
  { id: "perfil", key: "case.nav.profile" },
  { id: "experiencia", key: "case.nav.experience" },
  { id: "pruebas", key: "case.nav.evidence" },
  { id: "contacto", key: "case.nav.contact" },
] as const

const LANGS = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
] as const

function BoardNav() {
  const { t, i18n } = useTranslation()
  const current = i18n.language.toLowerCase().startsWith("en") ? "en" : "es"
  const [active, setActive] = useState<string>("inicio")

  useEffect(() => {
    document.documentElement.lang = current
  }, [current])

  useEffect(() => {
    const sections = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => !!el,
    )
    if (sections.length === 0) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    )
    sections.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const switchLang = (code: string) => {
    void i18n.changeLanguage(code)
    localStorage.setItem("vitrina-lang", code)
  }

  return (
    <>
      <header className="board-nav">
        <div className="nav-inner">
          <a className="nav-brand" href="#inicio">
            David Agudelo
          </a>
          <nav className="nav-tabs" aria-label={t("case.nav.label")}>
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`nav-tab${active === section.id ? " is-active" : ""}`}
                aria-current={active === section.id ? "true" : undefined}
              >
                {t(section.key)}
              </a>
            ))}
          </nav>
          <div className="nav-lang" role="group" aria-label="Idioma / Language">
            {LANGS.map((lang) => (
              <button
                key={lang.code}
                type="button"
                className={`lang-btn${current === lang.code ? " is-active" : ""}`}
                aria-pressed={current === lang.code}
                onClick={() => switchLang(lang.code)}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <nav className="bottom-nav" aria-label={t("case.nav.label")}>
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`bottom-tab${active === section.id ? " is-active" : ""}`}
            aria-current={active === section.id ? "true" : undefined}
          >
            {t(section.key)}
          </a>
        ))}
      </nav>
    </>
  )
}

function Hero() {
  const { t } = useTranslation()
  const chips = t("case.hero.chips", { returnObjects: true }) as {
    value: string
    label: string
  }[]

  return (
    <section id="inicio" aria-labelledby="hero-title">
      <div className="wrap hero">
        <div className="hero-copy">
          <p className="hero-eyebrow">{t("case.hero.eyebrow")}</p>
          <h1 id="hero-title" className="hero-name">
            <span>David</span>
            <span>Agudelo</span>
          </h1>
          <p className="hero-role">{t("case.hero.role")}</p>
          <div className="hero-cta">
            <a className="btn btn-thread" href="#perfil">
              <ArrowDown className="size-4" aria-hidden />
              {t("case.hero.ctaThread")}
            </a>
            <a
              className="btn btn-paper"
              href="/resumen"
              onClick={(event) => {
                event.preventDefault()
                navigateTo("/resumen")
                window.scrollTo({ top: 0 })
              }}
            >
              {t("case.hero.ctaSummary")}
            </a>
          </div>
        </div>

        <div className="hero-board">
          <figure className="snapshot tape">
            <span className="pin" data-pin aria-hidden />
            <img
              className="snapshot-img"
              src={`${import.meta.env.BASE_URL}foto-perfil.jpg`}
              alt={t("case.hero.photoAlt")}
              width={800}
              height={1000}
              fetchPriority="high"
            />
            <figcaption className="snapshot-caption">
              {t("case.hero.photoCaption")}
            </figcaption>
          </figure>

          {chips.map((chip, index) => (
            <div
              className={`paper ficha ficha--${index + 1} draggable hero-ficha`}
              key={chip.value}
            >
              <span className="pin" data-pin aria-hidden />
              <span className="ficha-value">{chip.value}</span>
              <span className="ficha-label">{chip.label}</span>
            </div>
          ))}

          <p className="note hero-note draggable">
            {t("case.hero.annotation")}
          </p>
        </div>
      </div>
    </section>
  )
}

export function Board() {
  const { t, i18n } = useTranslation()
  const boardRef = useRef<HTMLDivElement>(null)
  const lang = i18n.language

  const [booting, setBooting] = useState<boolean>(() => {
    if (typeof window === "undefined") return false
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false
    }
    try {
      if (sessionStorage.getItem("da_lamp_seen")) return false
      sessionStorage.setItem("da_lamp_seen", "1")
    } catch {
      // sin almacenamiento: se muestra una vez por carga
    }
    return true
  })

  useEffect(() => {
    if (!booting) return
    const stop = () => setBooting(false)
    const timer = window.setTimeout(stop, 1250)
    window.addEventListener("pointerdown", stop, { once: true })
    window.addEventListener("keydown", stop, { once: true })
    window.addEventListener("wheel", stop, { once: true, passive: true })
    window.addEventListener("touchstart", stop, { once: true, passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("pointerdown", stop)
      window.removeEventListener("keydown", stop)
      window.removeEventListener("wheel", stop)
      window.removeEventListener("touchstart", stop)
    }
  }, [booting])

  // A02 (fichas) y A04 (revelado de la foto).
  useGSAP(
    () => {
      const board = boardRef.current
      if (!board || booting) return
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fichas = board.querySelectorAll<HTMLElement>(".hero-ficha")
        gsap.from(fichas, {
          y: -46,
          opacity: 0,
          duration: 0.45,
          ease: "back.out(1.4)",
          stagger: 0.08,
          delay: 0.05,
          clearProps: "opacity,transform",
        })

        const img = board.querySelector<HTMLElement>(".snapshot-img")
        let revealed = false
        const reveal = () => {
          if (revealed || !img) return
          revealed = true
          gsap.fromTo(
            img,
            { filter: "grayscale(1) brightness(0.35) contrast(1.1)" },
            {
              filter: "grayscale(0) brightness(1) contrast(1)",
              duration: 1.4,
              ease: "power1.inOut",
              clearProps: "filter",
            },
          )
        }
        if (img) {
          if (img.getBoundingClientRect().top < window.innerHeight * 0.85) {
            reveal()
          } else {
            const st = ScrollTrigger.create({
              trigger: img,
              start: "top 85%",
              once: true,
              onEnter: reveal,
            })
            return () => st.kill()
          }
        }
      })
      return () => mm.revert()
    },
    { dependencies: [booting], scope: boardRef },
  )

  // A06: arrastrar papeles (solo ratón con puntero fino y sin movimiento reducido).
  useEffect(() => {
    const board = boardRef.current
    if (!board) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(pointer: fine)").matches) return

    const cleanups: Array<() => void> = []
    board.querySelectorAll<HTMLElement>(".draggable").forEach((el) => {
      let dragging = false
      let startX = 0
      let startY = 0
      let baseX = 0
      let baseY = 0
      let tx = 0
      let ty = 0
      let vx = 0
      let vy = 0
      let lastX = 0
      let lastY = 0
      let lastT = 0
      let raf = 0

      const apply = () => {
        el.style.translate = `${tx}px ${ty}px`
        window.dispatchEvent(new Event("da:rethread"))
      }

      const onDown = (event: PointerEvent) => {
        if (event.button !== 0) return
        const target = event.target as HTMLElement
        if (target.closest("a,button")) return
        event.preventDefault()
        dragging = true
        el.classList.add("is-dragging")
        el.setPointerCapture(event.pointerId)
        startX = event.clientX
        startY = event.clientY
        tx = baseX
        ty = baseY
        lastX = event.clientX
        lastY = event.clientY
        lastT = performance.now()
        vx = 0
        vy = 0
        cancelAnimationFrame(raf)
      }

      const onMove = (event: PointerEvent) => {
        if (!dragging) return
        const now = performance.now()
        const dx = event.clientX - lastX
        const dy = event.clientY - lastY
        const dt = Math.max(1, now - lastT)
        vx = (dx / dt) * 16
        vy = (dy / dt) * 16
        lastX = event.clientX
        lastY = event.clientY
        lastT = now
        tx = baseX + (event.clientX - startX)
        ty = baseY + (event.clientY - startY)
        apply()
      }

      const glide = () => {
        vx *= 0.92
        vy *= 0.92
        if (Math.abs(vx) < 0.2 && Math.abs(vy) < 0.2) {
          baseX = tx
          baseY = ty
          window.dispatchEvent(new Event("da:rethread"))
          return
        }
        tx += vx
        ty += vy
        apply()
        raf = requestAnimationFrame(glide)
      }

      const onUp = (event: PointerEvent) => {
        if (!dragging) return
        dragging = false
        el.classList.remove("is-dragging")
        try {
          el.releasePointerCapture(event.pointerId)
        } catch {
          // el puntero ya no está capturado
        }
        baseX = tx
        baseY = ty
        if (Math.abs(vx) > 1.5 || Math.abs(vy) > 1.5) {
          raf = requestAnimationFrame(glide)
        } else {
          window.dispatchEvent(new Event("da:rethread"))
        }
      }

      el.addEventListener("pointerdown", onDown)
      el.addEventListener("pointermove", onMove)
      el.addEventListener("pointerup", onUp)
      el.addEventListener("pointercancel", onUp)
      cleanups.push(() => {
        cancelAnimationFrame(raf)
        el.removeEventListener("pointerdown", onDown)
        el.removeEventListener("pointermove", onMove)
        el.removeEventListener("pointerup", onUp)
        el.removeEventListener("pointercancel", onUp)
      })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])

  return (
    <div className="board" ref={boardRef}>
      {booting && <div className="lamp-boot" aria-hidden />}
      <a className="skip-link" href="#perfil">
        {t("case.nav.skip")}
      </a>
      <BoardNav />
      <Thread boardRef={boardRef} lang={lang} />

      <main className="board-main">
        <Hero />
        <ProfileScene />
        <ExperienceScene />
        <EvidenceScene />
        <MethodScene />
        <ToolsScene />
        <OpenLinesScene />
        <ContactScene />

        <div className="wrap">
          <footer className="desk">
            <div className="desk-left">
              <span>{t("case.contact.footer")}</span>
              <a
                href="/privacidad"
                className="desk-privacy"
                onClick={(event) => {
                  event.preventDefault()
                  navigateTo("/privacidad")
                  window.scrollTo({ top: 0 })
                }}
              >
                {t("case.contact.privacy")}
              </a>
            </div>

            <a
              href="/portafolio"
              className="laptop-block"
              aria-label={`${t("case.contact.hiddenLabel")}: ${t("case.contact.hiddenCta")}`}
              onClick={(event) => {
                event.preventDefault()
                navigateTo("/portafolio")
              }}
            >
              <span className="laptop-note">
                ({t("case.contact.hiddenNote")})
              </span>
              <span className="laptop" aria-hidden>
                <span className="laptop-screen">
                  <img
                    src={`${import.meta.env.BASE_URL}cat_bg/cat_static.webp`}
                    alt=""
                    loading="lazy"
                  />
                </span>
                <span className="laptop-base" />
              </span>
              <span className="laptop-label">
                {t("case.contact.hiddenLabel")}
              </span>
              <span className="laptop-cta">
                {t("case.contact.hiddenCta")} <ArrowUpRight className="inline size-4" aria-hidden />
              </span>
            </a>
          </footer>
        </div>
      </main>
    </div>
  )
}
