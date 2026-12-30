import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/board.css'
import './i18n'
import App from './App.tsx'

const rootEl = document.getElementById('root')!

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const sleep = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms))

// Oculta el loader del HTML cuando la primera pantalla ya está pintada y
// la foto y las fuentes del hero están listas. Tope de 3,5 s por si la red
// va muy lenta; el HTML tiene además un tope de seguridad de 12 s.
async function dismissBootLoader() {
  const boot = document.getElementById('boot-screen')
  if (!boot) return
  try {
    for (let i = 0; i < 12 && rootEl.childElementCount === 0; i++) {
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => resolve()),
      )
    }
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    )
    const img = rootEl.querySelector<HTMLImageElement>('.snapshot-img')
    const fonts = document.fonts?.ready ?? Promise.resolve()
    const imgReady = new Promise<void>((resolve) => {
      if (!img || img.complete) {
        resolve()
        return
      }
      img.addEventListener('load', () => resolve(), { once: true })
      img.addEventListener('error', () => resolve(), { once: true })
    })
    const decode =
      img && typeof img.decode === 'function'
        ? img.decode().catch(() => undefined)
        : Promise.resolve(undefined)
    await Promise.race([Promise.all([fonts, imgReady, decode]), sleep(3500)])
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => resolve()),
    )
  } finally {
    boot.classList.add('is-hidden')
    document.documentElement.classList.remove('is-booting')
    window.setTimeout(() => boot.remove(), 450)
  }
}

void dismissBootLoader()
