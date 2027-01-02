/** Small index above a section heading: "01 // About". */
export default function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="mb-5 text-xs font-medium tracking-[0.18em] text-ink-soft uppercase">
      <span className="text-accent">{number}</span> // {children}
    </p>
  )
}
