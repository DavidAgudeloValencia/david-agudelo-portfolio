export function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#0a0a0a] px-6"
      role="status"
      aria-label="Cargando portafolio"
    >
      <pre className="select-none text-center font-mono text-[10px] leading-[1.1] text-[#d4ff3f] sm:text-[12px]">
        {String.raw`  ██████╗   █████╗
  ██╔══██╗ ██╔══██╗
  ██║  ██║ ███████║
  ██║  ██║ ██╔══██║
  ██████╔╝ ██║  ██║
  ╚═════╝  ╚═╝  ╚═╝`}
      </pre>

      <div className="flex items-center gap-2 text-[#f0f0f0]/70">
        <span className="inline-block size-2 animate-pulse rounded-full bg-[#d4ff3f]" />
        <span className="font-mono text-[12px] tracking-[0.2em] uppercase">
          Cargando…
        </span>
      </div>

      <div className="h-px w-40 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/3 animate-pulse bg-[#d4ff3f]" />
      </div>
    </div>
  )
}
