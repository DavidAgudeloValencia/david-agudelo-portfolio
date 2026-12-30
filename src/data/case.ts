export type Bi = { es: string; en: string }

export type CaseLink = {
  href: string
  kind: "code" | "visit"
  label?: string
}

export type CaseProject = {
  id: string
  index: string
  name: string
  /** Una línea para la ficha y el resumen. */
  summary: Bi
  problem: Bi
  built: Bi
  decision?: Bi
  stack: string[]
  image?: string
  stamp: "openSource" | "live"
  links: CaseLink[]
  demo?: "bot" | "antibot"
}

export const CASE_CV = "/cv/David_Agudelo_Valencia_CV.pdf"

export const CASE_PHONE_DISPLAY = "+57 305 258 0913"

export const CASE_PROJECTS: CaseProject[] = [
  {
    id: "multi-tenancy-bot",
    index: "001",
    name: "Multi-Tenancy Bot",
    summary: {
      es: "Agentes de WhatsApp aislados por cliente, con RAG en PDF, FastAPI, ChromaDB, Redis y firma HMAC.",
      en: "WhatsApp agents isolated per client, with PDF RAG, FastAPI, ChromaDB, Redis and HMAC signatures.",
    },
    problem: {
      es: "Atender a varios asesores con un solo bot de WhatsApp sin mezclar números, bases de conocimiento ni conversaciones.",
      en: "Serving several advisors from one WhatsApp bot without mixing numbers, knowledge bases or conversations.",
    },
    built: {
      es: "Una plataforma multi-tenant: un solo despliegue con un webhook que enruta cada mensaje por phone_number_id a un agente aislado, con su base de conocimiento RAG en PDF y su asesor humano.",
      en: "A multi-tenant platform: one deployment whose webhook routes every message by phone_number_id to an isolated agent, each with its own PDF RAG knowledge base and a human advisor.",
    },
    decision: {
      es: "Cada tenant tiene su colección vectorial en ChromaDB, sesiones Redis prefijadas y registro propio; el webhook valida la firma HMAC, la API de administración compara credenciales en tiempo constante y el RAG responde con fuentes trazables y respaldo cuando no hay información.",
      en: "Each tenant gets its own ChromaDB vector collection, prefixed Redis sessions and tenant record; the webhook validates the HMAC signature, the admin API compares credentials in constant time, and the RAG answers with traceable sources and a fallback when there is no information.",
    },
    stack: ["Python", "FastAPI", "ChromaDB", "Redis", "WhatsApp Cloud API", "HMAC"],
    image: "multi-tenancy-bot-github.png",
    stamp: "openSource",
    links: [
      {
        href: "https://github.com/DavidAgudeloValencia/Multi-Tenancy-Bot",
        kind: "code",
      },
    ],
    demo: "bot",
  },
  {
    id: "systemforms",
    index: "002",
    name: "SystemForms",
    summary: {
      es: "Encuestas anónimas con Laravel, Vue y PostgreSQL serverless; anti-bot propio, CSV seguro y borrado automático.",
      en: "Anonymous surveys with Laravel, Vue and serverless PostgreSQL; in-house anti-bot, safe CSV export and automatic deletion.",
    },
    problem: {
      es: "Crear y publicar encuestas para recolectar respuestas anónimas sin depender de formularios de terceros ni almacenar datos personales.",
      en: "Creating and publishing surveys to collect anonymous responses without relying on third-party forms or storing personal data.",
    },
    built: {
      es: "Plataforma de encuestas tipo Google Forms: 7 tipos de pregunta, enlaces públicos con token difícil de adivinar, resumen precalculado, respuestas paginadas, exportación CSV en streaming y borrado automático tras 7 días de gracia.",
      en: "A Google Forms-style survey platform: 7 question types, public links with hard-to-guess tokens, precomputed summaries, paginated responses, streaming CSV export and automatic deletion after a 7-day grace period.",
    },
    decision: {
      es: "Aislamiento por usuario con policies; anti-bot sin terceros (honeypot, tiempo mínimo firmado con Crypt y rate limiting por IP y token); hash HMAC para bloquear duplicados sin guardar datos personales; purga programada cada hora. En producción corre sobre PostgreSQL serverless en Laravel Cloud; SQLite con WAL queda para local y pruebas.",
      en: "Per-user isolation via policies; anti-bot without third parties (honeypot, minimum fill time signed with Crypt, IP/token rate limiting); HMAC hash to block duplicates without storing personal data; hourly scheduled purge. Production runs on serverless PostgreSQL in Laravel Cloud; SQLite with WAL stays for local development and tests.",
    },
    stack: ["Laravel 11", "Inertia", "Vue 3", "PostgreSQL", "Laravel Cloud", "Tailwind CSS"],
    image: "systemforms.online.png",
    stamp: "live",
    links: [
      { href: "https://github.com/DavidAgudeloValencia/system", kind: "code" },
      { href: "https://systemforms.online", kind: "visit" },
    ],
    demo: "antibot",
  },
  {
    id: "bot-learning",
    index: "003",
    name: "bot_learning",
    summary: {
      es: "Bot de Telegram que transcribe apuntes con Gemini, los ordena por materia y genera quizzes y repaso espaciado.",
      en: "Telegram bot that transcribes notes with Gemini, sorts them by subject and builds quizzes and spaced repetition.",
    },
    problem: {
      es: "Los apuntes de estudio estaban dispersos y el repaso de varias materias era manual.",
      en: "Study notes were scattered and reviewing several subjects was manual work.",
    },
    built: {
      es: "Bot de Telegram serverless: recibe fotos de apuntes, los transcribe con Gemini, los organiza por materias, genera resúmenes, quizzes y repaso espaciado, y exporta cuadernos completos a PDF. Guarda todo en Supabase.",
      en: "A serverless Telegram bot: takes photos of notes, transcribes them with Gemini, organizes them by subject, generates summaries, quizzes and spaced repetition, and exports full notebooks to PDF. Everything is stored in Supabase.",
    },
    decision: {
      es: "Se apoya en servicios gestionados (Telegram, Gemini y Supabase) para no mantener infraestructura; cada foto se convierte en apuntes estructurados y material de repaso.",
      en: "Built on managed services (Telegram, Gemini and Supabase) to avoid maintaining infrastructure; every photo becomes structured notes and review material.",
    },
    stack: ["Python", "Telegram", "Gemini", "Supabase"],
    image: "bot-learning-github.png",
    stamp: "openSource",
    links: [
      { href: "https://github.com/DavidAgudeloValencia/bot_learning", kind: "code" },
    ],
  },
  {
    id: "byexlot",
    index: "004",
    name: "ByExlot",
    summary: {
      es: "Comercio electrónico de vinos de autor: catálogo con filtros, ediciones limitadas y compra en línea.",
      en: "Boutique wine e-commerce: filterable catalog, limited editions and online checkout.",
    },
    problem: {
      es: "Vender vinos de autor en línea con una identidad propia y un catálogo filtrable.",
      en: "Selling boutique wines online with its own identity and a filterable catalog.",
    },
    built: {
      es: "Comercio electrónico de vinos de autor con identidad mística: catálogo con filtros, ediciones limitadas y compra en línea. Repositorio privado; el proyecto está en producción en byexlot.com.",
      en: "Boutique wine e-commerce with a mystical identity: filterable catalog, limited editions and online checkout. Private repository; the project is live at byexlot.com.",
    },
    stack: ["E-commerce", "Web", "UI/UX"],
    image: "byexlot.com.png",
    stamp: "live",
    links: [{ href: "https://byexlot.com", kind: "visit" }],
  },
]
