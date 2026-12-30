import { useInView, useReducedMotion } from 'framer-motion'
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { skillGroups, skills } from '../data/skills'
import SectionLabel from './SectionLabel'

// Three.js is a separate download, fetched only when the section is close and the globe can run.
const SkillsGlobe = lazy(() => import('./SkillsGlobe'))

/** What is highlighted, and whether the globe should turn to face it. */
export type Highlight = { name: string; turn: boolean } | null

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const near = useInView(ref, { once: true, margin: '600px' })
  const visible = useInView(ref)
  const tabVisible = useTabVisible()
  const reduceMotion = useReducedMotion()
  const [failed, setFailed] = useState(() => !hasWebGL())
  const [highlight, setHighlight] = useState<Highlight>(null)

  const showGlobe = !reduceMotion && !failed
  const current = skills.find((skill) => skill.name === highlight?.name)

  return (
    <section ref={ref} id="skills" className="band">
      <div className="page py-12 lg:py-16">
        <SectionLabel number="03">Toolkit</SectionLabel>
        <div
          className={
            showGlobe ? 'grid gap-x-12 md:grid-cols-[1fr_1.35fr] md:grid-rows-[1fr_auto_auto_1fr]' : 'grid gap-y-10'
          }
        >
          <h2 className={`leading-none ${showGlobe ? 'md:row-start-2' : ''}`}>
            <span className="heading-serif">Skills and</span>
            <span className="heading-script -ml-[0.06em]"> tools</span>
          </h2>

          {showGlobe ? (
            <>
              {/* On phones the globe runs edge to edge, to give the tiles as much room as possible. */}
              <div className="-mx-[clamp(1.25rem,5vw,4rem)] md:col-start-2 md:row-span-full md:mx-0 md:self-center">
                <div className="aspect-square sm:aspect-[1.12]" aria-hidden>
                  {near && (
                    <ErrorBoundary onError={() => setFailed(true)}>
                      <Suspense fallback={null}>
                        <SkillsGlobe running={visible && tabVisible} highlight={highlight} onHighlight={setHighlight} />
                      </Suspense>
                    </ErrorBoundary>
                  )}
                </div>
                {/* Tall enough for the longest caption, so the page doesn't move when one appears. */}
                <p aria-live="polite" className="mt-1 min-h-18 px-6 text-center text-balance sm:min-h-12 md:px-0">
                  {current ? (
                    <>
                      <span className="font-medium text-maroon">{current.name}</span> — {current.note}
                    </>
                  ) : (
                    <span className="text-ink-soft">
                      <span className="pointer-coarse:hidden">Point at a skill to see where I've used it.</span>
                      <span className="hidden pointer-coarse:inline">Drag to spin, tap a skill for details.</span>
                    </span>
                  )}
                </p>
              </div>
              <SkillList highlight={highlight} onHighlight={setHighlight} />
            </>
          ) : (
            <SkillGrid />
          )}
        </div>
      </div>
    </section>
  )
}

type SkillListProps = { highlight: Highlight; onHighlight: (highlight: Highlight) => void }

/** The same skills as text. Pointing at, tapping or tabbing to one turns the globe to it. */
function SkillList({ highlight, onHighlight }: SkillListProps) {
  return (
    <div className="mt-4 space-y-6 md:row-start-3 md:mt-8">
      {skillGroups.map((group) => (
        <div key={group.title} className="border-t border-ink/20 pt-4">
          <h3 className="text-sm text-ink-soft">{group.title}</h3>
          <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-0.5">
            {group.skills.map(({ name }) => {
              const show = () => onHighlight({ name, turn: true })
              return (
                <li key={name}>
                  <button
                    type="button"
                    onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
                    onPointerLeave={(e) => e.pointerType === 'mouse' && onHighlight(null)}
                    onFocus={show}
                    onBlur={() => onHighlight(null)}
                    onClick={show}
                    className={`cursor-pointer py-1 font-serif text-xl transition-colors lg:text-[1.375rem] ${
                      highlight?.name === name ? 'text-maroon' : ''
                    }`}
                  >
                    {name}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** Shown instead of the globe with reduced motion, or without WebGL. */
function SkillGrid() {
  return (
    <div className="space-y-9">
      {skillGroups.map((group) => (
        <div key={group.title}>
          <h3 className="text-sm text-ink-soft">{group.title}</h3>
          <ul className="mt-2 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {group.skills.map(({ name, note }) => (
              <li key={name} className="border-t border-ink/20 py-3">
                <span className="font-serif text-xl">{name}</span>
                <span className="block text-[0.9375rem] text-ink-soft">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function hasWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

function useTabVisible() {
  const [visible, setVisible] = useState(() => !document.hidden)
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  return visible
}

/** If WebGL is missing or the globe fails to load, the static grid takes over. */
class ErrorBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
