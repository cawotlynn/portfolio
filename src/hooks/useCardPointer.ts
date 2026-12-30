import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useState, type PointerEvent } from 'react'

const MAX_TILT = 2.5 // degrees
const SPRING = { stiffness: 180, damping: 26 }

/** Hover state and tilt for a card. Mouse only; touch stays flat. */
export function useCardPointer() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(false)
  const rotateX = useSpring(useMotionValue(0), SPRING)
  const rotateY = useSpring(useMotionValue(0), SPRING)

  const handlers = {
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setActive(true)
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse' || reduceMotion) return
      const box = e.currentTarget.getBoundingClientRect()
      rotateX.set((0.5 - (e.clientY - box.top) / box.height) * 2 * MAX_TILT)
      rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 2 * MAX_TILT)
    },
    onPointerLeave: () => {
      setActive(false)
      rotateX.set(0)
      rotateY.set(0)
    },
    // Tabbing to a link inside the card also counts as "hovering" it.
    onFocus: () => setActive(true),
    onBlur: () => setActive(false),
  }

  return { active, handlers, style: { rotateX, rotateY, transformPerspective: 1100 } }
}
