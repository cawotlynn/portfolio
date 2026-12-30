import { m } from 'framer-motion'
import type { Project } from '../data/projects'
import { useCardPointer } from '../hooks/useCardPointer'
import ProjectLinks from './ProjectLinks'
import ProjectMedia from './ProjectMedia'

export default function ProjectCard({ project }: { project: Project }) {
  const { active, handlers, style } = useCardPointer()
  const { title, summary, stack } = project

  return (
    <m.article {...handlers} style={style} className="ink-card flex h-full flex-col overflow-hidden rounded-lg bg-card">
      <ProjectMedia project={project} active={active} className="aspect-[16/9] border-b-[1.5px] border-ink" />

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <h3 className="font-serif text-[1.7rem] leading-tight sm:text-[2rem]">{title}</h3>
        <p className="mt-2.5 leading-relaxed text-ink-soft">{summary}</p>
        <ul aria-label="Built with" className="mt-5 mb-7 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li key={tech} className="rounded-sm border border-ink/40 px-2 py-0.5 text-[0.8125rem]">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto">
          <ProjectLinks project={project} />
        </div>
      </div>
    </m.article>
  )
}
