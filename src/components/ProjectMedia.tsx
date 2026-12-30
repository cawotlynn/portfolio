import type { Project } from '../data/projects'
import FlashcardsPreview from './previews/FlashcardsPreview'
import ParticlesPreview from './previews/ParticlesPreview'
import SpellbookPreview from './previews/SpellbookPreview'
import WorksheetPreview from './previews/WorksheetPreview'
import './previews/previews.css'

const previews = {
  particles: ParticlesPreview,
  spellbook: SpellbookPreview,
  worksheet: WorksheetPreview,
  flashcards: FlashcardsPreview,
}

type Props = { project: Project; active: boolean; className: string }

/** Decorative mini version of the project that moves while the card is active. */
export default function ProjectMedia({ project, active, className }: Props) {
  const Preview = previews[project.preview]

  return (
    <div aria-hidden data-active={active} className={`relative overflow-hidden bg-sand ${className}`}>
      <Preview />
    </div>
  )
}
