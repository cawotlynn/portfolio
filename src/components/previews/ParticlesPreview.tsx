import { useId, type CSSProperties } from 'react'

const DOTS = 900
const LAYERS = 14
const RADIUS = 92
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

const scene = { viewBox: '0 0 480 270', preserveAspectRatio: 'xMidYMid slice', className: 'preview-scene' }

/** The app's own hues, from its blue round to turquoise. */
const HUES = [207, 266, 324, 534]
const stops = Array.from({ length: 13 }, (_, i) => {
  const position = (i / 12) * (HUES.length - 1)
  const from = Math.min(Math.floor(position), HUES.length - 2)
  const hue = HUES[from] + (HUES[from + 1] - HUES[from]) * (position - from)
  return { offset: i / 12, color: `hsl(${Math.round(hue % 360)} 72% 62%)` }
})

/**
 * The app's Fibonacci sphere, cut into flat layers from back to front. Each layer is one path whose
 * dots are zero-length strokes with round caps, so 900 dots cost 14 elements.
 */
const layers = Array.from({ length: LAYERS }, (_, i) => ({ depth: ((i + 0.5) / LAYERS) * 2 - 1, path: '' }))
for (let i = 0; i < DOTS; i++) {
  const y = 1 - (i / (DOTS - 1)) * 2
  const ring = Math.sqrt(1 - y * y)
  const x = Math.cos(GOLDEN_ANGLE * i) * ring
  const z = Math.sin(GOLDEN_ANGLE * i) * ring
  const layer = layers[Math.min(LAYERS - 1, Math.floor(((z + 1) / 2) * LAYERS))]
  layer.path += `M${(240 + x * RADIUS).toFixed(1)} ${(135 - y * RADIUS).toFixed(1)}h.01`
}

/** The particle sphere. On hover it bursts outward a little and turns. */
export default function ParticlesPreview() {
  const gradient = useId()

  return (
    <div className="particles">
      <svg {...scene}>
        <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={135 - RADIUS} y2={135 + RADIUS}>
          {stops.map(({ offset, color }) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <circle cx="38" cy="245" r="2.5" fill="#6EE7A0" opacity="0.7" />
        <text x="46" y="248.5" fontSize="9.5" fill="#fff" opacity="0.5">
          Show a hand to begin
        </text>
      </svg>

      <div className="particles-burst">
        <div className="particles-turn">
          {layers.map(({ depth, path }) => (
            <div key={depth} className="particles-layer" style={{ '--depth': depth } as CSSProperties}>
              <svg {...scene}>
                <path
                  d={path}
                  stroke={`url(#${gradient})`}
                  strokeWidth={2.9 + depth * 0.8}
                  strokeLinecap="round"
                  opacity={0.7 + depth * 0.3}
                />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
