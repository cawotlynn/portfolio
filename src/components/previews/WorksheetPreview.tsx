import { useId } from 'react'

const INK = '#1E1B4B'

const sheets = [
  { side: 'left', x: 176, color: '#FFD43B' },
  { side: 'middle', x: 240, color: '#38D3E8' },
  { side: 'right', x: 304, color: '#FF78B7' },
]

/** Three worksheets that straighten and fan apart. */
export default function WorksheetPreview() {
  const dots = useId() // the pop-up can show a second copy

  return (
    <svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" className="preview-scene">
      <pattern id={dots} width="15" height="15" patternUnits="userSpaceOnUse">
        <circle cx="7.5" cy="7.5" r="1" fill="#D3CEF2" />
      </pattern>
      <rect width="480" height="270" fill="#F7F6FF" />
      <rect width="480" height="270" fill={`url(#${dots})`} />

      {sheets.map(({ side, x, color }) => (
        <g key={side} transform={`translate(${x} 118)`}>
          <g className={`sheet sheet-${side}`} stroke={INK} strokeWidth="2.5" strokeLinecap="round">
            <rect x="-45" y="-59" width="100" height="128" rx="10" fill={INK} />
            <rect x="-50" y="-64" width="100" height="128" rx="10" fill={color} />
            <rect x="-38" y="-52" width="76" height="34" rx="6" fill="#fff" />
            <path d="M-28 -35H4" />
            <circle cx="24" cy="-35" r="6" fill={color} />
            {[-2, 18, 38].map((y) => (
              <g key={y}>
                <rect x="-38" y={y} width="10" height="10" rx="2.5" fill="#fff" strokeWidth="2" />
                <path d={`M-18 ${y + 5}H${y === 18 ? 22 : 36}`} />
              </g>
            ))}
          </g>
        </g>
      ))}

      <g transform="translate(240 226)">
        <rect x="-49" y="-13" width="104" height="32" rx="16" fill={INK} />
        <rect x="-52" y="-16" width="104" height="32" rx="16" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <text y="5.5" textAnchor="middle" fontSize="15" fontWeight="650" fill={INK}>
          EN / 中文
        </text>
      </g>
    </svg>
  )
}
