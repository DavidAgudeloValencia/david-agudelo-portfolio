import { useEffect, useState } from "react"
import { AsciiWallpaper } from "@/components/desktop/AsciiWallpaper"
import { FlowerWallpaper } from "@/components/desktop/FlowerWallpaper"

export type WallpaperId = "cat" | "koi" | "flowers" | "gradient"

// "koi" (estanque) queda oculto del selector: no está en WALLPAPER_IDS
export const WALLPAPER_IDS: WallpaperId[] = ["cat", "flowers", "gradient"]

export function Wallpaper({ wallpaper }: { wallpaper: WallpaperId }) {
  const [staticFrame, setStaticFrame] = useState(false)
  const [videoError, setVideoError] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStaticFrame(true)
    }
  }, [])

  if (wallpaper === "koi") {
    return <AsciiWallpaper theme="koi" />
  }

  if (wallpaper === "flowers") {
    return <FlowerWallpaper />
  }

  if (wallpaper === "gradient") {
    return (
      <div
        aria-hidden
        className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#24539b] via-[#3f7cb8] to-[#6fa3cc]"
      />
    )
  }

  // "cat" (default): animación ASCII del gato
  return (
    <div
      key="wp-cat"
      aria-hidden
      className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#24539b] via-[#3f7cb8] to-[#6fa3cc]"
    >
      {staticFrame || videoError ? (
        <img
          key="wp-cat-img"
          src={staticFrame ? "/cat_bg/cat_static.webp" : "/cat_bg/cat_bg.webp"}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <video
          key="wp-cat-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onError={() => setVideoError(true)}
          poster="/cat_bg/cat_static.webp"
          className="absolute inset-0 size-full object-cover transform-gpu pointer-events-none"
        >
          <source src="/cat_bg/cat_bg.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  )
}
