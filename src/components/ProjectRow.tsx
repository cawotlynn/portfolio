import type { Project } from '../data/projects'
import { useCardPointer } from '../hooks/useCardPointer'
import ProjectLinks from './ProjectLinks'
import ProjectMedia from './ProjectMedia'

type Props = { project: Project; onOpen: () => void }

/** One line of the list view. It animates and opens the details, like the cards. */
export default function ProjectRow({ project, onOpen }: Props) {
  const { active, handlers } = useCardPointer()

  return (
    <article
      {...handlers}
      onClick={onOpen}
      className="group grid cursor-pointer grid-cols-[6.5rem_1fr] items-center gap-x-5 gap-y-4 py-5 sm:grid-cols-[9.5rem_1fr] lg:grid-cols-[11rem_1fr_auto] lg:gap-x-9 lg:py-6"
    >
      <ProjectMedia project={project} active={active} className="aspect-[16/10] rounded-md border-[1.5px] border-ink" />
      <div>
        <h3 className="font-serif text-2xl leading-tight transition-colors group-hover:text-maroon lg:text-[1.75rem]">
          <button type="button" aria-haspopup="dialog" className="cursor-pointer text-left">
            {project.title}
          </button>
        </h3>
        <p className="mt-1.5 leading-snug text-ink-soft">{project.short}</p>
      </div>
      <div className="col-start-2 lg:col-start-3">
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
