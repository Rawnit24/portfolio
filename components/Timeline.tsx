'use client'

import { useRef, useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { HiOutlineDocumentText } from 'react-icons/hi'
import { HiXMark } from 'react-icons/hi2'

gsap.registerPlugin(ScrollTrigger)

interface TimelineEntry {
  company: string
  role: string
  period: string
  type: string
  details: string[]
  certButtonLabel?: string
  certImagePath?: string
}

const timelineData: TimelineEntry[] = [
  {
    company: 'Tracalogic OPC Pvt. Ltd.',
    role: 'Software Development & AI Intern',
    period: 'Jun 2025 – Nov 2025',
    type: 'Remote/On-site',
    details: [
      'Contributed to the architecture and development of a Generative AI-enabled 3D digital twin platform for industrial container yard management.',
      'Processed and structured complex operational datasets, container records, and system inputs to ensure high data accuracy across simulation environments.',
      'Optimised internal data pipelines and system workflows, applying analytical techniques to improve simulation reliability and processing efficiency.',
      'Authored comprehensive technical documentation, detailed process notes, and structured reports to foster cross-functional collaboration.',
    ],
  },
  {
    company: 'Outlier (Contract)',
    role: 'AI Prompt Engineer & AI Evaluator',
    period: 'Apr 2025 – Jun 2025',
    type: 'Remote',
    details: [
      'Developed and solved coding problems involving Python and data structures to evaluate and improve AI systems.',
      'Evaluated AI-generated code for accuracy and performance, effectively identifying logical errors and debugging failures.',
      'Wrote high-quality code snippets and detailed explanations to analyze model behavior and uncover logical weaknesses.',
      'Provided structured, evidence-based feedback and ranked outputs to assist in refining AI models.',
    ],
  },
  {
    company: 'ATG World Networks Pvt. Ltd.',
    role: 'Game Testing Intern',
    period: 'Mar 2024 – Sep 2024',
    type: 'Remote',
    details: [
      'Executed rigorous software testing protocols and system evaluations to identify defects and ensure software stability.',
      'Maintained detailed defect documentation and managed comprehensive bug tracking lifecycles using structured reporting tools.',
      'Streamlined QA processes by generating version-wise technical documentation, significantly improving reporting efficiency and resolution tracking.',
    ],
    certButtonLabel: 'View Reference Letter',
    certImagePath: '/certificates/atg-reference-letter.png',
  },
  {
    company: 'ROKU Digital Inc.',
    role: 'Digital Marketing Intern',
    period: 'Apr 2024 – May 2024',
    type: 'Remote',
    details: [
      'Administered structured data handling protocols to organise operational datasets and campaign metrics efficiently.',
      'Generated accurate technical reports and maintained comprehensive digital records to ensure seamless data accessibility.',
      'Optimised team workflow organisation by managing content schedules and structuring documentation pipelines.',
    ],
    certButtonLabel: 'View Certificate',
    certImagePath: '/certificates/roku-internship.png',
  },
]

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [activeCert, setActiveCert] = useState<{ title: string; imagePath: string } | null>(null)
  const lastFocusedEl = useRef<HTMLElement | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  // Track and restore keyboard focus for accessibility
  useEffect(() => {
    if (activeCert) {
      lastFocusedEl.current = document.activeElement as HTMLElement
      document.body.style.overflow = 'hidden' // Disable background scrolling
    } else {
      document.body.style.overflow = ''
      lastFocusedEl.current?.focus()
    }
  }, [activeCert])

  // ESC key listener to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null)
    }
    if (activeCert) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeCert])

  // Focus trap listener inside the open modal
  useEffect(() => {
    if (!activeCert) return

    const focusableElements = modalRef.current?.querySelectorAll(
      'button, [tabindex="0"]'
    )
    if (!focusableElements || focusableElements.length === 0) return

    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

    // Put focus on the close button initially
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
  }, [activeCert])

  // GSAP animations for timeline line-fill and card reveals
  useGSAP(() => {
    // 1. Dynamic line fill animation as you scroll
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 30%',
          end: 'bottom 70%',
          scrub: 1.5,
        },
      }
    )

    // 2. Individual card reveal fade & slide animation (no spring bounce, play once on trigger instead of scrubbing)
    const cards = gsap.utils.toArray('.timeline-card-wrapper')
    cards.forEach((card: any) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
  }, { scope: containerRef })

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-black py-32 md:py-48 px-6 overflow-hidden border-b border-white/5"
    >
      <div className="container-premium relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-24 md:mb-28 space-y-4">
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase font-mono">
            03 Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
            Work Experience
          </h2>
          <p className="text-secondary text-sm sm:text-base leading-relaxed font-sans">
            A chronological timeline of my professional developer internships, prompt evaluations, and digital twin contributions.
          </p>
        </div>

        {/* Timeline Track Wrapper */}
        <div className="relative max-w-5xl mx-auto mt-16">
          
          {/* Vertical progress line container */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-[50%] z-0">
            {/* Scroll-filling active line indicator */}
            <div
              ref={lineRef}
              className="w-full h-full bg-accent origin-top"
            />
          </div>

          {/* Timeline Entries */}
          <div className="space-y-24 lg:space-y-36">
            {timelineData.map((entry, idx) => {
              const isEven = idx % 2 === 0
              return (
                <div
                  key={idx}
                  className={`timeline-card-wrapper flex flex-col lg:flex-row items-start lg:items-center relative z-10 w-full ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline point indicator */}
                  <div className="absolute left-4 lg:left-1/2 -translate-x-[50%] w-3 h-3 rounded-full border-2 border-accent bg-black z-20" />

                  {/* Left / Right Card Spacing Box */}
                  <div className="w-full lg:w-1/2 pl-10 lg:pl-0 lg:px-8 xl:px-12 flex justify-start lg:justify-end">
                    
                    {/* Event Card */}
                    <div className="w-full max-w-[460px] text-left rounded-2xl p-6 glassmorphism border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] shadow-glass transition-all duration-300">
                      
                      {/* Meta header details */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
                        <span className="text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-accent font-bold w-fit">
                          {entry.period}
                        </span>
                        <span className="text-[10px] font-mono tracking-widest text-secondary/60 uppercase">
                          {entry.type}
                        </span>
                      </div>

                      {/* Header Job details */}
                      <h3 className="text-lg sm:text-xl font-bold font-display text-white mb-1 leading-tight">
                        {entry.role}
                      </h3>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="w-5 h-5 rounded bg-white/5 border border-white/15 flex items-center justify-center text-[10px] font-mono font-bold text-accent">
                          {entry.company[0]}
                        </span>
                        <h4 className="text-sm font-semibold text-secondary/80 font-sans">
                          {entry.company}
                        </h4>
                      </div>

                      {/* Details list */}
                      <ul className="space-y-2.5 text-xs sm:text-sm text-secondary/80 leading-relaxed font-sans list-disc list-inside">
                        {entry.details.map((detail, dIdx) => (
                          <li key={dIdx} className="marker:text-accent">
                            {detail}
                          </li>
                        ))}
                      </ul>

                      {/* Certificate Attachment View buttons */}
                      {entry.certImagePath && (
                        <div className="mt-6 pt-4 border-t border-white/5 flex">
                          <button
                            onClick={() =>
                              setActiveCert({
                                title: `${entry.company} – Certificate`,
                                imagePath: entry.certImagePath!,
                              })
                            }
                            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-accent transition-colors py-2 active:scale-95 duration-300"
                          >
                            <HiOutlineDocumentText className="w-4 h-4" />
                            {entry.certButtonLabel}
                          </button>
                        </div>
                      )}

                    </div>

                  </div>

                  {/* Empty balance block for desktop layouts */}
                  <div className="hidden lg:block lg:w-1/2" />

                </div>
              )
            })}
          </div>

        </div>

      </div>

      {/* ----------------- ACCESSIBLE MODAL OVERLAY ----------------- */}
      {activeCert && (
        <div
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()} // Click inside modal doesn't close
            className="relative w-full max-w-4xl bg-card rounded-2xl border border-white/10 overflow-hidden shadow-premium p-4 md:p-6 animate-scale-up"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <h3
                id="modal-title"
                className="text-sm sm:text-base font-semibold font-display tracking-tight text-white"
              >
                {activeCert.title}
              </h3>
              <button
                onClick={() => setActiveCert(null)}
                className="p-1.5 rounded-full hover:bg-white/5 text-secondary hover:text-white transition-colors duration-300"
                aria-label="Close modal"
              >
                <HiXMark className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image Wrapper (lazy loaded, dynamic height check) */}
            <div className="relative w-full h-[60vh] sm:h-[70vh] bg-black/40 rounded-xl overflow-hidden flex items-center justify-center border border-white/5">
              <Image
                src={activeCert.imagePath}
                alt={activeCert.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
