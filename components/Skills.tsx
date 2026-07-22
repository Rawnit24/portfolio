'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  FaPython,
  FaJava,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFileExcel,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaBrain,
  FaTerminal,
  FaNetworkWired,
  FaChartBar,
  FaFileLines,
  FaSliders,
  FaClone,
  FaCube,
  FaGaugeHigh,
  FaChartPie,
} from 'react-icons/fa6'
import {
  SiC,
  SiCplusplus,
  SiNextdotjs,
  SiThreedotjs,
  SiJavascript,
  SiTypescript,
  SiUnity,
  SiUnrealengine,
  SiBlender,
  SiGooglesheets,
  SiRoblox,
  SiVercel,
  SiTailwindcss,
} from 'react-icons/si'
import { TbBrandVscode } from 'react-icons/tb'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  {
    title: 'Programming Languages',
    desc: 'Core syntax and algorithmic logic compiled for low-level performance, game algorithms, and structured software pipelines.',
    skills: [
      { name: 'Python', icon: FaPython },
      { name: 'C++', icon: SiCplusplus },
      { name: 'C', icon: SiC },
      { name: 'Java', icon: FaJava },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'SQL', icon: FaDatabase },
    ],
  },
  {
    title: 'Graphics & 3D',
    desc: 'WebGL wrappers, custom rendering pipelines, geometry creation tools, and spatial simulator architectures.',
    skills: [
      { name: 'Three.js', icon: SiThreedotjs },
      { name: 'WebGL', icon: FaCube },
      { name: 'Unity', icon: SiUnity },
      { name: 'Unreal Engine', icon: SiUnrealengine },
      { name: 'Roblox Studio', icon: SiRoblox },
      { name: 'Blender', icon: SiBlender },
    ],
  },
  {
    title: 'Web Development',
    desc: 'Reactive user interface layers, production deployment scripts, static site generators, and data charting panels.',
    skills: [
      { name: 'React', icon: FaReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'GSAP', icon: FaGaugeHigh },
      { name: 'Chart.js', icon: FaChartPie },
    ],
  },
  {
    title: 'AI & Data Systems',
    desc: 'Evaluations of LLM outputs, structural processing pipelines, metrics reporting, and digital twin organization models.',
    skills: [
      { name: 'AI Systems', icon: FaBrain },
      { name: 'Prompt Eng.', icon: FaTerminal },
      { name: 'Structured Data', icon: FaNetworkWired },
      { name: 'Data Analysis', icon: FaChartBar },
      { name: 'Tech Doc', icon: FaFileLines },
      { name: 'Optimization', icon: FaSliders },
      { name: 'Digital Twins', icon: FaClone },
    ],
  },
  {
    title: 'Tools & Platforms',
    desc: 'Version control mechanisms, cloud hosting infrastructure, data calculations, and development IDE environments.',
    skills: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'VS Code', icon: TbBrandVscode },
      { name: 'Excel', icon: FaFileExcel },
      { name: 'Google Sheets', icon: SiGooglesheets },
      { name: 'Vercel', icon: SiVercel },
    ],
  },
]

const competencies = [
  'Data Structures & Algorithms',
  'Problem Solving',
  'Graphics Programming',
  'Real-time Rendering',
  'Interactive Simulations',
  'AI Systems',
  'Software Testing',
  'Technical Documentation',
  'Workflow Optimization',
  'Performance Optimization',
  '3D Application Development',
  'Object-Oriented Programming',
]

