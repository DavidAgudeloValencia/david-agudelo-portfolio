import { useState } from "react"
import type { ComponentType } from "react"
import { useTranslation } from "react-i18next"
import {
  Folder,
  FolderOpen,
  FileText,
  Briefcase,
  GraduationCap,
  Code2,
  Mail,
  MapPin,
} from "lucide-react"
import { Window } from "@/components/desktop/Window"
import { cn } from "@/lib/utils"
import { GithubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons"
import type { FinderFolder } from "@/components/desktop/types"

type IconType = ComponentType<{ className?: string }>

const FOLDER_ICONS: Record<string, IconType> = {
  about: FileText,
  experience: Briefcase,
  education: GraduationCap,
  skills: Code2,
  contact: FileText,
}

function itemIcon(folderId: string, title: string): IconType {
  const lower = title.toLowerCase()
  if (lower.includes("whatsapp")) return WhatsAppIcon as IconType
  if (lower.includes("email")) return Mail
  if (lower.includes("linkedin")) return LinkedInIcon as IconType
  if (lower.includes("github")) return GithubIcon as IconType
  if (lower.includes("ubicaci") || lower.includes("location")) return MapPin
  return (FOLDER_ICONS[folderId] ?? FileText) as IconType
}

export function FinderWindow({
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
  const { t } = useTranslation()
  const folders = t("desktop.finder.folders", {
    returnObjects: true,
  }) as FinderFolder[]
  const [selectedId, setSelectedId] = useState(folders[0]?.id ?? "")
  const selected = folders.find((folder) => folder.id === selectedId)
  const HeaderIcon = (selected && FOLDER_ICONS[selected.id]) || FileText

  return (
    <Window
      title={t("desktop.finder.windowTitle")}
      onClose={onClose}
      onMinimize={onMinimize}
      onFocus={onFocus}
      zIndex={zIndex}
      minimized={minimized}
      active={active}
      className="h-[min(560px,78vh)] w-[min(740px,95vw)]"
    >
      <div className="flex h-full flex-col sm:flex-row">
        <aside className="w-full shrink-0 gap-1 overflow-x-auto border-b border-black/10 bg-white/70 p-1.5 sm:flex sm:w-40 sm:flex-col sm:overflow-x-visible sm:border-r sm:border-b-0 sm:p-2 [scrollbar-width:none]">
          {folders.map((folder) => {
            const isActive = folder.id === selectedId
            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => setSelectedId(folder.id)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors duration-200 sm:w-full sm:gap-2 sm:text-[13px]",
                  isActive
                    ? "bg-[#0b5ed7] text-white shadow-xs"
                    : "text-[#1f2937] hover:bg-black/5",
                )}
              >
                {isActive ? (
                  <FolderOpen className="size-3.5 shrink-0 sm:size-4" />
                ) : (
                  <Folder className="size-3.5 shrink-0 text-[#f59e0b] sm:size-4" />
                )}
                <span className="truncate">{folder.name}</span>
              </button>
            )
          })}
        </aside>

        <div className="min-w-0 flex-1 overflow-y-auto bg-[#f4f6f9] p-3 sm:p-4">
          {selected && selected.notes.length > 0 ? (
            <div>
              <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-black/10 pb-2">
                <h3 className="flex items-center gap-1.5 text-[13px] font-semibold text-[#1f2937]">
                  <HeaderIcon className="size-4 text-[#0b5ed7]" />
                  {selected.name}
                </h3>
                <span className="shrink-0 text-[11px] text-[#6b7280]">
                  {selected.notes.length} {t("desktop.finder.filesLabel")}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selected.notes.map((note) => {
                  const ItemIcon = itemIcon(selected.id, note.title)
                  return (
                    <article
                      key={note.title}
                      className="flex items-start gap-3 rounded-lg border border-black/10 bg-white p-3 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-shadow duration-200 hover:shadow-[0_4px_14px_rgba(0,0,0,0.12)]"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#eaf1fd] text-[#0b5ed7]">
                        <ItemIcon className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-mono text-[11.5px] leading-snug font-semibold break-words text-[#1f2937]">
                          {note.title}
                        </h4>
                        <p className="mt-1 text-[12px] leading-relaxed break-words text-[#4b5563]">
                          {note.body}
                        </p>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          ) : (
            <p className="p-4 text-[13px] text-[#6b7280]">
              {t("desktop.finder.emptyFolder")}
            </p>
          )}
        </div>
      </div>
    </Window>
  )
}
