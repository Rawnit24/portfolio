'use client'

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-foreground px-6 select-none relative overflow-hidden">
      {/* Subtle backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-accent/[0.03] blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-6 max-w-md">
        {/* Large HTTP status code */}
        <h1 className="text-8xl sm:text-9xl font-bold font-display tracking-widest text-white leading-none">
          404
        </h1>

        {/* Informative tagline */}
        <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
          Page Not Found
        </h2>

        {/* Descriptive details */}
        <p className="text-secondary text-sm sm:text-base leading-relaxed font-sans">
          The simulation coordinates you requested do not exist or have been relocated within the directory structure.
        </p>

        {/* Back home action button */}
        <div className="pt-4">
          <Link
            href="/"
            className="inline-block px-8 py-3 rounded-full text-xs font-semibold tracking-wide bg-white text-black hover:bg-white/90 transition-all duration-300 shadow-premium"
          >
            Return to Directory
          </Link>
        </div>
      </div>
    </div>
  )
}
