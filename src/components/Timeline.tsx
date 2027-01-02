import { useEffect, useRef, useState } from 'react'
import { timeline } from '../data/timeline'
import SectionLabel from './SectionLabel'

const pad = (n: number) => String(n).padStart(2, '0')

export default function Timeline() {
  const listRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  // The active milestone is the one crossing a line just above mid-screen.
  useEffect(() => {
    const items = [...(listRef.current?.children ?? [])]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(items.indexOf(entry.target))
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="timeline" className="page py-14 md:grid md:grid-cols-2 md:gap-x-12 md:py-0">
      <div>
        <div className="md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-center">
          <SectionLabel number="02">My story</SectionLabel>
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.75rem)] leading-tight">Let's go back in time</h2>

          {/* The years are also written next to each milestone, so this is decoration for screen readers. */}
          <div aria-hidden className="hidden md:block">
            <Year value={timeline[active].year} />
            <div className="mt-6 flex items-center gap-5">
              <p className="text-sm font-medium tracking-[0.12em] tabular-nums">
                {pad(active + 1)} / {pad(timeline.length)}
              </p>
              <span className="h-px w-40 bg-ink/20">
                <span
                  className="block h-[3px] origin-left -translate-y-px bg-accent transition-transform duration-500"
                  style={{ transform: `scaleX(${(active + 1) / timeline.length})` }}
                />
              </span>
            </div>
          </div>
        </div>
      </div>

      <ol ref={listRef} className="mt-6 md:mt-0 md:py-[24svh]">
        {timeline.map(({ year, dates, title, place, detail }, i) => (
          <li
            key={title}
            data-active={i === active}
            className="group border-t border-ink/20 py-9 last:border-b md:flex md:min-h-[46svh] md:flex-col md:justify-center md:py-14"
          >
            {/* On phones the year heads each group instead of sitting in the pinned column. */}
            {year !== timeline[i - 1]?.year && (
              <p
                aria-hidden
                className="mb-5 font-serif text-[5rem] leading-[0.9] tracking-[-0.04em] text-accent md:hidden"
              >
                {year}
              </p>
            )}
            <p className="text-[0.9375rem] text-ink-soft">{dates}</p>
            <h3 className="mt-2 font-serif text-[1.75rem] leading-tight transition-colors duration-300 md:group-data-[active=true]:text-accent lg:text-[2.375rem]">
              {title}
            </h3>
            <p className="mt-2 font-medium">{place}</p>
            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-ink-soft">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Odometer-style year: each digit is a 0–9 strip that rolls to its new value. */
function Year({ value }: { value: number }) {
  return (
    <p className="year">
      {[...String(value)].map((digit, i) => (
        <span key={i} className="year-digit">
          <span style={{ transform: `translateY(${-10 * Number(digit)}%)` }}>
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
    </p>
  )
}
