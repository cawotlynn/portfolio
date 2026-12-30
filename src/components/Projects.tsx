import { m, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { projects } from '../data/projects'
import { GridIcon, ListIcon } from './icons'
import ProjectCard from './ProjectCard'
import ProjectRow from './ProjectRow'
import SectionLabel from './SectionLabel'
import TypedText from './TypedText'

const views = [
  { id: 'grid', label: 'Grid', Icon: GridIcon },
  { id: 'list', label: 'List', Icon: ListIcon },
] as const

type View = (typeof views)[number]['id']

export default function Projects() {
  const [view, setView] = useState<View>('grid')
  const reduceMotion = useReducedMotion()

  return (
    <section id="projects" className="band">
      <div className="page py-14 lg:py-20">
        <SectionLabel number="01">Projects</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <h2 className="leading-none">
            <TypedText
              segments={[
                { text: 'Selected', className: 'heading-serif' },
                { text: 'work', className: 'heading-script ml-[0.13em]' },
              ]}
            />
          </h2>

          <div role="group" aria-label="Project layout" className="toggle">
            {views.map(({ id, label, Icon }) => (
              <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                <Icon />
                {label}
              </button>
            ))}
          </div>
        </div>

        <m.ul
          key={view}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className={
            view === 'grid'
              ? 'mt-10 grid gap-7 md:auto-rows-fr md:grid-cols-2 lg:mt-12 lg:gap-9'
              : 'mt-10 divide-y divide-ink/20 border-y border-ink/20 lg:mt-12'
          }
        >
          {projects.map((project) => (
            <li key={project.title} className={view === 'grid' ? 'press-area' : undefined}>
              {view === 'grid' ? <ProjectCard project={project} /> : <ProjectRow project={project} />}
            </li>
          ))}
        </m.ul>
      </div>
    </section>
  )
}
