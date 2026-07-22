'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function MeshGradient() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      if (mediaQuery.matches) return

      // Cinematic, extremely slow parallax drift linked to scroll triggers
      gsap.to('.mesh-glow-1', {
        y: '25vh',
        x: '8vw',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 2,
        },
      })

      gsap.to('.mesh-glow-2', {
        y: '-20vh',
        x: '-6vw',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 2.5,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-black"
      aria-hidden="true"
    >
      {/* Noise/Grain texture layer for cinematic organic feel */}
      <div className="absolute inset-0 noise-overlay opacity-[0.03] z-[2]" />
      
      {/* Ambient background vignette overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.85)_90%)] z-[1]" />
      
      {/* Finer, less saturated, high-end colorful light spots */}
      <div className="mesh-glow-1 absolute -top-[30%] -left-[15%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-cyan-500/8 blur-[140px] animate-[mesh-drift-1_35s_infinite_alternate_ease-in-out]" />
      <div className="mesh-glow-2 absolute top-[30%] -right-[15%] w-[65vw] h-[65vw] max-w-[800px] max-h-[800px] rounded-full bg-violet-600/6 blur-[150px] animate-[mesh-drift-2_40s_infinite_alternate_ease-in-out_3s]" />
      <div className="mesh-glow-3 absolute -bottom-[20%] left-[15%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full bg-indigo-500/5 blur-[130px] animate-[mesh-drift-3_38s_infinite_alternate_ease-in-out_6s]" />
    </div>
  )
}
