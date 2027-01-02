import { profile } from '../data/profile'
import KeycapCluster from './keycaps/KeycapCluster'
import TypedText from './TypedText'

type Props = { onOpenAbout: () => void }

/** Introduction and keycaps, in the last light after the cover. */
export default function Intro({ onOpenAbout }: Props) {
  return (
    <section id="intro" aria-labelledby="intro-title" className="flex min-h-svh flex-col overflow-x-clip">
      {/* The space at the top is where the cover's landscape fades out. */}
      <div className="page grid flex-1 items-center gap-x-6 gap-y-14 pt-[20svh] pb-16 md:grid-cols-[minmax(0,1fr)_clamp(15rem,38vw,33rem)]">
        <div>
          <h2 id="intro-title" className="leading-none">
            <TypedText
              segments={[
                { text: profile.greeting, className: 'heading-serif' },
                { text: profile.shortName, className: 'heading-script ml-[0.13em]' },
              ]}
            />
          </h2>

          <p className="mt-7 max-w-[44ch] text-lg leading-relaxed lg:text-[1.3125rem] text-ink-soft">{profile.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href={profile.resume} download className="btn btn-outline">
              Download Resume
            </a>
            <button type="button" onClick={onOpenAbout} className="link ml-1 cursor-pointer font-medium text-accent">
              More about me →
            </button>
          </div>
        </div>

        <div>
          <div className="mx-auto w-full max-w-[23rem] md:max-w-none">
            <KeycapCluster />
            <p aria-hidden className="mt-5 text-center font-script text-2xl leading-none whitespace-nowrap text-accent">
              slide across the keys<span className="pointer-coarse:hidden">, or type them</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