const exploring = [
  'OpenGL',
  'GLSL',
  'CUDA',
  'GPU Programming',
  'Computer Graphics',
]

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Stagger reveal categories cards (using fromTo to prevent React 18 double-call state lockouts)
    gsap.fromTo('.skills-card-animate', 
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-cards-trigger',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Stagger reveal competencies tags (using fromTo to prevent React 18 double-call state lockouts)
    gsap.fromTo('.skills-tag-animate', 
      { opacity: 0, y: 20, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.skills-tags-trigger',
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Reveal the Currently Exploring subsection (using fromTo to prevent React 18 double-call state lockouts)
    gsap.fromTo('.skills-explore-animate', 
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.skills-explore-trigger',
          start: 'top 92%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, { scope: containerRef })

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative w-full bg-black py-24 md:py-32 px-6 overflow-hidden border-b border-white/5 animate-fade-in"
    >
      {/* Decorative backdrop mesh glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] max-w-[900px] max-h-[900px] rounded-full bg-accent/3 blur-[150px] pointer-events-none z-0" />

      <div className="container-premium relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24 md:mb-28 space-y-4">
          <span className="inline-block text-xs font-semibold tracking-[0.3em] text-accent uppercase font-mono">
            04 Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
            Skills &amp; Capabilities
          </h2>
          <p className="text-secondary text-sm leading-relaxed font-sans max-w-xl mx-auto">
            The core technologies, frameworks, and engineering disciplines I leverage to develop AI pipelines, interactive simulations, and real-time WebGL applications.
          </p>
        </div>

        {/* 5-Column Responsive Card Grid - modified columns for better width distribution */}
        <div className="skills-cards-trigger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 xl:gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="skills-card-animate group rounded-2xl p-6 border border-white/5 hover:border-accent/20 bg-white/[0.01] hover:bg-white/[0.02] transition-all duration-500 hover:-translate-y-1.5 shadow-glass flex flex-col justify-between h-full min-h-[350px] sm:min-h-[360px] md:min-h-[380px] xl:min-h-[410px]"
            >
              <div className="flex-1 flex flex-col">
                {/* Card Title */}
                <h3 className="text-base font-bold font-display text-white mb-3 leading-tight group-hover:text-accent transition-colors duration-300">
                  {cat.title}
                </h3>
                {/* Card Description */}
                <p className="text-secondary/70 text-xs leading-relaxed mb-6 font-sans flex-1">
                  {cat.desc}
                </p>
              </div>

              {/* Icons Grid (Tree-shaken React Icons) - aligned using mt-auto */}
              <div className="grid grid-cols-4 gap-3 pt-5 border-t border-white/5 mt-auto">
                {cat.skills.map((skill, sIdx) => {
                  const Icon = skill.icon
                  return (
                    <div
                      key={sIdx}
                      className="group/icon flex flex-col items-center justify-center p-2 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/20 transition-all duration-300 relative"
                      title={skill.name}
                    >
                      <Icon className="w-4 h-4 text-secondary/80 group-hover/icon:text-white group-hover/icon:scale-110 transition-all duration-300" />
                      {/* Hover text indicator tooltips */}
                      <span className="absolute bottom-full mb-1 opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300 bg-black/90 text-white text-[9px] font-mono py-0.5 px-1.5 rounded border border-white/15 pointer-events-none whitespace-nowrap z-20">
                        {skill.name}
                      </span>
                    </div>
                  )
                })}
              </div>

            </div>
          ))}
        </div>

        {/* Core Competencies Tags Panel */}
        <div className="skills-tags-trigger mt-24 text-center">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-secondary/50 uppercase font-mono mb-8">
            Core Engineering Competencies
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {competencies.map((comp, idx) => (
              <span
                key={idx}
                className="skills-tag-animate px-4 py-2 rounded-full text-xs font-semibold tracking-wide bg-white/[0.02] border border-white/5 text-white/90 hover:text-white hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 shadow-inner"
              >
                {comp}
              </span>
            ))}
          </div>
        </div>

        {/* Currently Exploring Subsection (Visually distinguished with dashed layout) */}
        <div className="skills-explore-trigger mt-20 pt-16 border-t border-white/5 text-center">
          <div className="skills-explore-animate max-w-3xl mx-auto space-y-6">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-secondary/50 uppercase font-mono">
              Currently Exploring
            </h3>
            <p className="text-secondary/70 text-xs font-sans max-w-md mx-auto leading-relaxed">
              Active learning areas, spatial graphics programming APIs, and compute shaders I am currently researching.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5 pt-2">
              {exploring.map((exp, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-xl border border-dashed border-white/10 bg-white/[0.005] text-secondary/70 text-xs font-mono tracking-wider hover:text-accent hover:border-accent/40 hover:bg-accent/[0.02] transition-all duration-300"
                >
                  {exp.toLowerCase()}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
