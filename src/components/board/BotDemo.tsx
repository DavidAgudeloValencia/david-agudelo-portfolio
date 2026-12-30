import { useRef } from "react"
import { useTranslation } from "react-i18next"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowRight, CheckCircle2, MessageCircle, Route, ShieldCheck } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function BotDemo() {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  const steps = t("case.evidence.botDemo.steps", {
    returnObjects: true,
  }) as string[]
  const agents = t("case.evidence.botDemo.agents", {
    returnObjects: true,
  }) as { name: string; doc: string }[]

  useGSAP(
    () => {
      const section = sectionRef.current
      const pin = pinRef.current
      if (!section || !pin) return
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(pin)
        const tl = gsap.timeline({ paused: true })
        tlRef.current = tl

        gsap.set(q(".bot-msg"), { opacity: 0, y: 14 })
        gsap.set([q(".bot-node--2"), q(".bot-node--3"), q(".bot-agent")], {
          opacity: 0,
          y: 12,
        })
        gsap.set([q(".bot-arrow--1"), q(".bot-arrow--2"), q(".bot-reply")], {
          opacity: 0,
        })

        tl.to(q(".bot-msg"), {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
        })
          .to(q(".bot-arrow--1"), { opacity: 1, duration: 0.25 }, "-=0.1")
          .to(q(".bot-node--2"), {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.inOut",
          }, "-=0.1")
          .to(q(".bot-arrow--2"), { opacity: 1, duration: 0.25 }, "-=0.1")
          .to(q(".bot-node--3"), {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.inOut",
          }, "-=0.1")
          .to(q(".bot-agent"), {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.12,
          }, "-=0.1")
          .to(q(".bot-reply"), {
            opacity: 1,
            duration: 0.35,
            stagger: 0.1,
          }, "-=0.25")

        const playOnEnter = ScrollTrigger.create({
          trigger: section,
          start: "top 68%",
          once: true,
          onEnter: () => tl.play(0),
        })

        const refreshThread = () => {
          requestAnimationFrame(() => {
            ScrollTrigger.refresh()
            window.dispatchEvent(new Event("da:rethread"))
          })
        }

        return () => {
          playOnEnter.kill()
          tl.kill()
          tlRef.current = null
          refreshThread()
        }
      })

      // Solo A07 se fija, y solo en escritorio con altura suficiente.
      mm.add(
        "(min-width: 1024px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)",
        () => {
          const pinTrigger = ScrollTrigger.create({
            trigger: section,
            start: "top top+=96",
            end: "+=360",
            pin,
            pinSpacing: true,
            anticipatePin: 1,
            onEnter: () => tlRef.current?.restart(),
            onEnterBack: () => tlRef.current?.restart(),
          })
          requestAnimationFrame(() => {
            ScrollTrigger.refresh()
            window.dispatchEvent(new Event("da:rethread"))
          })
          return () => {
            pinTrigger.kill()
            requestAnimationFrame(() => {
              ScrollTrigger.refresh()
              window.dispatchEvent(new Event("da:rethread"))
            })
          }
        },
      )

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  return (
    <div className="botdemo" ref={sectionRef}>
      <div className="botdemo-inner kraft" ref={pinRef}>
        <div className="botdemo-head">
          <div>
            <p className="botdemo-label">
              {t("case.evidence.botDemo.label")}
            </p>
            <h3 className="botdemo-title">
              {t("case.evidence.botDemo.title")}
            </h3>
          </div>
          <span className="sello">{t("case.meta.simulation")}</span>
        </div>
        <p className="botdemo-caption">
          {t("case.evidence.botDemo.caption")}
        </p>

        <div className="botdemo-stage paper">
          <span className="pin" data-pin aria-hidden />
          <div className="bot-flow">
            <div className="bot-node bot-msg">
              <strong>
                <MessageCircle className="size-4" aria-hidden />
                {steps[0]}
              </strong>
              <span className="bot-bubble">
                “{t("case.evidence.botDemo.message")}”
              </span>
            </div>
            <span className="bot-arrow bot-arrow--1" aria-hidden>
              <ArrowRight className="size-5" />
            </span>
            <div className="bot-node bot-node--2">
              <strong>
                <ShieldCheck className="size-4 bot-node-check" aria-hidden />
                {steps[1]}
              </strong>
            </div>
            <span className="bot-arrow bot-arrow--2" aria-hidden>
              <ArrowRight className="size-5" />
            </span>
            <div className="bot-node bot-node--3">
              <strong>
                <Route className="size-4 bot-node-check" aria-hidden />
                {steps[2]}
              </strong>
            </div>
          </div>

          <div className="bot-agents">
            {agents.map((agent) => (
              <div className="bot-agent" key={agent.name}>
                <span className="bot-agent-name">{agent.name}</span>
                <span className="bot-agent-doc">{agent.doc}</span>
                <span className="bot-reply">
                  <CheckCircle2 className="size-4" aria-hidden />
                  {t("case.evidence.botDemo.reply")}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="botdemo-foot">
          <p className="botdemo-sim">
            {t("case.evidence.botDemo.simulation")}
          </p>
          <button
            type="button"
            className="btn btn-thread btn-small bot-replay"
            onClick={() => tlRef.current?.restart()}
          >
            {t("case.evidence.botDemo.replay")}
          </button>
        </div>
      </div>
    </div>
  )
}
