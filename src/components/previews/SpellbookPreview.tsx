import { useId } from 'react'

const GOLD = '#F3D98A'
const SPARKLE = 'M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10Z'

const scene = { viewBox: '0 0 480 270', preserveAspectRatio: 'xMidYMid slice', className: 'preview-scene' }

/** Scattered evenly, but the same on every load. */
const stars = Array.from({ length: 64 }, (_, i) => ({
  x: Math.round((i * 0.754878 * 480) % 480),
  y: Math.round((i * 0.56984 * 190) % 190),
  r: 0.5 + (i % 4) * 0.2,
}))

/** Same castle as the app, in its 1000 x 360 drawing. */
const CASTLE =
  'M380 330V120L463 71L470 60L485 10L500 40L620 120V330ZM230 330V160L275 100L320 160V330ZM680 330V150L720 95L760 150V330ZM110 330V200L140 160L170 200V330ZM820 330V210L855 170L890 210V330Z'

const windows = [
  [408, 284],
  [494, 284],
  [580, 284],
  [258, 185],
  [286, 225],
  [264, 265],
  [706, 180],
  [728, 220],
  [710, 262],
  [135, 225],
  [140, 268],
  [842, 235],
  [860, 272],
]

const sparkles = [
  { x: 92, y: 118, scale: 0.7 },
  { x: 150, y: 84, scale: 0.5 },
  { x: 318, y: 86, scale: 0.6 },
  { x: 402, y: 126, scale: 0.75 },
  { x: 38, y: 134, scale: 0.45 },
]

/** The app's landing screen: the castle at night with the "Cast Spell" button. */
export default function SpellbookPreview() {
  const id = useId()
  const url = (name: string) => `url(#${id}${name})`

  return (
    <>
      <svg {...scene}>
        <defs>
          <linearGradient id={`${id}sky`} x2="0" y2="1">
            <stop stopColor="#0B1026" />
            <stop offset="1" stopColor="#162040" />
          </linearGradient>
          <radialGradient id={`${id}moon`} cx="0.35" cy="0.35">
            <stop stopColor="#FFF8E0" />
            <stop offset="0.6" stopColor={GOLD} />
            <stop offset="1" stopColor="#D9B45B" />
          </radialGradient>
          <radialGradient id={`${id}glow`}>
            <stop stopColor={GOLD} stopOpacity="0.55" />
            <stop offset="0.4" stopColor={GOLD} stopOpacity="0.22" />
            <stop offset="1" stopColor={GOLD} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}button`} x2="0" y2="1">
            <stop stopColor={GOLD} />
            <stop offset="1" stopColor="#C9A24D" />
          </linearGradient>
        </defs>
        <rect width="480" height="270" fill={url('sky')} />
        <Stars from={0} />
      </svg>

      {/* Its own layer, so the twinkle is a plain opacity fade. */}
      <svg {...scene} className="preview-scene twinkle">
        <Stars from={1} />
      </svg>

      <svg {...scene}>
        <g transform="translate(400 52)">
          <circle r="54" fill={url('glow')} className="moon-aura" />
          <circle r="21" fill={url('moon')} />
        </g>

        <g transform="translate(-10 62) scale(0.52)">
          <path d={CASTLE} fill="#060A18" />
          {windows.map(([x, y]) => (
            <rect key={`${x} ${y}`} x={x} y={y} width="11" height="17" fill="#FFB84D" />
          ))}
        </g>
        <path
          d="M0 270V236L20 225L42 238L66 224L92 237L118 226L146 238L172 227L200 238L228 228L256 238L284 227L312 238L338 226L366 238L392 225L418 237L444 224L464 236L480 228V270Z"
          fill="#040711"
        />

        {sparkles.map(({ x, y, scale }) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
            <path d={SPARKLE} fill={GOLD} className="sparkle" />
          </g>
        ))}

        <g textAnchor="middle" fontFamily="var(--font-serif)">
          <text x="240" y="50" fontSize="21" letterSpacing="0.5" fill={GOLD}>
            Your Wand Awaits!
          </text>
          <rect x="156" y="122" width="168" height="78" rx="7" fill="#0A1024" stroke="#C9A24D" strokeOpacity="0.55" />
          <text x="240" y="142" fontSize="9" fill={GOLD} opacity="0.85">
            Awaiting your incantation…
          </text>
          <g transform="translate(240 170)">
            <ellipse rx="82" ry="30" fill={url('glow')} className="cast-glow" />
            <rect x="-56" y="-15" width="112" height="30" rx="15" fill={url('button')} />
            <text y="4.5" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="650" letterSpacing="1" fill="#2C2013">
              CAST SPELL
            </text>
          </g>
        </g>
      </svg>
    </>
  )
}

/** Every other star, so that half of them can twinkle. */
function Stars({ from }: { from: 0 | 1 }) {
  return stars
    .filter((_, i) => i % 2 === from)
    .map(({ x, y, r }) => <circle key={`${x} ${y}`} cx={x} cy={y} r={r} fill="#fff" opacity="0.75" />)
}
