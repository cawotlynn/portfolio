import { useReducedMotion } from 'framer-motion'
import { useLayoutEffect } from 'react'

/** Where day turns to night, between the cover and the intro. The sky here suits dark and light text. */
const SUNDOWN = 0.235
/** The mid-toned part of the sky, where text goes to full contrast. */
const DUSK = [0.08, 0.59]
const SMOOTHING = 7 // higher follows the scroll more closely

type Stop = [scrollY: number, progress: number]

/**
 * Sunset progress for the middle of the screen. It is pinned to the sections rather than to the page
 * height, because the timeline is half the page and would otherwise use up most of the sunset.
 */
function measure(): Stop[] {
  const middle = window.innerHeight / 2
  const max = document.documentElement.scrollHeight - window.innerHeight
  const box = (id: string) => {
    const { top, height } = document.getElementById(id)!.getBoundingClientRect()
    const start = top + window.scrollY - middle
    return { start, centre: start + height / 2 }
  }
  const [intro, projects, timeline, skills] = ['intro', 'projects', 'timeline', 'skills'].map(box)
  const stops: Stop[] = [
    [0, 0],
    [intro.start, 0.2],
    [intro.centre, 0.3],
    [projects.start, 0.35],
    [projects.centre, 0.41],
    [timeline.start, 0.48],
    [timeline.centre, 0.65],
    [skills.start, 0.85],
    [Math.min(skills.centre, max), 1],
  ]
  // Keep positions increasing, even on very short or very tall screens.
  for (let i = 1; i < stops.length; i++) stops[i][0] = Math.max(stops[i][0], stops[i - 1][0] + 1)
  return stops
}

function progressAt(stops: Stop[], y: number) {
  const next = stops.findIndex(([stopY]) => stopY >= y)
  if (next === 0) return 0
  if (next < 0) return 1
  const [[y0, p0], [y1, p1]] = [stops[next - 1], stops[next]]
  return p0 + ((y - y0) / (y1 - y0)) * (p1 - p0)
}

/** Sets --progress (0 to 1) on every [data-progress] element, and data-sky and data-dusk on <html>. See the top of index.css. */
export function useSkyProgress() {
  const reduceMotion = useReducedMotion()

  useLayoutEffect(() => {
    const root = document.documentElement
    const scenes = document.querySelectorAll<HTMLElement>('[data-progress]')
    let stops = measure()
    let current = progressAt(stops, window.scrollY)
    let frame = 0
    let last = 0

    const paint = () => {
      scenes.forEach((scene) => scene.style.setProperty('--progress', current.toFixed(4)))
      const part = current < SUNDOWN ? 'day' : 'night'
      const dusk = String(current > DUSK[0] && current < DUSK[1])
      if (root.dataset.sky !== part) root.dataset.sky = part
      if (root.dataset.dusk !== dusk) root.dataset.dusk = dusk
    }
    const step = (now: number) => {
      const target = progressAt(stops, window.scrollY)
      const delta = last ? Math.min(now - last, 50) / 1000 : 1 / 60
      last = now
      current += (target - current) * (1 - Math.exp(-SMOOTHING * delta))
      const settled = Boolean(reduceMotion) || Math.abs(target - current) < 0.0005
      if (settled) current = target
      paint()
      frame = settled ? 0 : requestAnimationFrame(step)
      if (settled) last = 0
    }
    const follow = () => {
      frame ||= requestAnimationFrame(step)
    }
    const remeasure = () => {
      stops = measure()
      follow()
    }

    paint()
    window.addEventListener('scroll', follow, { passive: true })
    window.addEventListener('resize', remeasure)
    // The page also changes height when fonts load or the project list switches layout.
    const observer = new ResizeObserver(remeasure)
    observer.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', follow)
      window.removeEventListener('resize', remeasure)
      observer.disconnect()
    }
  }, [reduceMotion])
}
