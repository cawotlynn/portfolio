import { m, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { tickerItems } from '../data/skills'

const SPEED = 55 // px per second
const COPIES = 4

/** Endless strip of skills. It eases to a stop under the mouse instead of freezing. */
export default function Ticker() {
  const ref = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const hovered = useRef(false)
  const speed = useRef(SPEED)
  const offset = useMotionValue(0)
  const x = useTransform(offset, (o) => -o)
  const inView = useInView(ref)
  const reduceMotion = useReducedMotion()

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !inView || !track.current) return
    const seconds = Math.min(delta, 50) / 1000
    speed.current += ((hovered.current ? 0 : SPEED) - speed.current) * Math.min(1, seconds * 5)
    offset.set((offset.get() + speed.current * seconds) % (track.current.scrollWidth / COPIES))
  })

  // Hidden from screen readers: the same skills are listed in the toolkit section.
  return (
    <div
      ref={ref}
      aria-hidden
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
      className="relative z-10 overflow-hidden border-y border-ink/10 bg-glass py-4 text-ink select-none lg:py-[1.125rem]"
    >
      <m.div ref={track} style={{ x }} className="flex w-max">
        {Array.from({ length: COPIES }, (_, copy) => (
          <div key={copy} className="flex">
            {tickerItems.map((item) => (
              <span
                key={item}
                className="flex items-center text-sm font-medium tracking-[0.16em] whitespace-nowrap uppercase"
              >
                {item}
                <span className="mx-7 size-1.5 rounded-full bg-accent/70" />
              </span>
            ))}
          </div>
        ))}
      </m.div>
    </div>
  )
}
