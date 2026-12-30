import { domAnimation, LazyMotion } from 'framer-motion'
import { useState } from 'react'
import AboutPanel from './components/AboutPanel'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Ticker from './components/Ticker'
import Timeline from './components/Timeline'

export default function App() {
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <LazyMotion features={domAnimation} strict>
      <Nav onOpenAbout={() => setAboutOpen(true)} />
      <main>
        <Hero onOpenAbout={() => setAboutOpen(true)} />
        <Ticker />
        <Projects />
        <Timeline />
        <Skills />
      </main>
      <Contact />
      <AboutPanel open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </LazyMotion>
  )
}
