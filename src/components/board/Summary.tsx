import { useTranslation } from "react-i18next"
import { ArrowLeft, Download } from "lucide-react"
import { SITE, waLink } from "@/data/content"
import { CASE_CV, CASE_PROJECTS } from "@/data/case"
import {
  GithubIcon,
  GmailIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/icons"
import { navigateTo } from "@/App"

export function Summary() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.toLowerCase().startsWith("en") ? "en" : "es"
  const education = t("summary.education", { returnObjects: true }) as string[]

  const goHome = (path = "/") => {
    navigateTo(path)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="summary-page">
      <article className="summary-sheet">
        <div className="summary-top">
          <a
            href="/"
            className="summary-back"
            onClick={(event) => {
              event.preventDefault()
              goHome("/")
            }}
          >
            <ArrowLeft className="size-4" aria-hidden />
            {t("summary.back")}
          </a>
          <a
            href="/privacidad"
            className="summary-back"
            onClick={(event) => {
              event.preventDefault()
              goHome("/privacidad")
            }}
          >
            {t("summary.privacy")}
          </a>
        </div>

        <p className="eyebrow">{t("summary.eyebrow")}</p>
        <h1>{t("summary.title")}</h1>
        <p className="summary-role">{t("summary.role")}</p>

        <section className="summary-section">
          <h2>{t("summary.profileTitle")}</h2>
          <p>{t("summary.profile")}</p>
        </section>

        <section className="summary-section">
          <h2>{t("summary.experienceTitle")}</h2>
          <p>
            <strong>
              {t("summary.experienceCompany")} ·{" "}
              {t("summary.experiencePeriod")}
            </strong>
          </p>
          <p>{t("summary.experienceText")}</p>
        </section>

        <section className="summary-section">
          <h2>{t("summary.projectsTitle")}</h2>
          <ul>
            {CASE_PROJECTS.map((project) => (
              <li key={project.id}>
                <strong>{project.name}</strong> — {project.summary[lang]}{" "}
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {new URL(link.href).hostname.replace(/^www\./, "")}
                  </a>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section className="summary-section">
          <h2>{t("summary.stackTitle")}</h2>
          <p>{t("summary.stack")}</p>
        </section>

        <section className="summary-section">
          <h2>{t("summary.educationTitle")}</h2>
          <ul>
            {education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="summary-section">
          <h2>{t("summary.contactTitle")}</h2>
          <div className="summary-contact">
            <a
              href={waLink(t("case.contact.waMessage"))}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="size-4" aria-hidden />
              {t("summary.whatsapp")}
            </a>
            <a href={`mailto:${SITE.email}`}>
              <GmailIcon className="size-4" aria-hidden />
              {t("summary.email")}
            </a>
            <a href={CASE_CV} download="David_Agudelo_Valencia_CV.pdf">
              <Download className="size-4" aria-hidden />
              {t("summary.cv")}
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon className="size-4" aria-hidden />
              {t("summary.linkedin")}
            </a>
            <a href={SITE.github} target="_blank" rel="noreferrer">
              <GithubIcon className="size-4" aria-hidden />
              {t("summary.github")}
            </a>
          </div>
        </section>

        <p className="summary-meta">
          {SITE.email} · +57 305 258 0913 · Medellín, Colombia
        </p>
      </article>
    </div>
  )
}
