import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import FeaturedProject from '@/components/FeaturedProject'
import AboutMe from '@/components/AboutMe'
import Timeline from '@/components/Timeline'
import Skills from '@/components/Skills'
import Certifications from '@/components/Certifications'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import MeshGradient from '@/components/MeshGradient'

export default function Home() {
  return (
    <>
      {/* Premium ambient mesh background */}
      <MeshGradient />

      {/* Main sticky navigation header */}
      <Navbar />

      <main className="relative z-10 w-full">
        {/* Hero Section */}
        <Hero />

        {/* Featured Project horizontal scroll sections */}
        <FeaturedProject />

        {/* About Me section */}
        <AboutMe />

        {/* Experience Timeline section */}
        <Timeline />

        {/* Technical Skills section */}
        <Skills />

        {/* Certifications section */}
        <Certifications />

        {/* Education section */}
        <Education />

        {/* Contact & Footer section */}
        <Contact />
      </main>
    </>
  )
}
