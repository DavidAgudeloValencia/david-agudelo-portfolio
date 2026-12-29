import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { GithubIcon, LinkedInIcon } from "@/components/icons"
import { SITE, waLink } from "@/data/content"
import { Reveal } from "@/components/Reveal"
import { ChatMockup } from "@/components/desktop/ChatMockup"

export function Contact() {
  const { t } = useTranslation()

  return (
    <section
      id="contacto"
      className="scroll-mt-14 bg-graphite-veil px-5 py-24 sm:py-[108px]"
    >
      <Reveal>
        <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <p className="eyebrow text-fog-blue">{t("contact.label")}</p>
            <h2 className="display mt-6 text-bone-white">
              {t("contact.title")}
            </h2>
            <p className="lead mx-auto mt-8 max-w-[460px] text-center text-bone-white/85 lg:mx-0 lg:text-left">
              {t("contact.subtitle")}
            </p>
            <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row lg:justify-start">
              <Button
                size="lg"
                onClick={() =>
                  window.open(waLink(t("wa.contact")), "_blank")
                }
              >
                {t("contact.cta")}
              </Button>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="ghost-link inline-flex items-center gap-2"
              >
                <LinkedInIcon className="size-3.5" />
                {t("contact.linkedin")}
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className="ghost-link inline-flex items-center gap-2"
              >
                <GithubIcon className="size-3.5" />
                {t("contact.github")}
              </a>
            </div>
            <p className="mt-12 text-[15px] leading-[1.2] text-fog-blue">
              {t("contact.small")}
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <ChatMockup size="lg" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
