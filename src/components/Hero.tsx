import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { profile } from '../data/profile'
import KeycapCluster from './keycaps/KeycapCluster'
import TypedText from './TypedText'

type Props = { onOpenAbout: () => void }

export default function Hero({ onOpenAbout }: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // As the cover scrolls away the text and keycaps drift apart and fade.
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const keysY = useTransform(scrollYProgress, [0, 1], [0, 30])
  const opacity = useTransform(scrollYProgress, [0.35, 0.9], [1, 0])

  return (
    <header ref={ref} className="relative flex min-h-[min(100svh-7.5rem,100vw)] flex-col overflow-x-clip">
      <div className="page grid flex-1 items-center gap-x-6 gap-y-14 pt-10 pb-16 md:grid-cols-[minmax(0,1fr)_clamp(15rem,38vw,33rem)] md:pt-2 md:pb-14">
        <m.div style={reduceMotion ? undefined : { y: textY, opacity }}>
          <p className="font-serif text-[clamp(1.75rem,3vw,2.875rem)] leading-none">{profile.greeting}</p>
          <h1 className="mt-[0.12em] -ml-[0.04em] font-script text-[clamp(2.5rem,13.4vw,5.5rem)] leading-[1.1] whitespace-nowrap text-maroon md:text-[clamp(3.6rem,7.4vw,6.6rem)]">
            <TypedText segments={[{ text: profile.name }]} speed={95} delay={450} />
          </h1>

          <p className="mt-7 max-w-[44ch] text-lg leading-relaxed lg:text-[1.3125rem] text-ink-soft">{profile.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href={profile.resume} download className="btn btn-outline">
              Download Resume
            </a>
            <button type="button" onClick={onOpenAbout} className="link ml-1 cursor-pointer font-medium text-maroon">
              More about me →
            </button>
          </div>
        </m.div>

        <m.div style={reduceMotion ? undefined : { y: keysY, opacity }}>
          <div className="mx-auto w-full max-w-[23rem] md:max-w-none">
            <KeycapCluster />
            <p aria-hidden className="mt-5 text-center font-script text-2xl leading-none whitespace-nowrap text-maroon">
              slide across the keys<span className="pointer-coarse:hidden">, or type them</span>
            </p>
          </div>
        </m.div>
      </div>
    </header>
  )
}
