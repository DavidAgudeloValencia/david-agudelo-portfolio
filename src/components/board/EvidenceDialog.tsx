import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react"
import { createPortal } from "react-dom"
import { useTranslation } from "react-i18next"
import gsap from "gsap"
import { CheckCircle2, ExternalLink, ShieldAlert, X } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import type { CaseProject } from "@/data/case"

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

function AntiBotDemo() {
  const { t } = useTranslation()
  const [result, setResult] = useState<"pass" | "fail" | null>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = resultRef.current
    if (!el || !result) return
    if (prefersReduced()) {
      gsap.set(el, { opacity: 1, y: 0 })
      return
    }
    gsap.fromTo(
      el,
      { opacity: 0, y: 8, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out" },
    )
  }, [result])

  return (
    <div className="demobox">
      <h4 className="demobox-title">{t("case.evidence.antiBot.title")}</h4>
      <p className="demobox-caption">
        {t("case.evidence.antiBot.caption")}
      </p>
      <div className="antibot-actions">
        <button
          type="button"
          className="btn btn-paper btn-small"
          onClick={() => setResult("pass")}
        >
          {t("case.evidence.antiBot.normal")}
        </button>
        <button
          type="button"
          className="btn btn-thread btn-small"
          onClick={() => setResult("fail")}
        >
          {t("case.evidence.antiBot.instant")}
        </button>
        {result && (
          <button
            type="button"
            className="btn btn-paper btn-small"
            onClick={() => setResult(null)}
          >
            {t("case.evidence.antiBot.reset")}
          </button>
        )}
      </div>
      <div
        ref={resultRef}
        className={`antibot-result${result === "pass" ? " is-pass" : result === "fail" ? " is-fail" : ""}`}
        role="status"
        aria-live="polite"
      >
        {result === "pass" && (
          <>
            <CheckCircle2 className="size-4" aria-hidden />
            <span>{t("case.evidence.antiBot.pass")}</span>
          </>
        )}
        {result === "fail" && (
          <>
            <ShieldAlert className="size-4" aria-hidden />
            <span>{t("case.evidence.antiBot.fail")}</span>
          </>
        )}
        {!result && (
          <span className="antibot-idle">
            {t("case.evidence.antiBot.caption")}
          </span>
        )}
      </div>
    </div>
  )
}

type Props = {
  project: CaseProject
  originRect: DOMRect | null
  onClose: () => void
}

export function EvidenceDialog({ project, originRect, onClose }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.toLowerCase().startsWith("en") ? "en" : "es"
  const panelRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const closingRef = useRef(false)

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    const panel = panelRef.current
    const backdrop = backdropRef.current
    if (!panel || !backdrop || prefersReduced()) {
      onClose()
      return
    }
    gsap.to(panel, {
      opacity: 0,
      scale: 0.96,
      y: 10,
      duration: 0.32,
      ease: "power3.in",
      overwrite: "auto",
    })
    gsap.to(backdrop, {
      opacity: 0,
      duration: 0.28,
      delay: 0.03,
      onComplete: onClose,
    })
  }, [onClose])

  // Entrada (A05): la carpeta viaja desde la ficha hasta el centro y se abre.
  useEffect(() => {
    const panel = panelRef.current
    const backdrop = backdropRef.current
    if (!panel || !backdrop) return
    if (prefersReduced()) {
      gsap.fromTo([backdrop, panel], { opacity: 0 }, { opacity: 1, duration: 0.15 })
      return
    }
    if (originRect) {
      const pr = panel.getBoundingClientRect()
      const sx = Math.max(0.18, Math.min(1, originRect.width / pr.width))
      const sy = Math.max(0.12, Math.min(1, originRect.height / pr.height))
      gsap.set(backdrop, { opacity: 0 })
      gsap.to(backdrop, { opacity: 1, duration: 0.38, ease: "power2.out" })
      gsap.fromTo(
        panel,
        {
          x: originRect.left - pr.left,
          y: originRect.top - pr.top,
          scaleX: sx,
          scaleY: sy,
          transformOrigin: "0 0",
          opacity: 0.8,
        },
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 0.5,
          ease: "power3.inOut",
        },
      )
    } else {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3 })
      gsap.fromTo(
        panel,
        { opacity: 0, y: 22, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" },
      )
    }
  }, [originRect])

  // Foco atrapado + Esc + bloqueo de scroll.
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const previous = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    panel.focus({ preventScroll: true })

    const focusables = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        requestClose()
        return
      }
      if (event.key !== "Tab") return
      const items = focusables()
      if (items.length === 0) {
        event.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    panel.addEventListener("keydown", onKey)
    return () => {
      panel.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
      previous?.focus?.({ preventScroll: true })
    }
  }, [requestClose])

  const stop = (event: MouseEvent) => event.stopPropagation()
  const stampLabel =
    project.stamp === "live"
      ? t("case.evidence.stampLive")
      : t("case.evidence.stampOpen")

  return createPortal(
    <div
      ref={backdropRef}
      className="dialog-backdrop"
      onClick={requestClose}
    >
      <div
        ref={panelRef}
        className="dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-dialog-title"
        tabIndex={-1}
        onClick={stop}
      >
        <div className="dialog-top">
          <span className="dialog-num" aria-hidden>
            {project.index}
          </span>
          <div className="dialog-heading">
            <p className="dialog-kicker">{t("case.evidence.openCase")}</p>
            <h3 id="case-dialog-title" className="dialog-title">
              {project.name}
            </h3>
          </div>
          <span className="sello">{stampLabel}</span>
          <button
            type="button"
            className="dialog-close"
            aria-label={t("case.evidence.close")}
            onClick={requestClose}
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        {project.image && (
          <figure className="dialog-shot">
            <img
              src={`${import.meta.env.BASE_URL}gallery/${project.image}`}
              alt={`${project.name} — captura`}
              loading="lazy"
            />
          </figure>
        )}

        <div className="dialog-body">
          <section className="dialog-section">
            <h4>{t("case.evidence.problem")}</h4>
            <p>{project.problem[lang]}</p>
          </section>
          <section className="dialog-section">
            <h4>{t("case.evidence.built")}</h4>
            <p>{project.built[lang]}</p>
          </section>
          {project.decision && (
            <section className="dialog-section dialog-section--wide">
              <h4>{t("case.evidence.decision")}</h4>
              <p>{project.decision[lang]}</p>
            </section>
          )}
          <section className="dialog-section">
            <h4>{t("case.evidence.stack")}</h4>
            <div className="case-chips">
              {project.stack.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </section>
          <section className="dialog-section">
            <h4>{t("case.evidence.evidence")}</h4>
            <div className="dialog-links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  className="dialog-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.kind === "code" ? (
                    <GithubIcon className="size-4" aria-hidden />
                  ) : (
                    <ExternalLink className="size-4" aria-hidden />
                  )}
                  {link.kind === "code"
                    ? t("case.evidence.code")
                    : t("case.evidence.visit")}
                </a>
              ))}
            </div>
          </section>
        </div>

        {project.demo === "antibot" && <AntiBotDemo />}
      </div>
    </div>,
    document.body,
  )
}
