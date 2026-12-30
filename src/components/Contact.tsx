import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { profile } from '../data/profile'
import CopyEmail from './CopyEmail'
import { GitHubIcon, LinkedInIcon } from './icons'
import SectionLabel from './SectionLabel'
import TypedText from './TypedText'

export default function Contact() {
  const emailRef = useRef<HTMLAnchorElement>(null)
  const inked = useInView(emailRef, { once: true, amount: 1 })

  return (
    <footer id="contact" className="page relative pt-12 pb-8 text-center lg:pt-16">
      <SectionLabel number="04">Connect</SectionLabel>
      <h2 className="pt-2 leading-none">
        <TypedText
          segments={[
            { text: "Let's", className: 'heading-serif' },
            { text: 'connect', className: 'heading-script ml-[0.1em]' },
          ]}
        />
      </h2>

      <p className="mt-9 text-[clamp(0.8125rem,4vw,1.125rem)] text-ink-soft">{profile.availability}</p>
      <a
        ref={emailRef}
        href={`mailto:${profile.email}`}
        className="highlighter mt-4 inline-block font-serif text-[clamp(1.7rem,4vw,3.25rem)] leading-tight"
        data-inked={inked}
      >
        {profile.email}
      </a>

      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <CopyEmail email={profile.email} />
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline inline-flex items-center gap-2.5"
        >
          <GitHubIcon />
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline inline-flex items-center gap-2.5"
        >
          <LinkedInIcon />
          LinkedIn
        </a>
      </div>

      <p className="mt-16 text-sm text-ink-soft">{profile.name}, Kuala Lumpur</p>
    </footer>
  )
}
