# DESIGN.md: El caso David Agudelo

Guía visual, de contenido y de movimiento para davidagudelo.com. Reemplaza al `DESIGN.md` actual del repositorio, que es una referencia de estilo de otra marca (Vivid+Co).

---

## 1. Concepto

**Un tablero de investigación sobre David. El visitante sigue el hilo rojo y descubre, prueba por prueba, cómo trabaja.**

El hilo no es decoración. Representa lo que hace un backend developer: seguir el recorrido de una petición hasta encontrar qué pasa en cada paso.

### Principios

1. **Cada afirmación tiene una prueba.** Nada de "apasionado" o "proactivo". Cada ficha enlaza a un repositorio, una demo, una captura o una cifra real.
2. **Un solo protagonista: el hilo.** Es lo que la gente debe recordar. Lo demás (papel, chinches, sellos) acompaña sin competir.
3. **Primero se entiende, después impresiona.** En 5 segundos, sin scroll ni animación, se lee quién eres, qué haces y cómo contactarte.
4. **Investigador, no criminal.** Se usa "persona de interés", "evidencia" y "caso". Se evitan "fugitivo", "sospechoso" y "confidencial", porque un reclutador no debe asociarte con eso.

### Audiencia (supuesto de esta guía)

1. Principal: reclutadores y líderes técnicos.
2. Secundaria: clientes que necesitan software a la medida.

Si tu prioridad es vender servicios, cambian el hero y el cierre.

---

## 2. Lenguaje visual

### Color

La escena es una pared oscura iluminada por una sola lámpara, con un corcho y papeles encima.

| Token | Hex | Uso |
|---|---|---|
| `--wall` | `#1B1C1A` | Fondo de la página |
| `--kraft` | `#B28B62` | Carpetas y cartón |
| `--paper` | `#ECE7DA` | Fichas y expedientes. Superficie principal de lectura |
| `--ink` | `#181613` | Texto sobre papel, kraft y notas |
| `--thread` | `#C41E2E` | Hilo, chinches, sellos y botón principal |
| `--note` | `#EBCB58` | Notas adhesivas y resaltado |
| `--blue` | `#24427A` | Enlaces sobre papel y chinches secundarias |

Contraste verificado (WCAG):

| Combinación | Ratio | ¿Sirve para texto? |
|---|---|---|
| ink sobre paper | 14.6:1 | Sí |
| ink sobre note | 11.4:1 | Sí |
| ink sobre kraft | 5.8:1 | Sí |
| paper sobre wall | 13.9:1 | Sí |
| thread sobre paper | 4.8:1 | Sí |
| thread sobre wall | 2.9:1 | **No.** Solo para el hilo y objetos decorativos |
| thread sobre kraft | 1.9:1 | **Nunca** texto rojo sobre kraft |

### Tipografía

Todas son de Google Fonts, autoalojadas en `woff2` como las actuales.

| Fuente | Rol | Regla |
|---|---|---|
| **Archivo** (variable: ancho y peso) | Títulos (ancho 62 a 75, peso 800) y texto (ancho 100, peso 400) | La voz principal del sitio |
| **Courier Prime** | Informes mecanografiados dentro de expedientes | Párrafos cortos, máximo 60 caracteres por línea |
| **Caveat** | Anotaciones a mano del investigador | Máximo 8 palabras. Nunca información esencial |

Escala: 14, 16, 20, 25, 31, 49 y `clamp(56px, 11vw, 144px)` para el nombre. Texto de lectura mínimo de 16px con interlineado 1.55. Sin etiquetas en mayúsculas espaciadas.

### Materiales, luz y profundidad

- **Una sola fuente de luz**, arriba a la izquierda. Todas las sombras caen abajo a la derecha.
- Sombra de papel apoyado: `0 2px 3px rgb(0 0 0 / .35)`.
- Sombra de papel levantado (hover o arrastre): `0 18px 30px rgb(0 0 0 / .45)`.
- Rotación de fichas entre -3° y 3°. Los bloques de lectura, máximo 1°.
- Bordes rectos o rasgados. `border-radius` máximo 2px.
- Texturas (corcho, papel, ruido) como mosaicos WebP de menos de 60 KB cada una.
- Las capturas de proyectos se ven a color y nítidas. El envejecido va en el marco, no en la imagen.

### Componentes

