import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'
import FlipPortrait from './FlipPortrait'
import TapedNote from './TapedNote'

type Props = { open: boolean; onClose: () => void }

/**
 * Slide-over with the flip portrait, bio and taped note. It is a native modal <dialog>, so the
 * browser handles Escape, keeps focus inside and returns it on close.
 */
export default function AboutPanel({ open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby="about-title"
      className="panel"
      onClose={onClose}
      // Only the backdrop reports the dialog itself as the click target.
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="min-h-full px-6 pt-6 pb-14 sm:px-12 sm:pt-8">
        <div className="flex justify-end">
          <button type="button" onClick={onClose} className="btn btn-small btn-outline">
            Close
          </button>
        </div>
        <h2 id="about-title" className="mt-2 leading-none whitespace-nowrap">
          <span className="heading-serif">About</span>
          <span className="heading-script -ml-[0.06em]"> me</span>
        </h2>
        <div className="mt-8 mb-16 grid items-center gap-x-10 gap-y-8 sm:grid-cols-[17rem_1fr]">
          <div className="mx-auto w-full max-w-[17rem]">
            <FlipPortrait />
          </div>
          <p className="text-[1.0625rem] leading-[1.75]">{profile.bio}</p>
        </div>
        <TapedNote />
      </div>
    </dialog>
  )
}
