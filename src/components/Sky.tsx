import { useSkyProgress } from '../hooks/useSkyProgress'

/** Scattered evenly, but the same on every load. */
const stars = Array.from({ length: 110 }, (_, i) => ({
  x: (i * 0.754878 * 1440) % 1440,
  y: (i * 0.56984 * 900) % 900,
  r: 0.6 + ((i * 7) % 5) * 0.22,
  warm: i % 6 === 0,
}))

/**
 * The sky behind the whole page. Each layer is a still gradient that fades in over the one before,
 * so scrolling only changes opacity and transform.
 */
export default function Sky() {
  useSkyProgress()

  return (
    <div aria-hidden data-progress className="sky">
      <div className="sky-layer sky-sunset" />
      <div className="sky-layer sky-ember" />
      <div className="sky-layer sky-dusk" />
      <div className="sky-layer sky-twilight" />
      <div className="sky-layer sky-night" />
      <div className="sky-stars">
        {[0, 1].map((half) => (
          <svg key={half} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="sky-twinkle">
            {stars
              .filter((_, i) => i % 2 === half)
              .map(({ x, y, r, warm }) => (
                <circle key={x} cx={x} cy={y} r={r} fill={warm ? '#FFD9A0' : '#F4F1EA'} />
              ))}
          </svg>
        ))}
      </div>
    </div>
  )
}