| Componente | Descripción |
|---|---|
| **Foto instantánea** | Marco `paper` con borde inferior ancho y pie a mano. Para tu retrato y las capturas |
| **Ficha** | Tarjeta de papel con un solo dato y una chinche |
| **Expediente** | Carpeta `kraft` que se abre en un panel con el caso completo |
| **Nota adhesiva** | `note`, para aprendizajes y detalles personales |
| **Chinche** | Círculo de 14px con brillo y sombra. Es el punto de anclaje del hilo |
| **Hilo** | Trazo SVG de 2px en `thread` con sombra desplazada 3px |
| **Sello** | Texto en borde doble, rotado -8°. Solo para estados reales: "En producción", "Código abierto" |
| **Cinta** | Tira translúcida que sujeta fotos |
| **Botón principal** | Fondo `thread`, texto `paper`, área mínima de 44px |
| **Navegación** | Pestañas de carpeta fijas arriba. En móvil, barra inferior |

---

## 3. Estructura y contenido

El tablero es **un scroll vertical**, no un lienzo libre donde la gente se pierda.

```
Escritorio
┌──────────────────────────────────────────────────────┐
│ [Perfil] [Experiencia] [Pruebas] [Contacto]   ES|EN  │
│                                          💡          │
│  DAVID AGUDELO            ┌───────────┐              │
│  Desarrollador full       │   foto    │──● PHP       │
│  stack, backend primero   │  retrato  │──● Laravel   │
│  [Seguir el hilo]         └───────────┘──● Medellín  │
│  [Resumen en 30 segundos]       │                    │
└─────────────────────────────────┼────────────────────┘
                                  ▼ el hilo continúa

Móvil: el hilo baja por el margen izquierdo
┌──────────────┐
│ │ DAVID      │
│ │ AGUDELO    │
│ ●─[ foto ]   │
│ │ PHP ...    │
│ ●─[ botón ]  │
└──────────────┘
```

### Escena 0. Se abre el caso (hero)

- **Título:** David Agudelo
- **Subtítulo:** Desarrollador full stack con foco en backend. Construyo APIs y aplicaciones web con PHP y Laravel, y las conecto con Vue y React.
- **Botones:** "Seguir el hilo" y "Ver resumen en 30 segundos"
- **Fichas ancladas:** PHP y Laravel · Más de 5 años · Medellín
- **Anotación:** "persona de interés"

### Escena 1. El perfil

Expediente con tu retrato y un informe corto:

> Me interesa más resolver correctamente un problema que solo implementar una funcionalidad. Diseño APIs, modelo datos y construyo la lógica de negocio pensando en que otro pueda mantenerla.

### Escena 2. El historial

- **Movilbox**, desarrollador full stack, más de 5 años. PHP/Laravel, React, SQL y TypeScript.
- **Prueba destacada:** "Durante dos semanas llevé a producción un promedio de 2,5 incidencias al día, cada una validada y certificada antes del despliegue, sin descuidar mi sprint."
- Añade 2 o 3 logros más con la forma *problema, lo que hiciste, resultado*. No publiques datos internos de la empresa.

### Escena 3. Las pruebas (proyectos)

Cada expediente responde: **qué problema había, qué construiste, qué decisión técnica tomaste y dónde se comprueba.**

| Orden | Proyecto | Lo que demuestra | Evidencia |
|---|---|---|---|
| 1 | **Multi-Tenancy Bot** | Agentes de WhatsApp aislados por cliente, con respuestas basadas en documentos. Python, FastAPI, ChromaDB, Redis, firma HMAC | Repositorio |
| 2 | **SystemForms** | Encuestas anónimas. Laravel, Vue, SQLite en modo WAL, permisos, anti-bots, exportación CSV segura | Repositorio |
| 3 | **bot_learning** | Bot de Telegram que transcribe apuntes y programa repasos. Python, Gemini, Supabase | Repositorio |
| 4 | **ByExlot** | Comercio electrónico en línea. *Confirmar tu rol y qué construiste* | byexlot.com |
| 5 | **RolHelperX** | Trabajo anterior en Laravel | Ficha pequeña de "archivo" |

En el texto del bot, cambia "cero alucinaciones" por **"respuestas con fuentes trazables y respaldo cuando no hay información"**. Es más creíble ante un líder técnico.

### Escena 4. El modus operandi

Una ficha recorre cuatro estados: **Reportada → Validada → Certificada → En producción**. Debajo de cada estado, una frase sobre lo que haces ahí. Es la escena que convierte tu cifra en una forma de trabajar.

### Escena 5. Las herramientas

Agrupadas por uso, sin barras de porcentaje:

- **Construyo con:** PHP, Laravel, Eloquent, APIs REST, MySQL, SQLite
- **Conecto con:** Vue, React, TypeScript, Tailwind CSS
- **Verifico con:** PHPUnit, Pest, Postman, Insomnia
- **Trabajo con:** Git, Docker, Jira
- **También he usado:** Python, Node.js, Cloudflare, Supabase

