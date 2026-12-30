# david-agudelo-portfolio — Sitio de David Agudelo

[![CI](https://github.com/DavidAgudeloValencia/david-agudelo-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/DavidAgudeloValencia/david-agudelo-portfolio/actions/workflows/ci.yml)

Portafolio personal de David Agudelo (`davidagudelo.com`). La portada es un
**tablero de investigación** ("El caso David Agudelo") que recorre perfil,
experiencia, proyectos y contacto siguiendo un hilo rojo. Incluye:

- `/` — tablero de investigación (ES/EN).
- `/resumen` — resumen plano en 30 segundos (también sirve de respaldo sin animaciones).
- `/portafolio` — escritorio interactivo estilo Windows, cargado en diferido.
- `/privacidad` — política de privacidad.

Stack: **React + TypeScript + Vite + Tailwind CSS v4**, GSAP + ScrollTrigger +
DrawSVG para el hilo, i18next para ES/EN y lucide-react para iconos.

## Requisitos

- Node.js 22+ (Vite 8) y npm.

## Desarrollo local

```bash
npm install
npm run dev        # servidor local (Vite)
npm run build      # build de producción → dist/ (incluye typecheck)
npm run lint       # revisión de código (oxlint)
npm run textures   # regenera las texturas de public/textures/ (requiere sharp)
npm run catbg      # genera el fondo animado del escritorio (cat_bg/ → public/cat_bg/)
npm run preview    # probar el build localmente
```

## Notas del repositorio

- **`cat_bg/` no se sube** (26 PNG fuente, ~53 MB, solo locales). El webp
  compilado vive en `public/cat_bg/`; para regenerarlo, ten los frames en
  `cat_bg/` y ejecuta `npm run catbg`.
- El CV actualizado se publica en `public/cv/David_Agudelo_Valencia_CV.pdf`.
- Las fuentes autoalojadas viven en `public/fonts/` y las texturas en
  `public/textures/`; las capturas de proyectos en `public/gallery/`.
- **CI**: en cada PR y push a `main`/`develop` corre `npm run lint` + `npm run build`
  (`.github/workflows/ci.yml`).

## Deploy (Cloudflare Pages)

1. Crea cuenta en [dash.cloudflare.com](https://dash.cloudflare.com) y en **Workers & Pages → Create → Pages → Connect to Git**.
2. Conecta el repo `david-agudelo-portfolio` y configura:
   - Preset: **React (Vite)** — Build command: `npm run build`
   - Build output directory: `dist`
   - Deja el campo *Install command* vacío (Cloudflare instala las dependencias automáticamente con `npm install`).
   - Node.js: el archivo `.node-version` del repo fija la versión `22` (Cloudflare lo respeta; también puedes poner la variable de entorno `NODE_VERSION=22` en **Settings → Environment variables**).
3. Al primer push a `main` se publica automáticamente en `https://<proyecto>.pages.dev`.
4. En **Custom domains**, agrega `davidagudelo.com` (y `www`) y apunta el DNS en tu registrador a Cloudflare (o usa el DNS de Cloudflare).
5. Los headers de seguridad y caché están en `public/_headers`.

### Re-desplegar / deploy manual

- **Automático**: cada push a `main` dispara un build nuevo (el CI de GitHub corre lint + build aparte).
- **Dashboard**: proyecto → **Deployments** → *Retry deployment* sobre cualquier deploy anterior, o **Create deployment** seleccionando la rama.
- **CLI** (si tienes `wrangler`): `npx wrangler pages deploy dist --project-name=<proyecto>`.

### SEO (dominio real)

El sitio usa `davidagudelo.com` en canonical, Open Graph, Twitter, JSON-LD
(`Person`), `robots.txt` y `sitemap.xml`. Después del deploy, verifica en
[Search Console](https://search.google.com/search-console) la propiedad y
envía el sitemap.

## Personalizar

| Qué | Dónde |
|---|---|
| Número de WhatsApp | `src/data/content.ts` → `SITE.whatsapp` (`573052580913` / `+57 305 258 0913`) |
| URL de LinkedIn / GitHub / email | `src/data/content.ts` → `SITE` |
| Textos del tablero (ES y EN) | `src/i18n/locales/es.json` y `en.json` → `case.*` y `summary.*` |
| Escenas, fichas y contacto del tablero | `src/components/board/` (`Board.tsx`, `Scenes.tsx`, `EvidenceScene.tsx`, `EvidenceDialog.tsx`, `BotDemo.tsx`, `Summary.tsx`) |
| Datos de proyectos (problema, decisión, enlaces) | `src/data/case.ts` y `src/data/content.ts` |
| Hilo rojo | `src/components/board/Thread.tsx` (recorrido y sincronización con scroll) |
| Foto del hero | `public/foto-perfil.jpg` |
| CV descargable | `public/cv/David_Agudelo_Valencia_CV.pdf` |
| Textos de la UI del escritorio | `src/i18n/locales/es.json` y `en.json` → `desktop.*` |
| Galería del escritorio | `public/gallery/` + `src/data/gallery.ts` |
| Fondo animado del escritorio | `cat_bg/` + `npm run catbg` → `public/cat_bg/cat_bg.webp` / `cat_static.webp` |
| Contenido del Finder | `es.json` / `en.json` → `desktop.finder.folders` |
| Paleta y tipografía del tablero | `src/styles/board.css` (tokens bajo `.board`, `.summary-page` y `.dialog-panel`) |

## Notas técnicas

- **Sistema visual del tablero**: `DESIGN.md` ("El caso David Agudelo").
  Tokens propios (`--wall`, `--kraft`, `--paper`, `--ink`, `--thread`,
  `--note`, `--blue`) con alcance en el tablero, el resumen y el diálogo; no
  reemplazan los tokens globales que usa el escritorio.
- **Hilo rojo**: SVG generado a partir de las chinches (`[data-pin]`); GSAP
  DrawSVG dibuja el tramo correspondiente a la línea de lectura (60 % del
  alto de la ventana) y se recalcula con `ResizeObserver`. Respeta
  `prefers-reduced-motion` (se muestra completo).
- **Interacciones**: las fichas y notas se pueden arrastrar con ratón y
  sueltan con inercia; los expedientes abren un panel con foco atrapado, Esc
  para cerrar y retorno de foco; SystemForms incluye demos locales de
  anti-bot y del flujo del bot (sin envíos reales).
- **Escritorio**: `src/components/desktop/` + `DESIGN_DESKTOP.md`. Se mantiene
  accesible en `/portafolio` mediante el enlace "Versión escritorio" del
  cierre; fondo animado, ventanas, taskbar, widgets y galería.
- **Internacionalización**: `i18next` + `react-i18next`; el cambio ES/EN está
  en la navegación y se persiste en `localStorage["vitrina-lang"]`.
- **Fuentes**: Archivo variable, Courier Prime y Caveat en `public/fonts/`;
  Anton, Inter y JetBrains Mono siguen disponibles para el escritorio y
  `/privacidad`.
- **SEO**: meta tags, Open Graph/Twitter con `public/og.png`, JSON-LD `Person`,
  favicon SVG, `robots.txt` y `sitemap.xml`.

## Verificación rápida

`npm run dev` y abre `http://localhost:5173`. Debe verse el tablero con la
navegación por pestañas, el hero con foto y fichas, el hilo rojo avanzando
con el scroll, las escenas 01–07, el cierre con el enlace al escritorio y,
en móvil, la barra inferior de cuatro pestañas. Prueba `/resumen`,
`/portafolio`, `/privacidad`, el cambio ES/EN y la apertura/cierre de
expedientes.
