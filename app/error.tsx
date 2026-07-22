'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log exception context for diagnostics
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-foreground px-6 select-none relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-red-500/[0.02] blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-6 max-w-md">
        {/* Error Code Tag */}
        <h1 className="text-8xl font-bold font-display tracking-widest text-white leading-none">
          ERR
        </h1>

        {/* Informational header */}
        <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
          Application Error
        </h2>

        {/* Description */}
        <p className="text-secondary text-sm leading-relaxed font-sans">
          An unexpected runtime error occurred within the layout thread. Try restoring the simulation state.
        </p>

        {/* Retry trigger action button */}
        <div className="pt-4">
          <button
            onClick={() => reset()}
            className="inline-block px-8 py-3 rounded-full text-xs font-semibold tracking-wide bg-white text-black hover:bg-white/90 transition-all duration-300 shadow-premium"
          >
            Retry Session
          </button>
        </div>
      </div>
    </div>
  )
}
