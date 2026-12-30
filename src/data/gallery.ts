export type GalleryItem = {
  image: string
  label: string
  url: string
}

// Fotos de la galería (public/gallery) con el enlace de cada proyecto.
export const GALLERY: GalleryItem[] = [
  {
    image: "byexlot.com.png",
    label: "byexlot.com",
    url: "https://byexlot.com",
  },
  {
    image: "davidagudelo.com.png",
    label: "davidagudelo.com",
    url: "https://davidagudelo.com",
  },
  {
    image: "systemforms.online.png",
    label: "SystemForms · systemforms.online",
    url: "https://systemforms.online",
  },
  {
    image: "multi-tenancy-bot-github.png",
    label: "Multi-Tenancy Bot · GitHub",
    url: "https://github.com/DavidAgudeloValencia/Multi-Tenancy-Bot",
  },
  {
    image: "bot-learning-github.png",
    label: "bot_learning · GitHub",
    url: "https://github.com/DavidAgudeloValencia/bot_learning",
  },
]
