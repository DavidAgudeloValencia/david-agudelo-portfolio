import { useTranslation } from "react-i18next"
import { ExternalLink } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { PROJECTS } from "@/data/content"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

export function Projects() {
  const { t, i18n } = useTranslation()
  const en = i18n.language.toLowerCase().startsWith("en")

  return (
    <section
      id="proyectos"
      className="scroll-mt-14 border-t border-ash-border/50 bg-obsidian px-5 py-24 sm:py-[108px]"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="eyebrow text-fog-blue">{t("projects.label")}</p>
          <h2 className="display mt-6 text-bone-white">
            {t("projects.title")}
          </h2>
          <p className="lead mt-6 max-w-[540px] text-left text-bone-white/75">
            {t("projects.subtitle")}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.name} delay={i * 60}>
              <article
                className={cn(
                  "group flex h-full flex-col overflow-hidden border bg-obsidian transition-colors duration-300 hover:border-bone-white/45",
                  project.highlight
                    ? "border-bone-white/35"
                    : "border-ash-border",
                )}
              >
                {/* Captura del proyecto */}
                {project.image && (
                  <div className="overflow-hidden border-b border-ash-border bg-pure-black">
                    <img
                      src={`${import.meta.env.BASE_URL}gallery/${project.image}`}
                      alt={project.name}
                      loading="lazy"
                      className="aspect-video w-full object-cover opacity-90 transition-all duration-500 ease-[cubic-bezier(0.52,0.01,0,1)] group-hover:scale-[1.02] group-hover:opacity-100"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.04em] text-fog-blue">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 text-[22px] leading-tight font-normal tracking-[-0.01em] text-bone-white">
                        {project.name}
                      </h3>
                    </div>
                    {project.highlight && (
                      <span className="shrink-0 rounded-full border border-bone-white/30 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.04em] text-bone-white uppercase">
                        {en ? "Featured" : "Destacado"}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-bone-white/75">
                    {en
                      ? (project.descriptionEn ?? project.description)
                      : project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-ash-border px-2.5 py-0.5 font-mono text-[11px] text-fog-blue"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-6 border-t border-ash-border/70 pt-4">
                    {project.private ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.02em] text-bone-white uppercase no-underline transition-colors duration-300 hover:text-fog-blue"
                      >
                        <ExternalLink className="size-3.5" />
                        {t("projects.viewProject")}
                      </a>
                    ) : (
                      <>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.02em] text-bone-white uppercase no-underline transition-colors duration-300 hover:text-fog-blue"
                        >
                          <GithubIcon className="size-3.5" />
                          {t("projects.viewCode")}
                        </a>
                        {project.homepage && (
                          <a
                            href={project.homepage}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.02em] text-bone-white uppercase no-underline transition-colors duration-300 hover:text-fog-blue"
                          >
                            <ExternalLink className="size-3.5" />
                            {t("projects.visit")}
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
