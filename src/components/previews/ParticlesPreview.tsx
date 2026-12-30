const rings = [
  { name: 'inner', radius: 76, dots: ['#FFD43B', '#FF78B7', '#38D3E8', '#FF9F6B', '#B7A6FF'], size: 5 },
  { name: 'outer', radius: 104, dots: ['#38D3E8', '#FFD43B', '#FF78B7'], size: 3.5 },
]

const scene = { viewBox: '0 0 480 270', preserveAspectRatio: 'xMidYMid slice', className: 'preview-scene' }

/**
 * Particles on two tracks. Each ring sits in two nested spinners: one always
 * turns slowly, and the other adds speed on hover, so nothing jumps.
 */
export default function ParticlesPreview() {
  return (
    <>
      <svg {...scene}>
        <rect width="480" height="270" fill="#16141C" />
        <g fill="none" stroke="#E9B9B0">
          <circle cx="240" cy="135" r="104" opacity="0.25" strokeDasharray="2 7" />
          <circle cx="240" cy="135" r="76" strokeWidth="1.5" opacity="0.8" />
          <g className="track-glow">
            <circle cx="240" cy="135" r="76" strokeWidth="6" opacity="0.3" />
            <circle cx="240" cy="135" r="76" strokeWidth="14" opacity="0.14" />
          </g>
        </g>
        <circle cx="240" cy="135" r="4" fill="#FAF7F2" />
      </svg>

      {rings.map(({ name, radius, dots, size }) => (
        <div key={name} className={`orbit orbit-${name}`}>
          <div className="orbit-boost">
            <svg {...scene}>
              {dots.map((color, i) => {
                const angle = (i / dots.length) * 2 * Math.PI
                const cx = 240 + radius * Math.cos(angle)
                const cy = 135 + radius * Math.sin(angle)
                return (
                  <g key={color} fill={color}>
                    <circle cx={cx} cy={cy} r={size * 2} opacity="0.25" />
                    <circle cx={cx} cy={cy} r={size} />
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      ))}
    </>
  )
}
