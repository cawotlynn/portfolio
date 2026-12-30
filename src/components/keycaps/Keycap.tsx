import { animate, m, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { useEffect } from 'react'
import { bodyPaths, dishPath, KEY_HEIGHT, shadowPath, topMatrix, topPath, type Box } from './geometry'

const INK = '#1c1917'

const tones = {
  cream: { top: '#fffdf9', dish: '#faf7f2', right: '#eadfce', front: '#cdbca3', label: INK },
  maroon: { top: '#6e1b2a', dish: '#7c2435', right: '#541420', front: '#390b14', label: '#faf7f2' },
  blush: { top: '#f4e6e8', dish: '#f9eff0', right: '#dcb5b9', front: '#bf8b91', label: '#6e1b2a' },
  burgundy: { top: '#9c4b58', dish: '#a85a66', right: '#7c3642', front: '#592530', label: '#faf7f2' },
  butter: { top: '#f7f0dc', dish: '#fcf7e9', right: '#ecdcb4', front: '#d6c08d', label: '#6e1b2a' },
}

export type KeyData = Box & { label: string; tone: keyof typeof tones }

type Props = { data: KeyData; lift: number; delay: number; pressed: boolean; bob: MotionValue<number> }

/** One key. It springs to `lift`, or down into the board while `pressed`. */
export default function Keycap({ data, lift, delay, pressed, bob }: Props) {
  const tone = tones[data.tone]
  const z = useMotionValue(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const target = pressed ? -KEY_HEIGHT * 0.6 : lift
    if (reduceMotion) {
      z.set(target)
      return
    }
    const controls = animate(
      z,
      target,
      pressed
        ? { type: 'spring', stiffness: 1100, damping: 42 }
        : { type: 'spring', stiffness: 260, damping: 13, delay },
    )
    return () => controls.stop()
  }, [z, lift, delay, pressed, reduceMotion])

  const paths = useTransform(z, (value) => bodyPaths(data, value))
  const body = useTransform(paths, (p) => p.body)
  const right = useTransform(paths, (p) => p.right)
  const edge = useTransform(paths, (p) => p.edge)
  const topY = useTransform(z, (value) => -value)

  return (
    <m.g style={{ y: bob }} stroke={INK} strokeWidth={2.2} strokeLinejoin="round">
      <m.path d={body} fill={tone.front} />
      <m.path d={right} fill={tone.right} strokeWidth={0} />
      <m.path d={edge} fill="none" strokeOpacity={0.55} strokeWidth={1.4} />
      <m.path d={body} fill="none" />
      <m.g style={{ y: topY }}>
        <path d={topPath(data)} fill={tone.top} />
        <path d={dishPath(data)} fill={tone.dish} strokeWidth={0} />
        <text
          transform={topMatrix(data)}
          y={18}
          textAnchor="middle"
          fill={tone.label}
          stroke={tone.label}
          strokeWidth={1.3}
          className="font-serif text-[52px]"
        >
          {data.label}
        </text>
      </m.g>
    </m.g>
  )
}

/** Shadow on the desk. It slides out and deepens as the key rises. */
export function KeyShadow({ data, lift, delay, pressed }: Omit<Props, 'bob'>) {
  return (
    <m.path
      d={shadowPath(data)}
      fill={INK}
      initial={false}
      animate={
        pressed
          ? { x: 3, y: 3, opacity: 0.3 }
          : { x: 9 + lift * 0.55, y: 9 + lift * 0.5, opacity: lift > 4 ? 0.26 : 0.17 }
      }
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: pressed ? 0 : delay }}
    />
  )
}
