import type { MouseEvent } from 'react'
import type { Project } from '../data/projects'

// The whole card opens the details, so its links keep their clicks to themselves.
const stop = (e: MouseEvent) => e.stopPropagation()

const sizes = {
  compact: { row: 'gap-2', button: 'btn-small px-3 text-[0.8125rem] whitespace-nowrap' },
  small: { row: 'flex-wrap gap-3', button: 'btn-small' },
  large: { row: 'gap-3', button: 'px-4 whitespace-nowrap lg:px-6' },
}

type Props = { project: Project; size?: keyof typeof sizes }

export default function ProjectLinks({ project, size = 'small' }: Props) {
  const { title, demo, repo } = project
  if (!demo && !repo) return <p className="py-2 text-[0.9375rem] text-ink-soft">Not deployed yet</p>

  const links = [
    { href: demo, label: 'Live Demo', style: 'btn-primary' },
    { href: repo, label: 'GitHub', style: 'btn-outline' },
  ]

  return (
    <div className={`flex ${sizes[size].row}`}>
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
              className={`btn ${sizes[size].button} ${style}`}
            >
              {label}
            </a>
          ),
      )}
    </div>
  )
}
