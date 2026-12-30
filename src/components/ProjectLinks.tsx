import type { MouseEvent } from 'react'
import type { Project } from '../data/projects'

// The whole card opens the details, so its links keep their clicks to themselves.
const stop = (e: MouseEvent) => e.stopPropagation()

export default function ProjectLinks({ project, large = false }: { project: Project; large?: boolean }) {
  const { title, demo, repo } = project
  if (!demo && !repo) return <p className="py-2 text-[0.9375rem] text-ink-soft">Not deployed yet</p>

  const links = [
    { href: demo, label: 'Live Demo', style: 'btn-primary' },
    { href: repo, label: 'GitHub', style: 'btn-outline' },
  ]

  return (
    <div className={`flex gap-3 ${large ? '' : 'flex-wrap'}`}>
      {links.map(
        ({ href, label, style }) =>
          href && (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${label}, ${title}`}
              onClick={stop}
              className={`btn ${large ? 'px-4 whitespace-nowrap lg:px-6' : 'btn-small'} ${style}`}
            >
              {label}
            </a>
          ),
      )}
    </div>
  )
}
