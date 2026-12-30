const GOLD = '#D9B45B'
const STAR = 'M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10Z'

const sparkles = [
  { x: 118, y: 82, scale: 0.9 },
  { x: 150, y: 192, scale: 0.6 },
  { x: 338, y: 60, scale: 0.7 },
  { x: 370, y: 138, scale: 1 },
  { x: 330, y: 214, scale: 0.55 },
]

/** A closed spellbook that floats while its sparkles pulse. */
export default function SpellbookPreview() {
  return (
    <svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" className="preview-scene">
      <rect width="480" height="270" fill="#1C1917" />

      <g transform="translate(240 135)">
        <g className="book-tilt">
          <g className="book-float" fill="none" stroke={GOLD} strokeWidth="1.5" strokeLinejoin="round">
            <path d="M-58 72V80Q-58 90 -48 90H66V74" fill="#EADFC4" />
            <path d="M-50 82H66" opacity="0.6" />
            <rect x="-62" y="-90" width="128" height="168" rx="7" fill="#451420" strokeWidth="2" />
            <path d="M-46 -90V78" opacity="0.7" />
            <rect x="-36" y="-79" width="91" height="146" rx="3" opacity="0.7" />
            <path d="M-36 -61Q-18 -61 -18 -79M55 -61Q37 -61 37 -79M-36 49Q-18 49 -18 67M55 49Q37 49 37 67" />
            <circle cx="9.5" cy="-6" r="29" />
            <circle cx="9.5" cy="-6" r="24" strokeDasharray="1.5 4" />
            <path d={STAR} transform="translate(9.5 -6) scale(1.8)" fill={GOLD} stroke="none" />
          </g>
        </g>
      </g>

      {sparkles.map(({ x, y, scale }) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          <path d={STAR} fill={GOLD} className="sparkle" />
        </g>
      ))}
    </svg>
  )
}
