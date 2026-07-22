'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '4', label: 'Professional Internships', desc: 'Outlier, Tracalogic, ATG, Roku' },
  { value: 'AI & 3D', label: 'Systems Developed', desc: 'Digital twin simulations' },
  { value: 'Game', label: 'Game Development', desc: 'B.Tech CSE Specialization' },
  { value: 'React • Three.js • WebGL', label: 'Interactive 3D Applications', desc: 'Digital twin rendering' },
]

export default function AboutMe() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Fade in text elements on scroll (play once on trigger instead of scrubbing)
    gsap.fromTo('.about-text-animate', 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-text-trigger',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Staggered reveal of statistic cards on scroll (play once on trigger instead of scrubbing)
    gsap.fromTo('.about-card-animate', 
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-cards-trigger',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, { scope: containerRef })

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full bg-black py-24 md:py-32 px-6 overflow-hidden border-b border-white/5"
    >
      {/* Decorative subtle ambient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full bg-accent/3 blur-[140px] pointer-events-none z-0" />

      <div className="container-premium relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Bio & Text */}
        <div className="about-text-trigger lg:col-span-6 space-y-6 text-left">
          
          {/* Section label */}
          <span className="about-text-animate inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase font-mono">
            02 Background
          </span>

          {/* Large heading */}
          <h2 className="about-text-animate text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
            Bridging 3D Digital Twins and Advanced Web Engineering
          </h2>

          {/* Paragraphs */}
          <div className="about-text-animate space-y-4 text-secondary text-sm sm:text-base leading-relaxed font-sans">
            <p>
              I am a Computer Science undergraduate specializing in Gaming Technology at SRM Institute of Science &amp; Technology. My interests lie at the intersection of graphics programming, AI systems, game development, and interactive simulations.
            </p>
            <p>
              Through internships in AI systems, software development, and game testing, I have worked on industrial digital twins, structured data processing, and performance-focused software. I enjoy building systems that combine technical depth with intuitive user experiences.
            </p>
          </div>
        </div>

        {/* Right Column: Statistics Grid */}
        <div className="about-cards-trigger lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {stats.map((stat, idx) => {
            const isLongValue = stat.value.length > 8
            return (
              <div
                key={idx}
                className="about-card-animate group rounded-2xl p-6 glassmorphism border border-white/5 hover:border-white/15 bg-white/[0.01] hover:bg-white/[0.02] transition-all duration-500 hover:-translate-y-1 shadow-glass flex flex-col justify-between h-full min-h-[185px] sm:min-h-[205px]"
              >
                <div className="flex-1 flex flex-col">
                  <span
                    className={`${
                      isLongValue ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl'
                    } font-bold font-display tracking-tight text-white group-hover:text-accent transition-colors duration-300 block leading-tight`}
                  >
                    {stat.value}
                  </span>
                  <h3 className="text-xs font-semibold tracking-wide text-white uppercase font-sans mt-3 leading-snug">
                    {stat.label}
                  </h3>
                </div>
                <p className="text-[11px] font-mono tracking-wide text-secondary/70 mt-auto pt-4 border-t border-white/5">
                  {stat.desc}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
