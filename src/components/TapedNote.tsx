import { profile } from '../data/profile'

/** Paper note, taped on at a slight angle. It straightens when you point at it. */
export default function TapedNote() {
  return (
    <div className="taped-note mx-auto w-full max-w-[27rem]">
      <span aria-hidden className="tape" />
      <ul className="divide-y divide-dashed divide-ink/30">
        {profile.note.map(({ title, detail }) => (
          <li key={title} className="py-5 first:pt-0 last:pb-0">
            <p className="font-serif text-[1.5rem] leading-snug text-maroon lg:text-[1.75rem]">{title}</p>
            <p className="mt-1 leading-relaxed">{detail}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
