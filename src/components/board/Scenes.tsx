import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { Download, RotateCcw } from "lucide-react"
import { SITE, waLink } from "@/data/content"
import { CASE_CV } from "@/data/case"
import {
  GithubIcon,
  GmailIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/icons"

gsap.registerPlugin(ScrollTrigger)

export function ProfileScene() {
  const { t } = useTranslation()
  const facts = t("case.profile.facts", { returnObjects: true }) as {
    label: string
    value: string
  }[]

  return (
    <section id="perfil" className="scene" aria-labelledby="profile-title">
      <div className="wrap">
        <div className="scene-head">
          <p className="eyebrow">{t("case.profile.eyebrow")}</p>
          <h2 id="profile-title" className="scene-title">
            {t("case.profile.title")}
          </h2>
        </div>

        <div className="folder" style={{ rotate: "-0.3deg" }}>
          <span className="folder-tab">{t("case.profile.folder")}</span>
          <div className="profile-grid">
            <div className="paper profile-sheet">
              <p className="report-label">{t("case.profile.reportLabel")}</p>
              <p className="report-text">{t("case.profile.report")}</p>
              <span className="sig" aria-hidden>
                David Agudelo
              </span>
            </div>

            <div className="profile-side">
              <div className="paper facts">
                <span className="pin" data-pin aria-hidden />
                <p className="facts-title">{t("case.profile.factsTitle")}</p>
                <dl>
                  {facts.map((fact) => (
                    <div className="fact" key={fact.label}>
                      <dt className="fact-label">{fact.label}</dt>
                      <dd className="fact-value">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="note profile-note-a">{t("case.profile.note")}</p>
              <p
                className="note profile-note-b"
                data-pin
                aria-hidden
              >
                {t("case.profile.note2")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ExperienceScene() {
  const { t } = useTranslation()
  const roles = t("case.experience.roles", { returnObjects: true }) as {
    role: string
    period: string
    detail: string
  }[]
  const achievements = t("case.experience.achievements", {
    returnObjects: true,
  }) as { problem: string; action: string; result: string }[]

  return (
    <section
      id="experiencia"
      className="scene"
      aria-labelledby="experience-title"
    >
      <div className="wrap">
        <div className="scene-head">
          <p className="eyebrow">{t("case.experience.eyebrow")}</p>
          <h2 id="experience-title" className="scene-title">
            {t("case.experience.title")}
          </h2>
        </div>

        <div className="folder" style={{ rotate: "0.25deg" }}>
          <span className="folder-tab">
            {t("case.experience.company")} · {t("case.experience.location")}
          </span>
          <div className="exp-grid">
            <div className="paper exp-main">
              <div className="exp-company">
                <h3>{t("case.experience.company")}</h3>
                <span className="exp-period">{t("case.experience.period")}</span>
              </div>
              <p className="exp-summary">{t("case.experience.summary")}</p>

              <ol className="roles" aria-label={t("case.experience.rolesLabel")}>
                {roles.map((role) => (
                  <li className="role" key={role.role}>
                    <span className="role-name">{role.role}</span>
                    <span className="role-period">{role.period}</span>
                    <span className="role-detail">{role.detail}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="exp-side">
              <blockquote className="paper proof">
                <span className="pin" data-pin aria-hidden />
                <p className="proof-label">{t("case.experience.proofLabel")}</p>
                <p className="proof-text">{t("case.experience.proof")}</p>
              </blockquote>
              <p className="note exp-note">{t("case.method.note")}</p>
            </div>
          </div>
        </div>

        <div className="ach-grid">
          {achievements.map((item) => (
            <article className="paper achievement" key={item.problem}>
              <div className="ach-line">
                <span className="ach-label">{t("case.experience.problem")}</span>
                <p className="ach-text">{item.problem}</p>
              </div>
              <div className="ach-line">
                <span className="ach-label">{t("case.experience.action")}</span>
                <p className="ach-text">{item.action}</p>
              </div>
              <div className="ach-line">
                <span className="ach-label">{t("case.experience.result")}</span>
                <p className="ach-text">{item.result}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MethodScene() {
  const { t } = useTranslation()
  const steps = t("case.method.steps", { returnObjects: true }) as {
    title: string
    text: string
  }[]
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const tokenRef = useRef<HTMLSpanElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      const track = trackRef.current
      const token = tokenRef.current
      const grid = stepsRef.current
      if (!section || !track || !token || !grid) return
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stepEls = Array.from(
          grid.querySelectorAll<HTMLElement>(".method-step"),
        )
        const stamps = Array.from(
          grid.querySelectorAll<HTMLElement>(".method-stamp"),
        )
        if (stepEls.length === 0) return

        const pos = (i: number) => {
          const tr = track.getBoundingClientRect()
          const card = stepEls[i].getBoundingClientRect()
          const tok = token.getBoundingClientRect()
          return {
            x: card.left - tr.left + card.width / 2 - tok.width / 2,
            y: card.top - tr.top + 8,
          }
        }

        gsap.set(stamps, { opacity: 0, scale: 1.8, rotate: -16 })
        gsap.set(token, { opacity: 0, x: () => pos(0).x, y: () => pos(0).y })

        const tl = gsap.timeline({ paused: true })
        tlRef.current = tl
        stepEls.forEach((_, i) => {
          tl.to(token, {
            x: () => pos(i).x,
            y: () => pos(i).y,
            opacity: 1,
            duration: 0.45,
            ease: "power4.in",
          })
          tl.to(stamps[i], {
            opacity: 1,
            scale: 1,
            rotate: -8,
            duration: 0.18,
            ease: "power4.in",
          })
        })

        const trigger = ScrollTrigger.create({
          trigger: track,
          start: "top 68%",
          once: true,
          onEnter: () => tl.play(0),
        })

        const onRefresh = () => tl.invalidate()
        ScrollTrigger.addEventListener("refresh", onRefresh)

        return () => {
          trigger.kill()
          ScrollTrigger.removeEventListener("refresh", onRefresh)
          tl.kill()
          tlRef.current = null
        }
      })
      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="modus"
      ref={sectionRef}
      className="scene"
      aria-labelledby="method-title"
    >
      <div className="wrap">
        <div className="scene-head">
          <p className="eyebrow">{t("case.method.eyebrow")}</p>
          <h2 id="method-title" className="scene-title">
            {t("case.method.title")}
          </h2>
          <p className="scene-intro">{t("case.method.intro")}</p>
        </div>

        <div className="method-track" ref={trackRef}>
          <span className="method-token" ref={tokenRef} aria-hidden>
            {t("case.method.token")}
          </span>
          <div className="method-grid" ref={stepsRef}>
            {steps.map((step) => (
              <div className="method-step" key={step.title}>
                <span className="pin" aria-hidden />
                <h3 className="method-title">{step.title}</h3>
                <p className="method-text">{step.text}</p>
                <span className="sello method-stamp" aria-hidden>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="method-foot">
          <p className="note method-note" data-pin>
            <span className="pin" aria-hidden />
            {t("case.method.note")}
          </p>
          <button
            type="button"
            className="btn btn-paper btn-small method-replay"
            onClick={() => tlRef.current?.restart()}
          >
            <RotateCcw className="size-4" aria-hidden />
            {t("case.method.replay")}
          </button>
        </div>
      </div>
    </section>
  )
}

export function ToolsScene() {
  const { t } = useTranslation()
  const groups = t("case.tools.groups", { returnObjects: true }) as {
    label: string
    items: string[]
  }[]

  return (
    <section
      id="herramientas"
      className="scene"
      aria-labelledby="tools-title"
    >
      <div className="wrap">
        <div className="scene-head">
          <p className="eyebrow">{t("case.tools.eyebrow")}</p>
          <h2 id="tools-title" className="scene-title">
            {t("case.tools.title")}
          </h2>
        </div>

        <div className="paper tools-sheet">
          <span className="pin" data-pin aria-hidden />
          {groups.map((group) => (
            <div className="tool-row" key={group.label}>
              <h3 className="tool-label">{group.label}</h3>
              <div className="tool-chips">
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function OpenLinesScene() {
  const { t } = useTranslation()
  const notes = t("case.openLines.notes", { returnObjects: true }) as string[]
  const training = t("case.openLines.training", { returnObjects: true }) as {
    title: string
    school: string
    period: string
  }[]

  return (
    <section
      id="lineas"
      className="scene"
      aria-labelledby="lines-title"
    >
      <div className="wrap">
        <div className="scene-head">
          <p className="eyebrow">{t("case.openLines.eyebrow")}</p>
          <h2 id="lines-title" className="scene-title">
            {t("case.openLines.title")}
          </h2>
        </div>

        <div className="notes-cluster">
          {notes.map((text, i) => (
            <p className="note" key={text}>
              <span
                className="pin"
                data-pin={i === 0 || i === 2 ? "" : undefined}
                aria-hidden
              />
              {text}
            </p>
          ))}
        </div>

        <div className="paper training">
          <span className="pin" aria-hidden />
          <p className="training-label">{t("case.openLines.trainingLabel")}</p>
          <ul className="training-list">
            {training.map((item) => (
              <li className="training-item" key={item.title}>
                <span className="training-degree">{item.title}</span>
                <span className="training-meta">
                  {item.school}
                  {item.period ? ` · ${item.period}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ContactScene() {
  const { t } = useTranslation()
  const [stampKey, setStampKey] = useState<number | null>(null)
  const stamp = () => setStampKey((k) => (k ?? 0) + 1)

  const emailHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    t("case.contact.title"),
  )}`

  return (
    <section
      id="contacto"
      className="scene"
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <div className="folder contact-folder">
          <span className="folder-tab">
            {t("case.contact.eyebrow")} · {t("case.nav.contact")}
          </span>
          <div className="paper contact-sheet">
            <span className="pin" data-pin aria-hidden />
            <h2 id="contact-title" className="contact-title">
              {t("case.contact.title")}
            </h2>
            <p className="contact-text">{t("case.contact.text")}</p>

            <div className="contact-actions">
              <a
                className="btn btn-thread"
                href={waLink(t("case.contact.waMessage"))}
                target="_blank"
                rel="noreferrer"
                onClick={stamp}
              >
                <WhatsAppIcon className="size-4" aria-hidden />
                {t("case.contact.whatsapp")}
              </a>
              <a
                className="btn btn-paper"
                href={emailHref}
                onClick={stamp}
              >
                <GmailIcon className="size-4" aria-hidden />
                {t("case.contact.email")}
              </a>
              <a
                className="btn btn-paper"
                href={CASE_CV}
                download="David_Agudelo_Valencia_CV.pdf"
                onClick={stamp}
              >
                <Download className="size-4" aria-hidden />
                {t("case.contact.cv")}
              </a>
              <a
                className="btn btn-paper"
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={stamp}
              >
                <LinkedInIcon className="size-4" aria-hidden />
                {t("case.contact.linkedin")}
              </a>
              <a
                className="btn btn-paper"
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                onClick={stamp}
              >
                <GithubIcon className="size-4" aria-hidden />
                {t("case.contact.github")}
              </a>
            </div>

            <p className="contact-meta">
              {t("case.contact.privateNote")} · {SITE.city}
            </p>
          </div>

          {stampKey !== null && (
            <span
              key={stampKey}
              className="closed-stamp"
              role="status"
              aria-live="polite"
            >
              {t("case.contact.closed")}
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
