import { m, useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef } from 'react'
import { projects, type Project } from '../data/projects'
import { useCardPointer } from '../hooks/useCardPointer'
import { CloseIcon } from './icons'
import ProjectLinks from './ProjectLinks'
import ProjectMedia from './ProjectMedia'
import TechStack from './TechStack'

type Props = {
  project: Project
  open: boolean
  onSelect: (project: Project) => void
  onClose: () => void
}

/**
 * Pop-up with more about one project, and a switcher for the others. Like the About panel, it is a
 * native modal <dialog>, so the browser handles Escape, keeps focus inside and returns it on close.
 */
export default function ProjectDialog({ project, open, onSelect, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const pressedBackdrop = useRef(false)
  const reduceMotion = useReducedMotion()

  // Each project starts at the top with focus on its title, both on opening and after a switch.
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (!open) {
      dialog.close()
      return
    }
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    titleRef.current?.focus({ preventScroll: true })
  }, [open, project])

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      className="project-dialog"
      onClose={onClose}
      // Only the backdrop reports the dialog itself as the target. Checking the press as well means
      // that selecting text and letting go outside doesn't close it.
      onPointerDown={(e) => (pressedBackdrop.current = e.target === e.currentTarget)}
      onClick={(e) => pressedBackdrop.current && e.target === e.currentTarget && onClose()}
    >
      <div className="sticky top-0 z-10 h-0">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="btn btn-small btn-outline project-dialog-close"
        >
          <CloseIcon />
        </button>
      </div>

      <m.div
        key={project.title}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="min-h-full px-5 pt-20 pb-10 sm:p-9"
      >
        <header className="grid items-center gap-x-8 gap-y-6 sm:grid-cols-2">
          <Preview project={project} />
          <div>
            <h2 id="project-title" ref={titleRef} tabIndex={-1} className="font-serif text-[2rem] leading-tight outline-none sm:pr-12">
              {project.title}
            </h2>
            <p className="mt-2 mb-6 leading-snug text-ink-soft">{project.short}</p>
            <ProjectLinks project={project} size="large" />
          </div>
        </header>

        <h3 className="mt-9 font-serif text-2xl">Overview</h3>
        <p className="mt-2 leading-relaxed">{project.overview}</p>

        <h3 className="mt-7 font-serif text-2xl">Key features</h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-maroon">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <h3 className="mt-7 mb-3 font-serif text-2xl">Tech stack</h3>
        <TechStack stack={project.stack} className="gap-1.5 text-[0.8125rem]" />

        <div className="mt-10 border-t border-ink/20 pt-6">
          <h3 className="font-serif text-2xl">Other projects</h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {projects
              .filter((other) => other !== project)
              .map((other) => (
                <li key={other.title} className="press-area">
                  <MiniCard project={other} onSelect={() => onSelect(other)} />
                </li>
              ))}
          </ul>
        </div>
      </m.div>
    </dialog>
  )
}

function Preview({ project }: { project: Project }) {
  const { active, handlers } = useCardPointer()
  return (
    <div {...handlers}>
      <ProjectMedia project={project} active={active} className="aspect-[16/9] rounded-lg border-[1.5px] border-ink" />
    </div>
  )
}

function MiniCard({ project, onSelect }: { project: Project; onSelect: () => void }) {
  const { active, handlers } = useCardPointer()
  return (
    <button
      type="button"
      {...handlers}
      onClick={onSelect}
      className="ink-card flex h-full w-full cursor-pointer items-center overflow-hidden rounded-lg bg-card text-left [--lift:3px] sm:flex-col sm:items-stretch"
    >
      <ProjectMedia
        project={project}
        active={active}
        className="aspect-[16/9] w-28 shrink-0 border-r-[1.5px] border-ink sm:w-full sm:border-r-0 sm:border-b-[1.5px]"
      />
      <span className="px-3.5 py-2.5 text-[0.9375rem] leading-snug font-medium">{project.title}</span>
    </button>
  )
}
