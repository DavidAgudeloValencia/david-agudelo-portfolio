import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Prism } from "@/components/Prism"
import { navigateTo } from "@/App"
import { Reveal } from "@/components/Reveal"

export function Hero() {
  const { t } = useTranslation()
  const stats = t("hero.stats", { returnObjects: true }) as {
    value: string
    label: string
  }[]
  const tech = t("hero.tech", {
    returnObjects: true,
  }) as string[]

  return (
    <section
      id="inicio"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-obsidian px-5 pt-24 pb-12"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Prism className="opacity-70" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <p className="eyebrow">{t("hero.label")}</p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="display-xl mt-6 text-bone-white">
            {t("hero.title")}
            <span className="block">{t("hero.subtitle")}</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="lead mx-auto mt-8 max-w-[540px] text-center text-bone-white/85">
            {t("hero.subtitleLabel")}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Button
              size="lg"
              onClick={() => navigateTo("/portafolio")}
            >
              {t("hero.ctaPrimary")}
            </Button>
            <a href="#proyectos" className="ghost-link">
              {t("hero.ctaSecondary")}
            </a>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-ash-border/80 pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-mono text-2xl font-normal tracking-tight text-bone-white">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono text-[11px] tracking-[0.04em] text-fog-blue uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={450}>
          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-ash-border/80 bg-obsidian/60 px-3 py-1 font-mono text-[12px] text-fog-blue transition-colors duration-300 hover:border-bone-white/40 hover:text-bone-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}