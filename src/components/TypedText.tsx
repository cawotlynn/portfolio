import { useInView, useReducedMotion } from 'framer-motion'
import { Fragment, useEffect, useRef, useState } from 'react'

type Segment = { text: string; className?: string }
type Props = { segments: Segment[]; speed?: number; delay?: number }

/**
 * Types its text out once, the first time it is on screen.
 *
 * The full text is always in the page, transparent, so the layout never shifts
 * and screen readers get it whole. The typed part is drawn on top. Nothing is
 * masked, so the long swashes of Pinyon Script are never cut off.
 */
export default function TypedText({ segments, speed = 75, delay = 150 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const total = segments.reduce((sum, { text }) => sum + text.length, 0)
  const [typed, setTyped] = useState(0)
  const [caret, setCaret] = useState<'typing' | 'fading'>('typing')
  const [ready, setReady] = useState(false)
  const count = reduceMotion ? total : typed

  // Wait for the fonts, so the first letters are never typed in a fallback face.
  useEffect(() => {
    document.fonts.ready.then(() => setReady(true))
  }, [])

  useEffect(() => {
    if (!inView || !ready || reduceMotion) return
    if (typed < total) {
      const timer = setTimeout(() => setTyped(typed + 1), typed === 0 ? delay : speed)
      return () => clearTimeout(timer)
    }
    const timer = setTimeout(() => setCaret('fading'), 1000)
    return () => clearTimeout(timer)
  }, [inView, ready, reduceMotion, typed, total, speed, delay])

  let start = 0
  return (
    <span ref={ref}>
      {segments.map(({ text, className = '' }, i) => {
        const shown = Math.max(0, Math.min(text.length, count - start))
        const complete = shown === text.length
        const hasCaret = !reduceMotion && count >= start && (count < start + text.length || i === segments.length - 1)
        start += text.length
        return (
          <Fragment key={text}>
            {i > 0 && ' '}
            <span className={`relative inline-block whitespace-pre ${className}`}>
              <span className={complete ? '' : 'opacity-0'}>{text}</span>
              <span aria-hidden className="pointer-events-none absolute top-0 left-0 select-none">
                <span className={complete ? 'opacity-0' : ''}>{text.slice(0, shown)}</span>
                {hasCaret && inView && <span className="caret" data-state={caret} />}
              </span>
            </span>
          </Fragment>
        )
      })}
    </span>
  )
}
