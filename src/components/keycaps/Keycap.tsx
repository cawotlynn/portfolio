import { animate, m, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { useEffect } from 'react'
import { bodyPaths, dishPath, KEY_HEIGHT, shadowPath, topMatrix, topPath, type Box } from './geometry'

const INK = '#3a1428'

const tones = {
  cream: { top: '#fffaf0', dish: '#fff4e4', right: '#f3dcc0', front: '#dcb994', label: INK },
  plum: { top: '#5f2145', dish: '#6f2b53', right: '#471634', front: '#2f0c22', label: '#fff3e4' },
  peach: { top: '#ffcfae', dish: '#ffdabf', right: '#f0a983', front: '#d08462', label: '#5a1b37' },
  terracotta: { top: '#cf6244', dish: '#da7357', right: '#a84730', front: '#7d2f20', label: '#fff6ec' },
  apricot: { top: '#ffe0a8', dish: '#ffe9c0', right: '#f2bf76', front: '#d79a4c', label: '#5a1b37' },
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
    <m.g style={{ y: bob }} stroke={INK} strokeWidth={1.6} strokeLinejoin="round">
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
