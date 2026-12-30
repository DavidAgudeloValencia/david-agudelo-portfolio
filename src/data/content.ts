export const SITE = {
  name: "David Agudelo",
  fullName: "David Agudelo Valencia",
  role: "Full Stack Developer",
  headline: "PHP (Laravel) & JavaScript (React)",
  city: "Medellín, Colombia",
  whatsapp: "573052580913",
  email: "david.agudelo.valencia@gmail.com",
  github: "https://github.com/DavidAgudeloValencia",
  linkedin: "https://www.linkedin.com/in/david-agudelo-valencia",
  spotifyPlaylist: "47F8GYRkS01waEogPB0ehq",
  domain: "davidagudelo.com",
}

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`

export type Project = {
  name: string
  description: string
  descriptionEn?: string
  tech: string[]
  url: string
  homepage?: string
  image?: string
  highlight?: boolean
  /** Repositorio privado: se enlaza solo "Ver proyecto" (url = sitio en vivo). */
  private?: boolean
}

export const PROJECTS: Project[] = [
  {
    name: "Multi-Tenancy Bot",
    description:
      "Plataforma de agentes conversacionales en WhatsApp con arquitectura multi-tenant: un solo despliegue atiende a muchos agentes, cada uno con su número, su base de conocimiento RAG en PDF y su asesor humano. Respuestas con fuentes trazables y cero alucinaciones. 100% en la nube (Python + Cloudflare).",
    descriptionEn:
      "Multi-tenant WhatsApp conversational agent platform: one deployment serves many agents, each with its own number, PDF knowledge base (RAG) and human advisor. Traceable sources and zero hallucinations. 100% cloud (Python + Cloudflare).",
    tech: ["Python", "WhatsApp API", "RAG", "Cloudflare"],
    url: "https://github.com/DavidAgudeloValencia/Multi-Tenancy-Bot",
    image: "multi-tenancy-bot-github.png",
    highlight: true,
  },
  {
    name: "bot_learning",
    description:
      "Bot de Telegram serverless para estudiar: captura fotos de apuntes, los transcribe con IA (Gemini), los organiza por materias, genera resúmenes, quizzes interactivos y repaso espaciado, y exporta cuadernos completos a PDF. Guarda todo en Supabase.",
    descriptionEn:
      "Serverless Telegram study bot: snap photos of notes, transcribe them with AI (Gemini), organize by subject, generate summaries, interactive quizzes and spaced repetition, and export full notebooks to PDF. Stores everything in Supabase.",
    tech: ["Python", "Telegram", "Gemini", "Supabase"],
    url: "https://github.com/DavidAgudeloValencia/bot_learning",
    image: "bot-learning-github.png",
  },
  {
    name: "ByExlot",
    description:
      "E-commerce de vinos de autor con identidad mística: catálogo con filtros, ediciones limitadas y compra en línea. Repositorio privado; el proyecto se puede ver en vivo en byexlot.com.",
    descriptionEn:
      "Boutique wine e-commerce with a mystical identity: filterable catalog, limited editions and online checkout. Private repository; the project is live at byexlot.com.",
    tech: ["E-commerce", "Web", "UI/UX"],
    url: "https://byexlot.com",
    image: "byexlot.com.png",
    private: true,
  },
  {
    name: "SystemForms",
    description:
      "Plataforma de encuestas anónimas tipo Google Forms: 7 tipos de pregunta, anti-bot sin terceros, aislamiento por usuario, exportación CSV segura y borrado automático tras 7 días de gracia. Laravel 11, Inertia, Vue 3 y PostgreSQL serverless en Laravel Cloud.",
    descriptionEn:
      "Anonymous Google Forms-style survey platform: 7 question types, in-house anti-bot, per-user isolation, safe CSV export and automatic deletion after a 7-day grace period. Laravel 11, Inertia, Vue 3 and serverless PostgreSQL on Laravel Cloud.",
    tech: ["Laravel 11", "Vue 3", "PostgreSQL"],
    url: "https://github.com/DavidAgudeloValencia/system",
    homepage: "https://systemforms.online",
    image: "systemforms.online.png",
  },
]

export type ServiceI18n = {
  title: string
  description: string
  tag: string
}

export type ProcessStepI18n = {
  step: string
  title: string
  description: string
}

export type PlanI18n = {
  name: string
  amount: string
  note: string
  featured?: boolean
  features: string[]
  ctaLabel: string
  ctaMessage: string
}

export type StatI18n = { value: string; label: string }
