import { lazy, Suspense, useEffect, useState } from "react"
import { Board } from "@/components/board/Board"
import { Summary } from "@/components/board/Summary"
import { PrivacyPolicy } from "@/components/PrivacyPolicy"
import { LoadingScreen } from "@/components/desktop/LoadingScreen"

const DesktopView = lazy(() =>
  import("@/components/desktop/DesktopView").then((m) => ({
    default: m.DesktopView,
  })),
)

export type RouteType = "home" | "privacy" | "portfolio" | "summary"

export const getRoute = (path: string, hash: string): RouteType => {
  const normalized = path.toLowerCase().replace(/\/$/, "")
  const normHash = hash.toLowerCase()

  if (
    normalized === "/politica-de-privacidad" ||
    normalized === "/privacy-policy" ||
    normalized === "/privacidad" ||
    normalized === "/privacy" ||
    normHash === "#politica-de-privacidad" ||
    normHash === "#privacy-policy"
  ) {
    return "privacy"
  }

  if (
    normalized === "/portafolio" ||
    normalized === "/portfolio" ||
    normalized === "/interactivo" ||
    normalized === "/interactive" ||
    normalized === "/desktop" ||
    normHash === "#portafolio" ||
    normHash === "#portfolio" ||
    normHash === "#interactivo" ||
    normHash === "#desktop"
  ) {
    return "portfolio"
  }

  if (
    normalized === "/resumen" ||
    normalized === "/summary" ||
    normHash === "#resumen" ||
    normHash === "#summary"
  ) {
    return "summary"
  }

  return "home"
}

export const navigateTo = (url: string) => {
  window.history.pushState({}, "", url)
  window.dispatchEvent(new PopStateEvent("popstate"))
}

function App() {
  const [route, setRoute] = useState<RouteType>(() =>
    getRoute(window.location.pathname, window.location.hash)
  )

  useEffect(() => {
    const handleLocationChange = () => {
      setRoute(getRoute(window.location.pathname, window.location.hash))
    }

    window.addEventListener("popstate", handleLocationChange)
    window.addEventListener("hashchange", handleLocationChange)
    return () => {
      window.removeEventListener("popstate", handleLocationChange)
      window.removeEventListener("hashchange", handleLocationChange)
    }
  }, [])

  if (route === "privacy") {
    return (
      <PrivacyPolicy
        onBack={() => {
          navigateTo("/")
          window.scrollTo({ top: 0, behavior: "smooth" })
        }}
      />
    )
  }

  if (route === "portfolio") {
    return (
      <Suspense fallback={<LoadingScreen />}>
        <DesktopView
          onClose={() => {
            navigateTo("/")
          }}
        />
      </Suspense>
    )
  }

  if (route === "summary") {
    return <Summary />
  }

  return <Board />
}

export default App
