import { domAnimation, LazyMotion } from 'framer-motion'
import { useState } from 'react'
import AboutPanel from './components/AboutPanel'
import Contact from './components/Contact'
import Cover from './components/Cover'
import Intro from './components/Intro'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Sky from './components/Sky'
import Ticker from './components/Ticker'
import Timeline from './components/Timeline'

export default function App() {
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <LazyMotion features={domAnimation} strict>
      <Sky />
      <Nav onOpenAbout={() => setAboutOpen(true)} />
      <main>
        <Cover />
        <Intro onOpenAbout={() => setAboutOpen(true)} />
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
