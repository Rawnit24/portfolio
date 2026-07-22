'use client'

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { HiArrowUpRight } from 'react-icons/hi2'
import { FaGithub } from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

const stages = [
  { id: 'intro', label: '01 Intro', desc: 'Overview' },
  { id: 'grid', label: '02 Management', desc: 'Container Data' },
  { id: 'containers', label: '03 Twin', desc: '3D Shipyard' },
  { id: 'sync', label: '04 Stacking', desc: 'Rules & Logic' },
  { id: 'dashboard', label: '05 Highlights', desc: 'System Metrics' },
]

export default function FeaturedProject() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentStage, setCurrentStage] = useState(0)

  useGSAP(() => {
    const isMobile = window.innerWidth < 1024

    if (isMobile) {
      // Mobile stack reveal animations (no pinning)
      const mobileStages = gsap.utils.toArray('.mobile-stage')
      mobileStages.forEach((stage: any) => {
        gsap.fromTo(
          stage,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stage,
              start: 'top 85%',
              end: 'top 50%',
              scrub: true,
            },
          }
        )
      })
      return
    }

    // Desktop Pinning and Scrubbing Timeline
    const mainPinTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=400%',
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress
          const index = Math.min(
            Math.floor(progress * stages.length),
            stages.length - 1
          )
          setCurrentStage(index)
        },
      },
    })

    // Setup initial state for desktop layers
    gsap.set('.stage-layer', { opacity: 0, y: 30, pointerEvents: 'none' })
    gsap.set('#stage-intro', { opacity: 1, y: 0, pointerEvents: 'auto' })
    
    // Images initial states
    gsap.set('.stage-image-container', { opacity: 0, scale: 0.95, pointerEvents: 'none' })
    gsap.set('#stage-img-1', { opacity: 1, scale: 1, pointerEvents: 'auto' })
    
    // CTA initial states
    gsap.set('.stage-dashboard-items', { opacity: 0, scale: 0.9 })

    // Build timeline transitions between stages
    // ----------------------------------------------------
    // Transition 1: Intro -> Container Management (stage-img-1 -> stage-img-2)
    mainPinTl
      .to('#stage-intro', { opacity: 0, y: -30, duration: 1 })
      .to('#stage-img-1', { opacity: 0, scale: 0.95, pointerEvents: 'none', duration: 1 }, '-=1')
      .to('#stage-grid', { opacity: 1, y: 0, pointerEvents: 'auto', duration: 1 }, '-=0.5')
      .to('#stage-img-2', { opacity: 1, scale: 1, pointerEvents: 'auto', duration: 1 }, '-=0.8')

    // Transition 2: Container Management -> 3D Digital Twin (stage-img-2 -> stage-img-3)
    mainPinTl
      .to('#stage-grid', { opacity: 0, y: -30, duration: 1 })
      .to('#stage-img-2', { opacity: 0, scale: 0.95, pointerEvents: 'none', duration: 1 }, '-=1')
      .to('#stage-containers', { opacity: 1, y: 0, pointerEvents: 'auto', duration: 1 }, '-=0.5')
      .to('#stage-img-3', { opacity: 1, scale: 1, pointerEvents: 'auto', duration: 1 }, '-=0.8')

    // Transition 3: 3D Digital Twin -> Stacking & Retrieval Logic (stage-img-3 -> stage-img-4 with 3D lift effect)
    mainPinTl
      .to('#stage-containers', { opacity: 0, y: -30, duration: 1 })
      .to('#stage-img-3', { opacity: 0, scale: 0.95, pointerEvents: 'none', duration: 1 }, '-=1')
      .to('#stage-sync', { opacity: 1, y: 0, pointerEvents: 'auto', duration: 1 }, '-=0.5')
      .to('#stage-img-4', { opacity: 1, scale: 1, pointerEvents: 'auto', duration: 1 }, '-=0.8')
      .to('#stage-img-4 .img-perspective-wrapper', {
        transform: 'perspective(1200px) rotateX(12deg) rotateY(-10deg) rotateZ(2deg)',
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.8), 0 0 25px rgba(10, 132, 255, 0.15)',
        duration: 1.5,
        ease: 'power2.out',
      }, '-=0.8')

    // Transition 4: Stacking & Retrieval Logic -> Technical Highlights (stage-img-4 -> stage-img-5)
    mainPinTl
      .to('#stage-sync', { opacity: 0, y: -30, duration: 1 })
      .to('#stage-img-4 .img-perspective-wrapper', {
        transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        duration: 1,
        ease: 'power2.inOut',
      }, '-=1')
      .to('#stage-img-4', { opacity: 0, scale: 0.95, pointerEvents: 'none', duration: 1 }, '-=0.5')
      .to('#stage-dashboard', { opacity: 1, y: 0, pointerEvents: 'auto', duration: 1 }, '-=0.5')
      .to('#stage-img-5', { opacity: 1, scale: 1, pointerEvents: 'auto', duration: 1 }, '-=0.8')
      .to('.stage-dashboard-items', {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.4')
  }, { scope: containerRef })

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full bg-black overflow-hidden select-none border-b border-white/5"
    >
      {/* ----------------- DESKTOP PINNED SECTION ----------------- */}
      <div className="hidden lg:flex min-h-screen relative w-full items-center justify-between py-24 px-12 xl:px-24">
        
        {/* Floating Side Progress Indicator */}
        <div className="absolute left-12 xl:left-24 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-6">
          <div className="flex flex-col gap-3 font-mono">
            {stages.map((stage, idx) => {
              const isActive = currentStage === idx
              return (
                <div
                  key={stage.id}
                  className={`flex items-center gap-4 transition-all duration-500 cursor-pointer ${
                    isActive ? 'text-white translate-x-2 font-semibold' : 'text-secondary/70 hover:text-white/80'
                  }`}
                >
                  <div
                    className={`h-[1px] w-8 transition-colors duration-500 ${
                      isActive ? 'bg-accent' : 'bg-white/20'
                    }`}
                  />
                  <div className="flex flex-col">
                    <span className="text-[10px] tracking-wider uppercase font-bold">
                      {stage.label}
                    </span>
                    <span className="text-[9px] text-secondary/60">
                      {stage.desc}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Dynamic Presentation Stage Box - Restructured side-by-side grid to prevent overlaps */}
        <div className="w-full h-[650px] pl-44 xl:pl-56 pr-4 grid grid-cols-12 gap-12 xl:gap-16 items-center relative">
          
          {/* Left Text Column / Descriptions */}
          <div className="col-span-5 relative h-[480px]">
            
            {/* Stage 1: Intro / Project Overview */}
            <div id="stage-intro" className="stage-layer absolute inset-0 flex flex-col justify-center space-y-4">
              <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
                Featured Project
              </span>
              <h2 className="text-4xl xl:text-5xl font-bold font-display tracking-tight text-white leading-tight">
                Container Yard Simulator
              </h2>
              <p className="text-secondary text-sm leading-relaxed">
                A high-performance 3D digital twin system built to optimize shipping yard logistics. It maps structural container placement grid configurations and synchronizes spatial coordinates in real-time, providing yard masters with immediate visibility into bay layouts.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['React', 'Three.js', 'Node.js', 'Chart.js'].map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Stage 2: Container Management */}
            <div id="stage-grid" className="stage-layer absolute inset-0 flex flex-col justify-center space-y-4">
              <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
                Stage 02
              </span>
              <h3 className="text-3xl font-bold font-display text-white">
                Container Management
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                A strict relational database schema interface mapping bays, rows, and stacks. It handles manual create operations, enforces dynamic container validation checks, maps specific reefer/hazardous types, and calculates container weight profiles before confirming yard coordinates.
              </p>
            </div>

            {/* Stage 3: 3D Digital Twin */}
            <div id="stage-containers" className="stage-layer absolute inset-0 flex flex-col justify-center space-y-4">
              <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
                Stage 03
              </span>
              <h3 className="text-3xl font-bold font-display text-white">
                3D Digital Twin
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                An interactive spatial shipyard visualizer built with Three.js. It renders segmented container blocks dynamically, translating local 2D state structures into 3D meshes while displaying stack details in real-time.
              </p>
            </div>

            {/* Stage 4: Stacking & Retrieval Logic */}
            <div id="stage-sync" className="stage-layer absolute inset-0 flex flex-col justify-center space-y-4">
              <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
                Stage 04
              </span>
              <h3 className="text-3xl font-bold font-display text-white">
                Stacking &amp; Retrieval
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                Coordinates container allocation by validation checks. Enables operators to manually create container profiles, verify dimensions (e.g. 20ft/40ft), set weight profiles, and schedule placement arrivals/departures.
              </p>
            </div>

            {/* Stage 5: Technical Highlights */}
            <div id="stage-dashboard" className="stage-layer absolute inset-0 flex flex-col justify-center space-y-4">
              <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
                Stage 05
              </span>
              <h3 className="text-3xl font-bold font-display text-white">
                Technical Highlights
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                A responsive operations dashboard tracking total yard capacity, stack height distributions, and type metrics. It leverages custom event listeners to ensure lag-free telemetry reporting and server synchronization.
              </p>
              
              {/* Call to Actions (Scrub reveals) */}
              <div className="stage-dashboard-items flex gap-4 pt-4 pointer-events-auto">
                <a
                  href="https://portmanagementsystem.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide bg-white text-black hover:bg-white/90 transition-all duration-300 shadow-premium"
                >
                  View Live Demo
                  <HiArrowUpRight className="w-3.5 h-3.5" />
                </a>
                
                <a
                  href="https://github.com/Rawnit24"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide border border-white/10 text-white hover:bg-white/5 transition-all duration-300"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  GitHub
                </a>
              </div>
            </div>

          </div>

          {/* Right Visual Image Column */}
          <div className="col-span-7 h-[500px] flex items-center justify-center relative overflow-visible">
            
            {/* Stage 1 Image: Project Overview */}
            <div
              id="stage-img-1"
              className="stage-image-container absolute w-full h-full flex items-center justify-center"
            >
              <div className="img-perspective-wrapper w-full h-[400px] relative rounded-2xl overflow-hidden glassmorphism shadow-glass border border-white/10">
                <Image
                  src="/images/project-overview.png"
                  alt="Container Yard Simulator Project Overview"
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Stage 2 Image: Container Management */}
            <div
              id="stage-img-2"
              className="stage-image-container absolute w-full h-full flex items-center justify-center"
            >
              <div className="img-perspective-wrapper w-full h-[400px] relative rounded-2xl overflow-hidden glassmorphism shadow-glass border border-white/10">
                <Image
                  src="/images/container-management.png"
                  alt="Relational Container Management List Panel"
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Stage 3 Image: 3D Digital Twin View */}
            <div
              id="stage-img-3"
              className="stage-image-container absolute w-full h-full flex items-center justify-center"
            >
              <div className="img-perspective-wrapper w-full h-[400px] relative rounded-2xl overflow-hidden glassmorphism shadow-glass border border-white/10">
                <Image
                  src="/images/digital-twin.png"
                  alt="Three.js 3D WebGL Digital Twin Shipyard viewport"
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Stage 4 Image: Stacking & Retrieval Layout */}
            <div
              id="stage-img-4"
              className="stage-image-container absolute w-full h-full flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="img-perspective-wrapper w-full h-[400px] relative rounded-2xl overflow-hidden glassmorphism shadow-glass border border-white/10 transition-transform duration-300">
                <Image
                  src="/images/stack-management.png"
                  alt="Stacking and retrieval spatial coordinates representation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Stage 5 Image: Technical Highlights */}
            <div
              id="stage-img-5"
              className="stage-image-container absolute w-full h-full flex items-center justify-center"
            >
              <div className="img-perspective-wrapper w-full h-[400px] relative rounded-2xl overflow-hidden glassmorphism shadow-glass border border-white/10">
                <Image
                  src="/images/technical-summary.png"
                  alt="Operations Analytics Dashboard tracking log metrics"
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ----------------- MOBILE STACKED SECTION ----------------- */}
      <div className="lg:hidden flex flex-col gap-16 py-20 px-6 container-premium select-none">
        
        {/* Mobile Stage 1: Project Overview */}
        <div className="mobile-stage space-y-4">
          <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
            Featured Project
          </span>
          <h2 className="text-4xl font-bold font-display tracking-tight text-white leading-tight">
            Container Yard Simulator
          </h2>
          <p className="text-secondary text-sm leading-relaxed">
            A high-performance 3D digital twin system built to optimize shipping yard logistics. It maps structural container placement grid configurations and synchronizes spatial coordinates in real-time, providing yard masters with immediate visibility into bay layouts.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {['React', 'Three.js', 'Node.js', 'Chart.js'].map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-white/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Mobile Stage 2: Container Management */}
        <div className="mobile-stage space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
              02 Management
            </span>
            <h3 className="text-2xl font-bold font-display text-white">
              Container Management
            </h3>
            <p className="text-secondary text-xs leading-relaxed">
              A strict relational database schema interface mapping bays, rows, and stacks. It handles manual create operations, enforces dynamic container validation checks, maps specific reefer/hazardous types, and calculates container weight profiles before confirming yard coordinates.
            </p>
          </div>
          <div className="w-full h-[220px] relative rounded-xl overflow-hidden border border-white/10 shadow-glass">
            <Image
              src="/images/container-management.png"
              alt="Relational Container Management List Panel"
              fill
              sizes="(max-width: 1024px) 100vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Mobile Stage 3: 3D Digital Twin */}
        <div className="mobile-stage space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
              03 Twin
            </span>
            <h3 className="text-2xl font-bold font-display text-white">
              3D Digital Twin
            </h3>
            <p className="text-secondary text-xs leading-relaxed">
              An interactive spatial shipyard visualizer built with Three.js. It renders segmented container blocks dynamically, translating local 2D state structures into 3D meshes while displaying stack details in real-time.
            </p>
          </div>
          <div className="w-full h-[220px] relative rounded-xl overflow-hidden border border-white/10 shadow-glass">
            <Image
              src="/images/digital-twin.png"
              alt="Three.js 3D WebGL Digital Twin Shipyard viewport"
              fill
              sizes="(max-width: 1024px) 100vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Mobile Stage 4: Stacking & Retrieval Logic */}
        <div className="mobile-stage space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
              04 Stacking
            </span>
            <h3 className="text-2xl font-bold font-display text-white">
              Stacking &amp; Retrieval
            </h3>
            <p className="text-secondary text-xs leading-relaxed">
              Coordinates container allocation by validation checks. Enables operators to manually create container profiles, verify dimensions (e.g. 20ft/40ft), set weight profiles, and schedule placement arrivals/departures.
            </p>
          </div>
          <div className="w-full h-[220px] relative rounded-xl overflow-hidden border border-white/10 shadow-glass">
            <Image
              src="/images/stack-management.png"
              alt="Stacking and retrieval spatial coordinates representation"
              fill
              sizes="(max-width: 1024px) 100vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Mobile Stage 5: Technical Highlights */}
        <div className="mobile-stage space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-widest text-accent uppercase font-mono">
              05 Highlights
            </span>
            <h3 className="text-2xl font-bold font-display text-white">
              Technical Highlights
            </h3>
            <p className="text-secondary text-xs leading-relaxed">
              A responsive operations dashboard tracking total yard capacity, stack height distributions, and type metrics. It leverages custom event listeners to ensure lag-free telemetry reporting and server synchronization.
            </p>
          </div>
          <div className="w-full h-[220px] relative rounded-xl overflow-hidden border border-white/10 shadow-glass">
            <Image
              src="/images/technical-summary.png"
              alt="Operations Analytics Dashboard tracking log metrics"
              fill
              sizes="(max-width: 1024px) 100vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="https://portmanagementsystem.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full text-xs font-semibold tracking-wide bg-white text-black hover:bg-white/90 transition-colors shadow-premium"
            >
              View Live Demo
              <HiArrowUpRight className="w-3.5 h-3.5" />
            </a>
            
            <a
              href="https://github.com/Rawnit24"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full text-xs font-semibold tracking-wide border border-white/10 text-white hover:bg-white/5 transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5" />
              GitHub
            </a>
          </div>
        </div>

      </div>

    </section>
  )
}
