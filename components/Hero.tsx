'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi2'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Cinematic, slow staggered entrance timeline (non-bouncing power4.out ease)
    const tl = gsap.timeline()
    
    tl.from('.hero-tag', {
      opacity: 0,
      y: 25,
      duration: 1.2,
      ease: 'power4.out',
    })
    .from('.hero-name', {
      opacity: 0,
      y: 45,
      duration: 1.4,
      ease: 'power4.out',
    }, '-=0.9')
    .from('.hero-title', {
      opacity: 0,
      y: 35,
      duration: 1.4,
      ease: 'power4.out',
    }, '-=1.0')
    .from('.hero-desc', {
      opacity: 0,
      y: 25,
      duration: 1.2,
      ease: 'power4.out',
    }, '-=1.0')
    .from('.hero-cta', {
      opacity: 0,
      y: 20,
      duration: 1.2,
      ease: 'power4.out',
    }, '-=0.9')
    .from('.hero-scroll-indicator', {
      opacity: 0,
      y: 15,
      duration: 1.0,
      ease: 'power3.out',
    }, '-=0.7')
  }, { scope: containerRef })

  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-center items-center py-24 px-6 overflow-hidden bg-black"
    >
      {/* Cinematic grid line overlay to ground the Hero */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="container-premium relative z-10 flex flex-col items-center text-center select-none max-w-4xl">
        
        {/* Animated Tagline */}
        <span className="hero-tag inline-block text-[10px] sm:text-xs font-bold tracking-[0.3em] text-accent uppercase font-sans mb-6">
          CREATIVE DESIGNER &amp; DEVELOPER
        </span>

        {/* Display Name - Cinematic tracking-tighter uppercase */}
        <h1 className="hero-name text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-display tracking-tighter text-white uppercase leading-[0.9] mb-6 text-glow">
          Ronit Das
        </h1>

        {/* Cinematic Title Contrast pairing */}
        <h2 className="hero-title text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium tracking-tight text-secondary max-w-3xl leading-relaxed mb-8">
          Crafting{' '}
          <span className="text-white relative inline-block font-semibold">
            3D Digital Twins
          </span>{' '}
          and High-Performance Web Applications
        </h2>

        {/* Cinematic intro body text */}
        <p className="hero-desc text-secondary/70 text-xs sm:text-sm md:text-base max-w-lg leading-relaxed font-sans mb-12">
          Specializing in React, Three.js, and real-time visualization. I bridge the gap between creative design systems and rigorous front-end engineering.
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row gap-5 items-center justify-center w-full sm:w-auto">
          <button
            onClick={() => handleScrollTo('#projects')}
            className="group flex items-center justify-center gap-2.5 w-full sm:w-auto px-10 py-4 rounded-full text-xs font-bold tracking-wider uppercase bg-white text-black hover:bg-white/95 transition-all duration-300 shadow-premium active:scale-95"
          >
            Explore Projects
            <HiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5 duration-300" />
          </button>
          
          <button
            onClick={() => handleScrollTo('#contact')}
            className="flex items-center justify-center w-full sm:w-auto px-10 py-4 rounded-full text-xs font-bold tracking-wider uppercase border border-white/10 text-white hover:bg-white/5 transition-all duration-300 backdrop-blur-sm active:scale-95"
          >
            Let's Talk
          </button>
        </div>
      </div>

      {/* Mouse scroll-down indicator */}
      <div className="hero-scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none">
        <span className="text-[8px] font-mono tracking-[0.3em] text-secondary/50 uppercase">
          Scroll Down
        </span>
        <div className="w-[22px] h-[36px] rounded-full border border-white/10 flex items-start justify-center p-1.5 bg-black/40 backdrop-blur-sm">
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1 h-2 rounded-full bg-white/70"
          />
        </div>
      </div>
    </section>
  )
}
