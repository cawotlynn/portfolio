import type { Project } from '../data/projects'

export default function ProjectLinks({ project }: { project: Project }) {
  const { title, demo, repo } = project
  if (!demo && !repo) return <p className="py-2 text-[0.9375rem] text-ink-soft">Not deployed yet</p>

  return (
    <div className="flex flex-wrap gap-3">
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title}, live demo`}
          className="btn btn-small btn-primary"
        >
          Live Demo
        </a>
      )}
      {repo && (
        <a
          href={repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title}, GitHub`}
          className="btn btn-small btn-outline"
        >
          GitHub
        </a>
      )}
    </div>
  )
}
