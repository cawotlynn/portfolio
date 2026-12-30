import { useState } from 'react'
import portraitSmall from '../assets/portrait-480.webp'
import portraitLarge from '../assets/portrait-880.webp'
import { profile } from '../data/profile'

/** The arch portrait. Clicking it turns it over like a card to show a short note. */
export default function FlipPortrait() {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="@container w-full">
      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        aria-label={flipped ? 'Flip back to the portrait' : 'Flip the portrait to read a short note'}
        data-flipped={flipped}
        className="flip arch"
      >
        <span className="flip-inner">
          <span className="flip-face arch block border-[1.5px] border-ink bg-card p-2.5">
            <img
              src={portraitLarge}
              srcSet={`${portraitSmall} 480w, ${portraitLarge} 880w`}
              sizes="272px"
              width={880}
              height={1100}
              alt="Portrait of Song Tung Lynn"
              loading="lazy"
              className="arch block h-auto w-full"
            />
          </span>

          <span className="flip-face flip-back arch block border-[1.5px] border-maroon bg-note p-2.5">
            <span className="arch flex h-full flex-col items-center justify-center border border-maroon/50 px-[9%] pt-[16%] pb-[6%] text-center">
              <span className="font-serif text-[7.4cqw] leading-none">Behind the</span>
              <span className="font-script text-[15.7cqw] mt-[0.12em] leading-[0.95] text-maroon">code</span>
              {profile.behindTheCode.map(({ label, text }) => (
                <span key={label} className="mt-[6%] block w-full border-t border-dashed border-maroon/40 pt-[6%]">
                  <span className="block font-serif text-lg leading-tight text-maroon">{label}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-balance">{text}</span>
                </span>
              ))}
            </span>
          </span>
        </span>
      </button>

      <p aria-hidden className="mt-3 pr-3 text-right font-script text-[1.75rem] leading-none text-maroon">
        {flipped ? 'click to flip back' : 'click to flip'}
      </p>
      <p role="status" className="sr-only">
        {flipped && profile.behindTheCode.map(({ label, text }) => `${label}: ${text}. `).join('')}
      </p>
    </div>
  )
}
