'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface EducationEntry {
  degree: string
  major: string
  specialization?: string
  institution: string
  period: string
}

const educationData: EducationEntry[] = [
  {
    degree: 'Bachelor of Technology',
    major: 'Computer Science Engineering',
    specialization: 'Gaming Technology',
    institution: 'SRM Institute of Science & Technology',
    period: '2023 – 2027',
  },
  {
    degree: 'Senior Secondary (CBSE)',
    major: 'Physics, Chemistry, Mathematics',
    institution: 'Maxfort School',
    period: '2023',
  },
  {
    degree: 'Secondary Education (CBSE)',
    major: 'General Curriculum',
    institution: 'Maxfort School',
    period: '2021',
  },
]

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo('.education-card-animate', 
      { opacity: 0, scale: 0.96, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.education-cards-trigger',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, { scope: containerRef })

  return (
    <section
      id="education"
      ref={containerRef}
      className="relative w-full bg-black py-32 md:py-48 px-6 overflow-hidden border-b border-white/5"
    >
      <div className="container-premium relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-24 md:mb-28 space-y-4">
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase font-mono">
            06 Academy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
            Education History
          </h2>
          <p className="text-secondary text-sm sm:text-base leading-relaxed font-sans">
            My academic progression, standard board evaluations, and engineering specialization details.
          </p>
        </div>

        {/* Responsive Layout (Desktop: Horizontal 3-Col, Tablet/Mobile: Stacks) */}
        <div className="education-cards-trigger grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="education-card-animate group rounded-2xl p-6 md:p-8 glassmorphism border border-white/5 hover:border-accent/20 bg-white/[0.01] hover:bg-white/[0.02] shadow-glass hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between h-full min-h-[220px] sm:min-h-[250px] md:min-h-[285px]"
            >
              <div className="space-y-4">
                {/* Meta Period Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-accent font-bold">
                    {edu.period}
                  </span>
                  <span className="text-[9px] font-mono tracking-widest text-secondary/40 uppercase">
                    Degree
                  </span>
                </div>

                {/* Typography hierarchy placing emphasis on degree details first */}
                <div className="space-y-2 text-left">
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-accent transition-colors duration-300 leading-tight">
                    {edu.degree}
                  </h3>
                  
                  <div className="text-xs sm:text-sm text-secondary/80 font-sans leading-relaxed space-y-1">
                    <p className="font-semibold text-white/90">
                      {edu.major}
                    </p>
                    {edu.specialization && (
                      <p className="text-white/70">
                        Specialization: <span className="text-accent font-medium">{edu.specialization}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Institution Issuer */}
                <div className="text-left text-xs font-medium text-secondary/60 font-sans">
                  {edu.institution}
                </div>
              </div>

              {/* Action indicator tag */}
              <div className="text-left">
                <div className="w-1.5 h-1.5 rounded-full bg-accent/40 group-hover:bg-accent transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
