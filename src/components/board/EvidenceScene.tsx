import { useState, type MouseEvent } from "react"
import { useTranslation } from "react-i18next"
import { ArrowUpRight } from "lucide-react"
import { BotDemo } from "@/components/board/BotDemo"
import { EvidenceDialog } from "@/components/board/EvidenceDialog"
import { CASE_PROJECTS, type CaseProject } from "@/data/case"

export function EvidenceScene() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.toLowerCase().startsWith("en") ? "en" : "es"
  const [open, setOpen] = useState<{
    project: CaseProject
    rect: DOMRect | null
  } | null>(null)

  const handleOpen = (
    event: MouseEvent<HTMLButtonElement>,
    project: CaseProject,
  ) => {
    setOpen({ project, rect: event.currentTarget.getBoundingClientRect() })
  }

  return (
    <section id="pruebas" className="scene" aria-labelledby="evidence-title">
      <div className="wrap">
        <div className="scene-head">
          <p className="eyebrow">{t("case.evidence.eyebrow")}</p>
          <h2 id="evidence-title" className="scene-title">
            {t("case.evidence.title")}
          </h2>
          <p className="scene-intro">{t("case.evidence.intro")}</p>
        </div>

        <BotDemo />

        <div className="case-grid">
          {CASE_PROJECTS.map((project) => {
            const stampLabel =
              project.stamp === "live"
                ? t("case.evidence.stampLive")
                : t("case.evidence.stampOpen")
            return (
              <button
                key={project.id}
                type="button"
                className="case-card"
                aria-label={t("case.evidence.openAria", { name: project.name })}
                onClick={(event) => handleOpen(event, project)}
              >
                <span className="case-card-tab">
                  {t("case.evidence.fileTab", { index: project.index })}
                </span>
                <span className="case-card-inner">
                  <span className="pin" data-pin aria-hidden />
                  <span className="case-card-top">
                    <span>
                      <span className="case-index">{project.index}</span>
                      <span className="case-name">{project.name}</span>
                    </span>
                    <span className="sello">{stampLabel}</span>
                  </span>
                  {project.image && (
                    <span className="case-shot">
                      <img
                        src={`${import.meta.env.BASE_URL}gallery/${project.image}`}
                        alt={`${project.name} — captura`}
                        loading="lazy"
                      />
                    </span>
                  )}
                  <span className="case-summary">
                    {project.summary[lang]}
                  </span>
                  <span className="case-chips">
                    {project.stack.slice(0, 4).map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </span>
                  <span className="case-open">
                    {t("case.evidence.openCase")}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {open && (
        <EvidenceDialog
          project={open.project}
          originRect={open.rect}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}
