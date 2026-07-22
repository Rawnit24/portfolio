'use client'

import { useRef, useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  HiArrowDownTray,
  HiClipboard,
  HiCheck,
  HiArrowUpRight,
  HiArrowUp,
} from 'react-icons/hi2'
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa6'

gsap.registerPlugin(ScrollTrigger)

interface ContactMethod {
  id: string
  label: string
  value: string
  icon: any
  href?: string
  copyable?: boolean
}

const contactMethods: ContactMethod[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'ronitdas34@gmail.com',
    icon: FaEnvelope,
    copyable: true,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+91 74284 66755',
    icon: FaPhone,
    copyable: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ronit-das-63679830b',
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/ronit-das-63679830b/',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Rawnit24',
    icon: FaGithub,
    href: 'https://github.com/Rawnit24',
  },
]

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [showScrollTop, setShowScrollTop] = useState(false)

  // Track window scroll threshold to toggle Back-to-Top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Copy helper
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    })
  }

  // Back to top scroll handler
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // GSAP scroll reveals
  useGSAP(() => {
    // Left column text elements fade reveal (play once on trigger instead of scrubbing)
    gsap.fromTo('.contact-text-animate', 
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Right column cards reveal (play once on trigger instead of scrubbing)
    gsap.fromTo('.contact-card-animate', 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, { scope: containerRef })

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full bg-black pt-32 md:pt-48 pb-16 px-6 overflow-hidden border-b border-white/5 contact-trigger"
    >
      {/* Subtle ambient backdrop light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] max-w-[900px] max-h-[900px] rounded-full bg-accent/3 blur-[160px] pointer-events-none z-0" />

      <div className="container-premium relative z-10 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start mb-24">
          
          {/* LEFT COLUMN: Factual Context Copy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="contact-text-animate inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase font-mono">
              07 Contact
            </span>
            <h2 className="contact-text-animate text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
              Let's Build Something Meaningful.
            </h2>
            <div className="contact-text-animate space-y-4 text-secondary text-sm sm:text-base leading-relaxed font-sans">
              <p>
                If you are looking for support with graphics programming, AI systems evaluation, game development, or general software engineering, I am open to discussing new internship roles or collaborative opportunities.
              </p>
              <p>
                Please reach out directly using any of the methods listed here. I strive to respond promptly to all professional inquiries.
              </p>
            </div>

            {/* CTAs */}
            <div className="contact-text-animate flex flex-col sm:flex-row gap-4 pt-6">
              <a
                href="/resume.pdf"
                download
                className="group flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white text-black hover:bg-white/95 transition-all duration-300 shadow-premium active:scale-95 focus-visible:ring-2 focus-visible:ring-accent outline-none"
                aria-label="Download Resume PDF file"
              >
                <HiArrowDownTray className="w-4.5 h-4.5" />
                Download Resume
              </a>
              <button
                onClick={() => handleCopy('ronitdas34@gmail.com', 'email-btn')}
                className="flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase border border-white/10 text-white hover:bg-white/5 transition-all duration-300 backdrop-blur-sm active:scale-95 focus-visible:ring-2 focus-visible:ring-accent outline-none"
                aria-label="Copy Email address to clipboard"
              >
                {copiedId === 'email-btn' ? (
                  <>
                    <HiCheck className="w-4.5 h-4.5 text-accent" />
                    Copied!
                  </>
                ) : (
                  <>
                    <HiClipboard className="w-4.5 h-4.5" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Premium Contact Methods */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4 w-full">
            {contactMethods.map((method) => {
              const Icon = method.icon
              const isCopy = method.copyable
              return (
                <div
                  key={method.id}
                  className="contact-card-animate group flex items-center justify-between p-5 rounded-2xl glassmorphism border border-white/5 hover:border-accent/10 bg-white/[0.01] hover:bg-white/[0.02] shadow-glass transition-all duration-300"
                >
                  <div className="flex items-center gap-4 text-left">
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-secondary group-hover:text-accent transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-secondary/40 uppercase">
                        {method.label}
                      </span>
                      <p className="text-sm sm:text-base font-semibold font-display text-white mt-0.5 select-all">
                        {method.value}
                      </p>
                    </div>
                  </div>

                  {/* Action trigger button */}
                  {isCopy ? (
                    <button
                      onClick={() => handleCopy(method.value, method.id)}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-secondary hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-accent outline-none"
                      aria-label={`Copy ${method.label} to clipboard`}
                    >
                      {copiedId === method.id ? (
                        <HiCheck className="w-4.5 h-4.5 text-accent" />
                      ) : (
                        <HiClipboard className="w-4.5 h-4.5" />
                      )}
                    </button>
                  ) : (
                    <a
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-secondary hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-accent outline-none"
                      aria-label={`Visit my ${method.label} profile`}
                    >
                      <HiArrowUpRight className="w-4.5 h-4.5" />
                    </a>
                  )}
                </div>
              )
            })}
          </div>

        </div>

        {/* ----------------- PREMIUM FOOTER ----------------- */}
        <div className="pt-16 border-t border-white/5 mt-20 text-center space-y-12">
          
          {/* Closing Statement */}
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-lg sm:text-xl font-bold font-display text-white leading-relaxed">
              Designing real-time digital twins, optimizing simulation engines, and structuring predictive AI datasets.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex justify-center items-center gap-6">
            <a
              href="https://www.linkedin.com/in/ronit-das-63679830b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary/50 hover:text-accent transition-colors duration-300 p-2 focus-visible:ring-2 focus-visible:ring-accent outline-none rounded-lg"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/Rawnit24"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary/50 hover:text-accent transition-colors duration-300 p-2 focus-visible:ring-2 focus-visible:ring-accent outline-none rounded-lg"
              aria-label="GitHub"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="mailto:ronitdas34@gmail.com"
              className="text-secondary/50 hover:text-accent transition-colors duration-300 p-2 focus-visible:ring-2 focus-visible:ring-accent outline-none rounded-lg"
              aria-label="Email"
            >
              <FaEnvelope className="w-5 h-5" />
            </a>
          </div>

          {/* Bottom Copyright Meta */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono tracking-widest text-secondary/30">
            <span>© {new Date().getFullYear()} RONIT DAS. ALL RIGHTS RESERVED.</span>
            <span>BUILT WITH NEXT.JS &amp; GSAP</span>
          </div>

        </div>
      </div>

      {/* ----------------- BACK-TO-TOP BUTTON ----------------- */}
      <div
        className={`fixed bottom-8 right-8 z-[90] transition-all duration-500 ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          onClick={handleScrollTop}
          className="p-3.5 rounded-full bg-white text-black hover:bg-white/95 border border-white/10 shadow-premium transition-all duration-300 hover:-translate-y-1 active:scale-90 focus-visible:ring-2 focus-visible:ring-accent outline-none"
          aria-label="Scroll back to top of the page"
        >
          <HiArrowUp className="w-5 h-5" />
        </button>
      </div>

    </section>
  )
}
