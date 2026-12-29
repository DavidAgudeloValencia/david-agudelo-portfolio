import { useTranslation } from "react-i18next"
import { Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/Reveal"
import { navigateTo } from "@/App"
import { SITE } from "@/data/content"

export function About() {
  const { t } = useTranslation()
  const highlights = t("about.highlights", { returnObjects: true }) as string[]

  return (
    <section
      id="sobre-mi"
      className="scroll-mt-14 border-t border-ash-border/50 bg-obsidian px-5 py-24 sm:py-[108px]"
    >
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-fog-blue">{t("about.label")}</p>
            <h2 className="display mt-6 text-bone-white">
              {t("about.title")}
            </h2>
            <p className="mt-4 font-mono text-[12px] tracking-[0.04em] text-fog-blue uppercase">
              {t("about.caption")}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:flex-col lg:items-start">
              <Button size="lg" onClick={() => navigateTo("/portafolio")}>
                <Monitor className="size-4" />
                {t("desktop.openCta")}
              </Button>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="ghost-link inline-flex items-center gap-2"
              >
                {t("about.ctaLInkedIn")}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={100}>
            <p className="lead text-left leading-relaxed text-bone-white/90">
              {t("about.p1")}
            </p>
          </Reveal>

          <Reveal delay={150}>
            <p className="lead mt-6 text-left leading-relaxed text-bone-white/80">
              {t("about.p2")}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-10 divide-y divide-ash-border/60 border-t border-b border-ash-border/60">
              {highlights.map((highlight, idx) => (
                <li
                  key={highlight}
                  className="flex items-start gap-4 py-4 text-[15px] leading-snug text-bone-white/85"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-[12px] text-fog-blue">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
