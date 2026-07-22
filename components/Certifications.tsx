'use client'

import { useRef, useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { HiXMark, HiChevronLeft, HiChevronRight } from 'react-icons/hi2'

gsap.registerPlugin(ScrollTrigger)

interface Certificate {
  title: string
  sub: string
  date: string
  badge?: string
  issuer: string
  desc: string
  imagePath: string
}

const certsData: Certificate[] = [
  {
    title: 'Cloud Computing',
    sub: 'NPTEL • IIT Kharagpur',
    date: 'Jan – Apr 2026',
    badge: '78% (Elite)',
    issuer: 'NPTEL Online Certification (Funded by MoE, Govt. of India)',
    desc: 'Completed a comprehensive 12-week course covering virtualization, cloud architecture, resource management, and distributed systems, achieving an Elite score of 78%.',
    imagePath: '/certificates/cert-nptel-cloud-computing.png',
  },
  {
    title: 'Advanced C++',
    sub: 'Udemy • Advanced Programming',
    date: 'Apr 2024',
    badge: '7.5 hrs',
    issuer: 'Udemy Certification (Alaaeldin Mohamed)',
    desc: 'Advanced C++ object-oriented paradigms, template programming, memory management, and modern performance-focused optimization techniques.',
    imagePath: '/certificates/cert-cpp-advanced.png',
  },
  {
    title: 'C Programming',
    sub: 'Udemy • Master the C Language',
    date: 'Nov 2023',
    badge: '25.5 hrs',
    issuer: 'Udemy Certification (Tim Buchalka\'s Academy)',
    desc: 'Mastered core C language constructs, array pointers, standard libraries, structure declarations, and low-level memory allocation protocols.',
    imagePath: '/certificates/cert-c-programming.png',
  },
  {
    title: 'Engineering Graphics',
    sub: 'SRM IST • Mechanical Engineering',
    date: 'Nov 2023',
    badge: '2nd Prize',
    issuer: 'SRM Institute of Science & Technology',
    desc: 'Awarded Second Prize in the "Creative Ingenuity\'23" design showcase for outstanding spatial logic drafting in Engineering Graphics & Design.',
    imagePath: '/certificates/cert-srm-engineering-graphics.png',
  },
]

export default function Certifications() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState<number | null>(null)
  const lastFocusedEl = useRef<HTMLElement | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  // Track and restore keyboard focus for accessibility
  useEffect(() => {
    if (activeIdx !== null) {
      lastFocusedEl.current = document.activeElement as HTMLElement
      document.body.style.overflow = 'hidden' // Lock background scrolling
    } else {
      document.body.style.overflow = ''
      lastFocusedEl.current?.focus()
    }
  }, [activeIdx])

  // Keyboard navigation listeners: ESC to close, Arrow keys to navigate
  useEffect(() => {
    if (activeIdx === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIdx(null)
      } else if (e.key === 'ArrowRight') {
        setActiveIdx((prev) => (prev !== null ? (prev + 1) % certsData.length : 0))
      } else if (e.key === 'ArrowLeft') {
        setActiveIdx((prev) => (prev !== null ? (prev - 1 + certsData.length) % certsData.length : 0))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIdx])

  // Keyboard focus trap loop inside the modal dialog
  useEffect(() => {
    if (activeIdx === null) return

    const focusableElements = modalRef.current?.querySelectorAll(
      'button, [tabindex="0"]'
    )
    if (!focusableElements || focusableElements.length === 0) return

    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

    // Focus close button initially
    firstElement.focus()

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey) { // Shift + Tab
        if (document.activeElement === firstElement) {
          lastElement.focus()
          e.preventDefault()
        }
      } else { // Tab
        if (document.activeElement === lastElement) {
          firstElement.focus()
          e.preventDefault()
        }
      }
    }

    window.addEventListener('keydown', handleTabKey)
    return () => window.removeEventListener('keydown', handleTabKey)
  }, [activeIdx])

  // GSAP scroll reveals (x slide reveal to vary animations from Education's scale-up)
  useGSAP(() => {
    gsap.fromTo('.certs-card-animate', 
      { opacity: 0, x: 35, y: 10 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.certs-cards-trigger',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, { scope: containerRef })

  const handleNext = () => {
    setActiveIdx((prev) => (prev !== null ? (prev + 1) % certsData.length : 0))
  }

  const handlePrev = () => {
    setActiveIdx((prev) => (prev !== null ? (prev - 1 + certsData.length) % certsData.length : 0))
  }

  return (
    <section
      id="certifications"
      ref={containerRef}
      className="relative w-full bg-black py-32 md:py-48 px-6 overflow-hidden border-b border-white/5"
    >
      <div className="container-premium relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-24 md:mb-28 space-y-4">
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase font-mono">
            05 Recognition
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
            Certifications &amp; Achievements
          </h2>
          <p className="text-secondary text-sm sm:text-base leading-relaxed font-sans">
            Showcasing verify-backed course completions, algorithmic rankings, and academic design awards.
          </p>
        </div>

        {/* Typography-First Premium Cards Grid (Desktop 2x2, Tablet 2, Mobile 1) */}
        <div className="certs-cards-trigger grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {certsData.map((cert, idx) => (
            <div
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className="certs-card-animate group cursor-pointer text-left rounded-2xl p-6 border border-white/5 hover:border-accent/20 bg-white/[0.01] hover:bg-white/[0.02] hover:-translate-y-1.5 shadow-glass transition-all duration-500 flex flex-col justify-between h-full"
            >
              <div className="space-y-4">
                {/* Meta details */}
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-accent transition-colors duration-300 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-semibold text-secondary/80 font-sans">
                    {cert.sub}
                  </p>
                </div>

                {/* Date & Score/Length Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-accent font-bold">
                    {cert.date}
                  </span>
                  {cert.badge && (
                    <span className="text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-white/90">
                      {cert.badge}
                    </span>
                  )}
                </div>

                <p className="text-secondary/70 text-xs sm:text-sm leading-relaxed font-sans pt-1">
                  {cert.desc}
                </p>

                {/* Framed Thumbnail Preview at the Bottom */}
                <div className="relative w-full h-[180px] bg-black/40 rounded-xl overflow-hidden border border-white/5 mt-4">
                  <Image
                    src={cert.imagePath}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60" />
                </div>
              </div>

              {/* View action footer indicator */}
              <div className="pt-6 text-left">
                <span className="text-[10px] font-mono tracking-widest uppercase text-secondary/40 group-hover:text-white transition-colors duration-300">
                  Click to expand Certificate Viewer
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ----------------- FULLSCREEN ACCESSIBLE ARCHIVE VIEWER MODAL ----------------- */}
      {activeIdx !== null && (
        <div
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-cert-title"
        >
          {/* Close button floating */}
          <button
            onClick={() => setActiveIdx(null)}
            className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10"
            aria-label="Close modal"
          >
            <HiXMark className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              handlePrev()
            }}
            className="absolute left-8 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors hidden md:block"
            aria-label="Previous certificate"
          >
            <HiChevronLeft className="w-6.5 h-6.5" />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              handleNext()
            }}
            className="absolute right-8 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors hidden md:block"
          >
            <HiChevronRight className="w-6.5 h-6.5" />
          </button>

          {/* Modal Container */}
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()} // Stop propagation to prevent close
            className="relative w-full max-w-5xl bg-card rounded-2xl border border-white/10 overflow-hidden shadow-premium p-4 md:p-6 animate-scale-up"
          >
            {/* Header metadata details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-4 mb-4 gap-2">
              <div>
                <h3
                  id="modal-cert-title"
                  className="text-base sm:text-lg font-bold font-display text-white"
                >
                  {certsData[activeIdx].title}
                </h3>
                <p className="text-xs text-secondary/70 font-sans mt-0.5">
                  {certsData[activeIdx].issuer} • {certsData[activeIdx].date}
                </p>
              </div>
              
              {/* Previous/Next Controls for Mobile Viewports */}
              <div className="flex items-center gap-2 md:hidden">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono font-bold"
                >
                  Prev
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-mono font-bold"
                >
                  Next
                </button>
              </div>
            </div>

            {/* Content Body layout with Image and Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Image Frame */}
              <div className="lg:col-span-8 relative w-full h-[35vh] sm:h-[45vh] md:h-[50vh] lg:h-[55vh] bg-black/40 rounded-xl overflow-hidden border border-white/5 max-h-[50vh] lg:max-h-none">
                <Image
                  src={certsData[activeIdx].imagePath}
                  alt={certsData[activeIdx].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-contain"
                  loading="lazy"
                />
              </div>

              {/* Text Description Frame */}
              <div className="lg:col-span-4 space-y-4 text-left">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-accent uppercase font-bold">
                    Description
                  </span>
                  <p className="text-secondary/95 text-xs sm:text-sm leading-relaxed font-sans">
                    {certsData[activeIdx].desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/5 flex flex-col gap-1.5">
                  <span className="text-[9px] font-mono text-secondary/40 uppercase">
                    Verification Controls
                  </span>
                  <span className="text-[11px] font-sans text-secondary/80">
                    Use <kbd className="bg-white/5 border border-white/10 px-1 py-0.5 rounded text-[10px]">←</kbd> and <kbd className="bg-white/5 border border-white/10 px-1 py-0.5 rounded text-[10px]">→</kbd> arrow keys to browse all entries. Press <kbd className="bg-white/5 border border-white/10 px-1 py-0.5 rounded text-[10px]">ESC</kbd> to exit.
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  )
}
