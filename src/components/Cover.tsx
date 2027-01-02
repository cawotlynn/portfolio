import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { ChevronDownIcon } from './icons'
import Landscape from './Landscape'
import TypedText from './TypedText'

/** Full-screen sunset with the name over it. It sits behind the nav, which is see-through up here. */
export default function Cover() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 90])
  const opacity = useTransform(scrollYProgress, [0.25, 0.65], [1, 0])

  return (
    <header ref={ref} className="relative -mt-16 h-svh">
      <Landscape />
      <m.div
        style={reduceMotion ? undefined : { y, opacity }}
        className="relative px-4 pt-[max(4.25rem,14svh)] text-center"
      >
        {/* The left padding balances the letter spacing after the last letter. */}
        <p className="pl-[0.25em] text-[clamp(0.75rem,1vw,0.85rem)] font-medium tracking-[0.25em] text-accent uppercase">
          {profile.welcome}
        </p>
        <h1 className="mt-3 font-script text-[min(13vw,clamp(2.8rem,5vw,4.5rem))] leading-[1.1] whitespace-nowrap text-accent">
          <TypedText segments={[{ text: profile.name }]} speed={95} delay={450} />
        </h1>
        {/* Same style as the line above. It is longer, so on phones it is spaced less to stay on one line. */}
        <p className="mt-3 text-[clamp(0.6875rem,3.2vw,0.75rem)] font-medium tracking-[0.1em] whitespace-nowrap text-accent uppercase sm:pl-[0.25em] sm:text-[clamp(0.75rem,1vw,0.85rem)] sm:tracking-[0.25em]">
          {profile.tagline}
        </p>
      </m.div>
      {/* The hills are dark at any time of day, so this keeps one colour. */}
      <a
        href="#intro"
        className="absolute bottom-[max(1rem,2.5svh)] left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 px-4 py-1 text-sm text-[#ffe9cf]"
      >
        {/* On short screens the word would land on the lake. */}
        <span className="[@media(max-height:42rem)]:sr-only">Scroll</span>
        <span className="scroll-cue">
          <ChevronDownIcon />
        </span>
      </a>
    </header>
  )
}
