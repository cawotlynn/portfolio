import { m, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'

const sections = ['projects', 'timeline', 'skills', 'contact'] as const

/** Sticky bar, clear at the top of the cover and frosted after that. The current section is underlined, and the bottom edge fills as the page scrolls. */
export default function Nav({ onOpenAbout }: { onOpenAbout: () => void }) {
  const active = useActiveSection(sections)
  const { scrollY, scrollYProgress } = useScroll()
  const glass = useTransform(scrollY, [0, 240], [0, 1])

  return (
    <nav aria-label="Main" className="sticky top-0 z-30 h-16 text-sm sm:text-[0.9375rem]">
      <m.div
        aria-hidden
        style={{ opacity: glass }}
        className="absolute inset-0 border-b border-ink/10 bg-paper/70 backdrop-blur-lg"
      />
      <div className="page relative flex h-full items-center justify-between">
        <div className="flex gap-[clamp(0.5rem,3.4vw,1.75rem)]">
          <button type="button" onClick={onOpenAbout} className="link cursor-pointer">
            About
          </button>
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className="link capitalize"
            >
              {id}
            </a>
          ))}
        </div>
        {/* On phones these two are in the contact section only. */}
        <div className="hidden gap-7 sm:flex">
          <a href={profile.github} target="_blank" rel="noreferrer" className="link">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">
            LinkedIn
          </a>
        </div>
      </div>
      <m.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-accent"
      />
    </nav>
  )
}
