import type { Project } from '../data/projects'
import { useCardPointer } from '../hooks/useCardPointer'
import ProjectLinks from './ProjectLinks'
import ProjectMedia from './ProjectMedia'

/** One line of the list view. The thumbnail animates on hover, like the cards. */
export default function ProjectRow({ project }: { project: Project }) {
  const { active, handlers } = useCardPointer()

  return (
    <article
      {...handlers}
      className="group grid grid-cols-[6.5rem_1fr] items-center gap-x-5 gap-y-4 py-5 sm:grid-cols-[9.5rem_1fr] lg:grid-cols-[11rem_1fr_auto] lg:gap-x-9 lg:py-6"
    >
      <ProjectMedia project={project} active={active} className="aspect-[16/10] rounded-md border-[1.5px] border-ink" />
      <div>
        <h3 className="font-serif text-2xl leading-tight transition-colors group-hover:text-maroon lg:text-[1.75rem]">
          {project.title}
        </h3>
        <p className="mt-1.5 leading-snug text-ink-soft">{project.short}</p>
      </div>
      <div className="col-start-2 lg:col-start-3">
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
