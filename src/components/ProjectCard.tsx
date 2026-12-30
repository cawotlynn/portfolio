import { m } from 'framer-motion'
import type { Project } from '../data/projects'
import { useCardPointer } from '../hooks/useCardPointer'
import ProjectLinks from './ProjectLinks'
import ProjectMedia from './ProjectMedia'
import TechStack from './TechStack'

type Props = { project: Project; onOpen: () => void }

/** Clicking anywhere opens the details. The title is a button so that keyboards can do it too. */
export default function ProjectCard({ project, onOpen }: Props) {
  const { active, handlers, style } = useCardPointer()
  const { title, summary, stack } = project

  return (
    <m.article
      {...handlers}
      onClick={onOpen}
      style={style}
      className="ink-card flex h-full cursor-pointer flex-col overflow-hidden rounded-lg bg-card"
    >
      <ProjectMedia project={project} active={active} className="aspect-[16/9] border-b-[1.5px] border-ink" />

      <div className="flex flex-1 flex-col p-4 xl:p-5">
        <h3 className="font-serif text-[1.4rem] leading-tight">
          <button type="button" aria-haspopup="dialog" className="cursor-pointer text-left">
            {title}
          </button>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:line-clamp-3">{summary}</p>
        <TechStack stack={stack} className="mt-4 mb-5 gap-1 text-xs" />
        <div className="mt-auto">
          <ProjectLinks project={project} size="compact" />
        </div>
      </div>
    </m.article>
  )
}
