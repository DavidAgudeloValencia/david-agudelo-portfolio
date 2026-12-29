import { useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Bot,
  BookOpenText,
  Wine,
  Users,
  FileCode2,
  ExternalLink,
  type LucideIcon,
} from "lucide-react"
import { Window } from "@/components/desktop/Window"
import { GithubIcon } from "@/components/icons"
import { PROJECTS } from "@/data/content"
import { cn } from "@/lib/utils"

const ICONS: Record<string, LucideIcon> = {
  "Multi-Tenancy Bot": Bot,
  bot_learning: BookOpenText,
  ByExlot: Wine,
  System: Users,
}

export function ProjectsWindow({
  onClose,
  onMinimize,
  onFocus,
  zIndex,
  minimized,
  active,
}: {
  onClose: () => void
  onMinimize?: () => void
  onFocus?: () => void
  zIndex?: number
  minimized?: boolean
  active?: boolean
}) {
  const { t, i18n } = useTranslation()
  const en = i18n.language.toLowerCase().startsWith("en")
  const [selected, setSelected] = useState(0)
  const project = PROJECTS[selected]
  const Icon = ICONS[project.name] ?? FileCode2

  return (
    <Window
      title={t("desktop.windows.projectsTitle")}
      onClose={onClose}
      onMinimize={onMinimize}
      onFocus={onFocus}
      zIndex={zIndex}
      minimized={minimized}
      active={active}
      className="h-[min(560px,78vh)] w-[min(740px,95vw)]"
    >
      <div className="flex h-full flex-col sm:flex-row">
        <aside className="w-full shrink-0 gap-1 overflow-x-auto border-b border-black/10 bg-white/70 p-1.5 sm:flex sm:w-44 sm:flex-col sm:overflow-x-visible sm:border-r sm:border-b-0 sm:p-2 [scrollbar-width:none]">
          {PROJECTS.map((p, idx) => {
            const isActive = idx === selected
            const ItemIcon = ICONS[p.name] ?? FileCode2
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => setSelected(idx)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors duration-200 sm:w-full sm:gap-2 sm:text-[13px]",
                  isActive
                    ? "bg-[#0b5ed7] text-white shadow-xs"
                    : "text-[#1f2937] hover:bg-black/5",
                )}
              >
                <ItemIcon
                  className={cn(
                    "size-3.5 shrink-0 sm:size-4",
                    isActive ? "text-white" : "text-[#0b5ed7]",
                  )}
                />
                <span className="truncate">{p.name}</span>
              </button>
            )
          })}
        </aside>

        <section className="min-w-0 flex-1 overflow-y-auto bg-[#f4f6f9] p-3 sm:p-4">
          <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-black/10 pb-2">
            <h3 className="flex min-w-0 items-center gap-1.5 text-[13px] font-semibold text-[#1f2937]">
              <Icon className="size-4 shrink-0 text-[#0b5ed7]" />
              <span className="truncate">{project.name}</span>
            </h3>
            <span className="shrink-0 text-[11px] text-[#6b7280]">
              {PROJECTS.length} {t("desktop.finder.filesLabel")}
            </span>
          </div>

          <article className="overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
            {project.image && (
              <div className="aspect-video w-full overflow-hidden border-b border-black/10 bg-black/5">
                <img
                  src={`${import.meta.env.BASE_URL}gallery/${project.image}`}
                  alt={project.name}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
            )}

            <div className="p-3.5 sm:p-4">
              <p className="text-[12.5px] leading-relaxed text-[#374151]">
                {en
                  ? (project.descriptionEn ?? project.description)
                  : project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-black/10 bg-[#f4f6f9] px-1.5 py-0.5 font-mono text-[10.5px] text-[#1f2937]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-black/10 pt-3 text-[12px] font-medium">
                {project.private ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0b5ed7] hover:underline"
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
                      className="inline-flex items-center gap-1.5 text-[#0b5ed7] hover:underline"
                    >
                      <GithubIcon className="size-4" />
                      {t("projects.viewCode")}
                    </a>
                    {project.homepage && (
                      <a
                        href={project.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#0b5ed7] hover:underline"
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
        </section>
      </div>
    </Window>
  )
}
