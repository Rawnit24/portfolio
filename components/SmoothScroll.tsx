'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'
import { ReactLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface SmoothScrollProps {
  children: ReactNode
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<any>(null)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    // Detect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setIsReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    // Register ScrollTrigger with GSAP
    gsap.registerPlugin(ScrollTrigger)

    // Update ScrollTrigger when Lenis scrolls
    const lenisInstance = lenisRef.current?.lenis
    if (lenisInstance) {
      lenisInstance.on('scroll', ScrollTrigger.update)
    }

    // Connect Lenis to the GSAP ticker for synchronized animation updates
    const updateTicker = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(updateTicker)
    gsap.ticker.lagSmoothing(0)

    // Recalculate ScrollTrigger start/end coordinates once the document layout settles
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 600)

    const handleWindowLoad = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('load', handleWindowLoad)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
      gsap.ticker.remove(updateTicker)
      clearTimeout(refreshTimer)
      window.removeEventListener('load', handleWindowLoad)
      
      const currentLenis = lenisRef.current?.lenis
      if (currentLenis) {
        currentLenis.off('scroll', ScrollTrigger.update)
      }
    }
  }, [])

  const lenisOptions = {
    duration: 1.2,
    lerp: 0.1,
    syncTouch: true,
    smoothWheel: !isReducedMotion, // Disable smooth wheel scroll if user prefers reduced motion
  }

  return (
    <ReactLenis
      ref={lenisRef}
      root
      autoRaf={false} // Disable autoRaf so we can control it via GSAP ticker
      options={lenisOptions}
    >
      {children}
    </ReactLenis>
  )
}