### Escena 6. Líneas de investigación abiertas

Notas adhesivas:

- Ingeniería de Software y Datos, IU Digital (inicia en 2027)
- Arquitectura y diseño de aplicaciones
- Optimización de consultas, testing y colas
- Ciencia de datos y machine learning

En formación: Tecnólogo en Análisis y Desarrollo de Sistemas de Información, SENA (2018 a 2020).

### Escena 7. Cerrar el caso (contacto)

- **Título:** ¿Cerramos el caso?
- **Texto:** Si tienes una vacante o un proyecto, escríbeme.
- **Botones:** WhatsApp, correo, "Descargar CV", LinkedIn y GitHub
- Enlace discreto a la política de privacidad

### Objeto escondido: el equipo incautado

Un portátil sobre la mesa abre `/portafolio`, tu escritorio interactivo actual. Así conservas ese trabajo como recompensa para quien explora. Sigue usando `DESIGN_DESKTOP.md`.

### Qué agregar, cambiar y quitar

| Acción | Elemento | Motivo |
|---|---|---|
| Agregar | CV en PDF | Es lo que un reclutador quiere llevarse |
| Agregar | Resumen en 30 segundos (una vista plana) | Para quien no quiere jugar |
| Agregar | Caso por proyecto (problema, decisión, evidencia) | Muestra criterio y no solo tecnologías |
| Cambiar | "PHP (Laravel) y JavaScript (React)" | Tu GitHub destaca Vue. Menciona ambos con PHP al frente |
| Cambiar | Descripción del proyecto `system` | El repositorio hoy describe una plataforma de encuestas, no un registro de propietarios |
| Cambiar | "IU Digital (en curso, inicio 2027)" | Se contradice. Usa "inicia en 2027" |
| Cambiar | Título SEO "Desarrollo de Software a la Medida" | Debe coincidir con tu perfil: "David Agudelo, desarrollador backend y full stack en Medellín" |
| Cambiar | Capturas de la galería | La de davidagudelo.com muestra una versión anterior con precios |
| Quitar | "12 repos públicos" | La cantidad no demuestra calidad |
| Quitar | Demo en `/users` | La captura muestra nombres y apartamentos. Si son reales, retírala y protege la ruta |
| Quitar | StorageK (mencionado en notificaciones) | Proyecto de 2020 que le resta fuerza a los recientes |
| Quitar | Chat simulado | Una conversación inventada contradice el principio de evidencia |
| Mantener | Bilingüe ES/EN y `/privacidad` | La política respalda tu uso de la API de WhatsApp |

---

## 4. Animaciones

### Reglas

- Cada animación **explica algo sobre ti** o responde a una acción. Si no, se elimina.
- Sin secuestrar el scroll. Solo se fija (`pin`) la escena A07.
- Animar solo `transform`, `opacity` y el trazo SVG. La única excepción es el revelado A04.
- Nada esencial depende de una animación para existir.

### Inventario

| ID | Animación | Se activa | Qué dice de ti | Duración y curva | Con movimiento reducido |
|---|---|---|---|---|---|
| A01 | **Se enciende la lámpara**: la luz parpadea una vez y revela el tablero | Primera visita de la sesión | Abre el caso | 1.2 s, `power2.out`. Cualquier clic o scroll la salta | Luz encendida |
| A02 | **Se arma el tablero**: las fichas caen y la chinche las fija | Tras A01 | Tus datos clave, uno por uno | 0.45 s por ficha, desfase 0.08 s, `back.out(1.4)` | Aparecen fijas |
| A03 | **Hilo conductor** (firma del sitio): se dibuja entre chinches | Scroll (`scrub: 0.6`) | Sigues una traza de principio a fin | Lineal, atada al scroll | Hilo ya dibujado |
| A04 | **Revelado de la foto**: de silueta a color, como una instantánea | La foto de la escena 1 entra en pantalla | Se descubre quién es | 1.4 s, `power1.inOut`, una vez | Foto visible |
| A05 | **Acercar la evidencia**: la carpeta viaja al centro y se abre | Clic o Enter | Detalle cuando lo piden | GSAP Flip, 0.5 s, `power3.inOut`. Cierra en 0.35 s | Fundido de 0.15 s |
| A06 | **Mover papeles**: arrastrar fichas y el hilo las sigue | Arrastre, solo con ratón | Invita a explorar | Sigue el puntero. Inercia de 0.4 s | Desactivado |
| A07 | **Un despliegue, varios clientes**: un mensaje entra, pasa la verificación de firma y se enruta a uno de tres agentes, cada uno con sus documentos | Scroll en el caso del bot, y botón "Enviar otro mensaje" | Entiendes arquitectura multi-tenant | 3 pasos de 0.6 s, `power2.inOut` | Diagrama estático numerado |
| A08 | **Del reporte a producción**: la ficha cruza los estados y recibe un sello en cada uno | Escena 4 en pantalla, repetible con clic | Validas antes de desplegar | 0.5 s por estado, sello de 0.18 s, `power4.in` | Cuatro sellos visibles |
| A09 | **Probar el anti-bot**: un envío normal pasa y uno instantáneo se rechaza | Dos botones en SystemForms | Piensas en seguridad | 0.8 s | Muestra el resultado en texto |
| A10 | **Caso cerrado**: sello sobre la carpeta final | Clic en un botón de contacto | Confirma la acción | 0.2 s, sacudida de 2px | Sello sin sacudida |

