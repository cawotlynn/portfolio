import { m, motionValue, useAnimationFrame, useInView, useReducedMotion, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { bodyPaths, topMatrix, topPath } from './geometry'
import Keycap, { KeyShadow, type KeyData } from './Keycap'

// Back row first, so nearer keys are painted over the ones behind them.
const KEYS: KeyData[] = [
  { label: 'H', tone: 'plum', x: 0.95, y: 0, w: 1, d: 1 },
  { label: 'I', tone: 'cream', x: 2.05, y: 0, w: 1, d: 1 },
  { label: 'I', tone: 'apricot', x: 0.45, y: 1.12, w: 1, d: 1 },
  { label: '’', tone: 'terracotta', x: 1.55, y: 1.12, w: 0.66, d: 1 },
  { label: 'M', tone: 'peach', x: 2.31, y: 1.12, w: 1.12, d: 1 },
  { label: 'L', tone: 'peach', x: 0, y: 2.24, w: 1, d: 1 },
  { label: 'Y', tone: 'plum', x: 1.1, y: 2.24, w: 1, d: 1 },
  { label: 'N', tone: 'apricot', x: 2.2, y: 2.24, w: 1, d: 1 },
  { label: 'N', tone: 'cream', x: 3.3, y: 2.24, w: 1, d: 1 },
]
const TILE = { x: 3.3, y: -0.12, w: 0.78, d: 0.7 }
const LIFT = 30

const distance = (a: KeyData, b: KeyData) => Math.hypot(a.x + a.w / 2 - b.x - b.w / 2, a.y - b.y)

/** Keycaps spelling "HI I'M LYNN". Hover, slide, tap, or type the letters on a real keyboard. */
export default function KeycapCluster() {
  const ref = useRef<SVGSVGElement>(null)
  const settle = useRef<number>(undefined)
  const inView = useInView(ref)
  const reduceMotion = useReducedMotion()
  const [wave, setWave] = useState({ from: 0, up: false })
  const [pressed, setPressed] = useState<number[]>([])
  const [bobs] = useState<MotionValue<number>[]>(() => Array.from({ length: KEYS.length + 2 }, () => motionValue(0)))

  useAnimationFrame((time) => {
    if (!inView || reduceMotion) return
    bobs.forEach((bob, i) => bob.set(Math.sin(time / 950 + i * 0.75) * (i < KEYS.length ? 2.4 : 5)))
  })

  // Typing H, I, M, L, Y, N or ' presses the matching keys while the keycaps are on screen.
  useEffect(() => {
    if (!inView) return
    const down = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return
      const typed = e.key.toUpperCase().replace("'", '’')
      const keys = KEYS.flatMap(({ label }, i) => (label === typed ? [i] : []))
      if (keys.length) setPressed(keys)
    }
    const up = () => setPressed([])
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', up)
    }
  }, [inView])

  // Looked up by position, because a sliding finger keeps reporting the key it started on.
  const keyAt = (e: PointerEvent) => {
    const index = document.elementFromPoint(e.clientX, e.clientY)?.getAttribute('data-key')
    return index == null ? null : Number(index)
  }
  const follow = (e: PointerEvent) => {
    const key = keyAt(e)
    if (key === null) return
    clearTimeout(settle.current)
    setWave((w) => (w.up && w.from === key ? w : { from: key, up: true }))
  }
  const lower = () => {
    setPressed([])
    setWave((w) => ({ ...w, up: false }))
  }

  const states = KEYS.map((key, i) => {
    const d = distance(key, KEYS[wave.from])
    return {
      lift: wave.up ? LIFT * Math.exp(-((d / 1.25) ** 2)) : 0,
      delay: d * 0.05,
      pressed: pressed.includes(i),
    }
  })

  return (
    <svg
      ref={ref}
      viewBox="-134 -72 492 474"
      role="img"
      aria-label="Keyboard keys spelling: Hi, I'm Lynn"
      className="block h-auto w-full touch-pan-y overflow-visible select-none"
      onPointerMove={follow}
      onPointerLeave={(e) => e.pointerType === 'mouse' && lower()}
      onPointerDown={(e) => {
        follow(e)
        const key = keyAt(e)
        if (key !== null) setPressed([key])
      }}
      onPointerUp={(e) => {
        setPressed([])
        // A finger has no hover, so let the ripple show before the keys settle.
        if (e.pointerType !== 'mouse') settle.current = window.setTimeout(lower, 450)
      }}
      onPointerCancel={lower}
    >
      {KEYS.map((key, i) => (
        <KeyShadow key={i} data={key} {...states[i]} />
      ))}

      <m.g style={{ y: bobs[KEYS.length] }}>
        <CodeTile />
      </m.g>

      {KEYS.map((key, i) => (
        <Keycap key={i} data={key} {...states[i]} bob={bobs[i]} />
      ))}

      <m.g style={{ y: bobs[KEYS.length + 1] }}>
        <Sparkle x={-62} y={72} size={25} />
        <Sparkle x={-26} y={28} size={12} />
      </m.g>

      {/* Still, invisible targets: a key that lifts away from the cursor must not lose its hover. */}
      {KEYS.map((key, i) => (
        <path key={i} data-key={i} d={bodyPaths(key, 0).body} fill="transparent" className="cursor-pointer" />
      ))}
    </svg>
  )
}

function CodeTile() {
  const paths = bodyPaths(TILE, 0, 13)
  return (
    <g stroke="#3a1428" strokeWidth={1.4} strokeLinejoin="round">
      <path d={paths.body} fill="#cf6244" />
      <path d={topPath(TILE, 13)} fill="#fffaf0" />
      <path
        transform={topMatrix(TILE, 13)}
        d="M-9 -6L-15 0L-9 6M9 -6L15 0L9 6M3 -8L-3 8"
        fill="none"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </g>
  )
}

function Sparkle({ x, y, size }: { x: number; y: number; size: number }) {
  const [r, q] = [size, size * 0.2]
  const star = `M0 ${-r}Q${q} ${-q} ${r} 0Q${q} ${q} 0 ${r}Q${-q} ${q} ${-r} 0Q${-q} ${-q} 0 ${-r}Z`
  return (
    <g transform={`translate(${x} ${y}) rotate(12)`} stroke="#3a1428" strokeWidth={1.4} strokeLinejoin="round">
      <path d={star} transform={`translate(${size * 0.14} ${size * 0.2})`} fill="#cf6244" />
      <path d={star} fill="#ffe0a8" />
    </g>
  )
}
