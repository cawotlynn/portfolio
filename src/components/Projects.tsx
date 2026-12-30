import { m, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { projects, type Project } from '../data/projects'
import { GridIcon, ListIcon } from './icons'
import ProjectCard from './ProjectCard'
import ProjectDialog from './ProjectDialog'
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
  // The project stays set while the pop-up closes, so its content doesn't vanish mid-animation.
  const [selected, setSelected] = useState(projects[0])
  const [dialogOpen, setDialogOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const openDetails = (project: Project) => {
    setSelected(project)
    setDialogOpen(true)
  }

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
              ? 'mt-10 grid gap-6 sm:auto-rows-fr sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5 xl:gap-6'
              : 'mt-10 divide-y divide-ink/20 border-y border-ink/20 lg:mt-12'
          }
        >
          {projects.map((project) => (
            <li key={project.title} className={view === 'grid' ? 'press-area' : undefined}>
              {view === 'grid' ? (
                <ProjectCard project={project} onOpen={() => openDetails(project)} />
              ) : (
                <ProjectRow project={project} onOpen={() => openDetails(project)} />
              )}
            </li>
          ))}
        </m.ul>
      </div>

      <ProjectDialog
        project={selected}
        open={dialogOpen}
        onSelect={setSelected}
        onClose={() => setDialogOpen(false)}
      />
    </section>
  )
}