Las demos A07 y A09 son ilustraciones en el navegador. Deben decirlo ("simulación") y no enviar datos a ningún servidor.

Para hover y foco: la ficha sube 4px y cambia a sombra levantada en 0.15 s. Sin más efectos.

### Implementación del hilo

```tsx
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin)

// dentro del componente Board
useGSAP(() => {
  const mm = gsap.matchMedia()
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray<SVGPathElement>(".thread").forEach((path) => {
      gsap.from(path, {
        drawSVG: "0%",
        ease: "none",
        scrollTrigger: {
          trigger: path.closest("section"),
          start: "top 70%",
          end: "bottom 60%",
          scrub: 0.6,
        },
      })
    })
  })
}, { scope: boardRef })
```

Calcula los puntos del trazo a partir de la posición real de las chinches y recalcula con `ResizeObserver`.

---

## 5. Técnica y calidad

**Stack:** conserva React, TypeScript, Vite y Tailwind v4. Agrega `gsap` y `@gsap/react` (gratuito, también para uso comercial). No necesitas Three.js: DOM y SVG bastan para este efecto.

### Tokens

```css
:root {
  --wall: #1b1c1a;
  --kraft: #b28b62;
  --paper: #ece7da;
  --ink: #181613;
  --thread: #c41e2e;
  --note: #ebcb58;
  --blue: #24427a;
  --font-display: "Archivo", "Arial Narrow", sans-serif;
  --font-report: "Courier Prime", "Courier New", monospace;
  --font-hand: "Caveat", cursive;
  --shadow-rest: 0 2px 3px rgb(0 0 0 / .35);
  --shadow-lift: 0 18px 30px rgb(0 0 0 / .45);
}
```

### Criterios de aceptación

- [ ] Nombre, rol y contacto visibles en menos de 5 segundos sin hacer scroll
- [ ] LCP menor de 2.5 s en móvil de gama media, CLS menor de 0.1
- [ ] JavaScript inicial menor de 200 KB comprimido. Demos cargadas bajo demanda
- [ ] Todo se usa con teclado, con foco visible. El panel de evidencia atrapa el foco y cierra con Esc
- [ ] Hilos y texturas con `aria-hidden="true"`. Orden de lectura igual al de las escenas
- [ ] `prefers-reduced-motion` respetado en todas las animaciones
- [ ] Desde 360px de ancho sin scroll horizontal
- [ ] HTML prerenderizado, para que buscadores y lectores sin JavaScript vean el contenido

### Qué no hacer

- Llenar la pared de objetos (cuerdas, manchas, clips) que no aportan información
- Texto largo en letra manuscrita o sobre texturas
- Pantalla de carga falsa o sonido automático
- Cursor personalizado que reemplace al del sistema
- Copiar la composición de las referencias. Sirven para el ambiente, no como plantilla

---

## 6. Orden de construcción

1. **Contenido y vista plana** (el resumen en 30 segundos). Ya es un sitio publicable.
2. **Tablero estático:** colores, tipografías, componentes y versión móvil.
3. **Hilo (A03) y expedientes (A05).**
4. **Demos (A07, A08, A09).**
5. **Detalles (A01, A02, A04, A06, A10)** y medición de rendimiento.

## 7. Datos por confirmar

- [ ] Fechas y cargo exacto en Movilbox, y si sigues allí
- [ ] Tu rol en ByExlot
- [ ] Si estás buscando empleo, proyectos o ambos
- [ ] Nivel de inglés y modalidad que buscas (remoto, híbrido o presencial)
- [ ] CV actualizado en PDF
