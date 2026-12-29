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
    image: "system-main-h4otpc.laravel.cloud.png",
    label: "system-main-h4otpc.laravel.cloud",
    url: "https://system-main-h4otpc.laravel.cloud/users",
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
