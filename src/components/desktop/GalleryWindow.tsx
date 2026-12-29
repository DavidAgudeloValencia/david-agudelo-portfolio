import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ExternalLink, Image as ImageIcon, ImageOff } from "lucide-react"
import { Window } from "@/components/desktop/Window"
import { cn } from "@/lib/utils"
import { GALLERY as GALLERY_DATA } from "@/data/gallery"

type GalleryItem = { src: string; url: string; domain: string }

const GALLERY: GalleryItem[] = GALLERY_DATA.map((item) => ({
  src: `${import.meta.env.BASE_URL}gallery/${item.image}`,
  url: item.url,
  domain: item.label,
}))

export function GalleryWindow({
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
  const [selectedIdx, setSelectedIdx] = useState(0)
  const item = GALLERY[Math.min(selectedIdx, GALLERY.length - 1)]

  return (
    <Window
      title={t("desktop.windows.galleryTitle")}
      onClose={onClose}
      onMinimize={onMinimize}
      onFocus={onFocus}
      zIndex={zIndex}
      minimized={minimized}
      active={active}
      className="h-[min(560px,78vh)] w-[min(740px,95vw)]"
    >
      {GALLERY.length === 0 || !item ? (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
          <ImageOff className="size-8 text-[#6b7280]" />
          <p className="text-[13px] text-[#6b7280]">
            {t("desktop.windows.galleryEmpty")}
          </p>
        </div>
      ) : (
        <div className="flex h-full flex-col sm:flex-row">
          <aside className="w-full shrink-0 gap-1 overflow-x-auto border-b border-black/10 bg-white/70 p-1.5 sm:flex sm:w-48 sm:flex-col sm:overflow-x-auto sm:border-r sm:border-b-0 sm:p-2 [scrollbar-width:thin]">
            {GALLERY.map((entry, idx) => {
              const isActive = idx === selectedIdx
              return (
                <button
                  key={`${entry.domain}-${idx}`}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors duration-200 sm:w-full sm:gap-2",
                    isActive
                      ? "bg-[#0b5ed7] text-white shadow-xs"
                      : "text-[#1f2937] hover:bg-black/5",
                  )}
                >
                  <ImageIcon
                    className={cn(
                      "size-3.5 shrink-0",
                      isActive ? "text-white" : "text-[#0b5ed7]",
                    )}
                  />
                  <span className="truncate">{entry.domain}</span>
                </button>
              )
            })}
          </aside>

          <div className="min-w-0 flex-1 overflow-y-auto bg-[#f4f6f9] p-3 sm:p-4">
            <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-black/10 pb-2">
              <h3 className="flex min-w-0 items-center gap-1.5 text-[13px] font-semibold text-[#1f2937]">
                <ImageIcon className="size-4 shrink-0 text-[#0b5ed7]" />
                <span className="truncate">{item.domain}</span>
              </h3>
              <span className="shrink-0 text-[11px] text-[#6b7280]">
                {selectedIdx + 1} / {GALLERY.length}
              </span>
            </div>

            <article className="overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
              <div className="aspect-video w-full overflow-hidden border-b border-black/10 bg-black/5">
                <img
                  src={item.src}
                  alt={item.domain}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-3.5 py-3">
                <span className="min-w-0 truncate font-mono text-[12px] font-semibold text-[#1f2937]">
                  {item.domain}
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-[#0b5ed7] hover:underline"
                >
                  <ExternalLink className="size-3.5" />
                  {t("projects.visit")}
                </a>
              </div>
            </article>
          </div>
        </div>
      )}
    </Window>
  )
}
