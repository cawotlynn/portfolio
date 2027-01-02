import type { ReactNode } from 'react'

/*
 * The sunset scene on the cover: a sun going down behind mountains and a lake.
 * The scene is drawn twice, in daylight and as night silhouettes, and the second fades in over the
 * first. The sun sinks behind both. Nothing is repainted while scrolling.
 */
type Point = [x: number, y: number]
type Colors = { far: string; ridge: string; hills: string; water: [string, string]; shore: string; front: string }

const day: Colors = {
  far: '#dc8a80',
  ridge: '#b9616f',
  hills: '#8d4260',
  water: ['#ffd49a', '#d9737a'],
  shore: '#652a4c',
  front: '#40173a',
}
const night: Colors = {
  far: '#6a4069',
  ridge: '#4e2f5b',
  hills: '#38224c',
  water: ['#7c4a70', '#33244c'],
  shore: '#251840',
  front: '#180f2e',
}

const WIDTH = 1440
const HEIGHT = 640
const HORIZON = 190

/** A filled outline through the points, closed along `base`. */
const range = (points: Point[], base: number) =>
  `M0 ${base}L${points.map((p) => p.join(' ')).join('L')}L${WIDTH} ${base}Z`

/** The same, with the points rounded into rolling hills. */
const rolling = (points: Point[], base: number) => {
  const curves = points.slice(1, -1).map(([x, y], i) => {
    const [nextX, nextY] = points[i + 2]
    const last = i === points.length - 3
    return `Q${x} ${y} ${last ? nextX : (x + nextX) / 2} ${last ? nextY : (y + nextY) / 2}`
  })
  return `M0 ${base}L${points[0].join(' ')}${curves.join('')}L${WIDTH} ${base}Z`
}

// prettier-ignore
const FAR = range([[0, 78], [70, 48], [130, 72], [215, 18], [270, 52], [330, 34], [420, 92], [480, 80], [560, 128], [640, 140], [720, 150], [800, 138], [880, 122], [950, 84], [1010, 96], [1100, 30], [1160, 62], [1230, 12], [1310, 58], [1370, 40], [1440, 74]], HORIZON)
// prettier-ignore
const RIDGE = range([[0, 104], [60, 92], [150, 120], [240, 88], [310, 118], [390, 128], [470, 158], [560, 172], [660, 184], [790, 184], [880, 170], [960, 150], [1040, 126], [1120, 132], [1210, 94], [1290, 122], [1370, 98], [1440, 112]], HORIZON)
// prettier-ignore
const HILLS = rolling([[0, 128], [110, 140], [240, 150], [380, 176], [500, 188], [620, 190], [840, 190], [960, 188], [1080, 172], [1220, 146], [1340, 152], [1440, 132]], HORIZON)
// prettier-ignore
const SHORE = rolling([[0, 206], [120, 212], [260, 246], [400, 262], [540, 306], [720, 322], [900, 304], [1040, 268], [1180, 240], [1320, 216], [1440, 200]], 390)
// prettier-ignore
const FRONT = rolling([[0, 268], [140, 276], [300, 318], [480, 338], [720, 352], [960, 340], [1140, 314], [1300, 280], [1440, 262]], HEIGHT)

/** Pines along both banks, thinning out towards the middle. */
const pine = (x: number, y: number, h: number) =>
  [0, 0.26, 0.52]
    .map((from, i) => {
      const [top, bottom, half] = [y - h * (1 - from), y - h * (0.5 - i * 0.23), h * (0.13 + i * 0.055)]
      return `M${x} ${top}L${x + half} ${bottom}H${x - half}Z`
    })
    .join('') + `M${x - 2} ${y - h * 0.1}h4v${h * 0.1 + 14}h-4Z`
// prettier-ignore
const PINES = [
  [14, 276, 92], [52, 280, 70], [88, 282, 104], [130, 290, 78], [168, 296, 88], [212, 306, 60], [262, 318, 66], [330, 330, 44], [392, 336, 34],
  [1050, 336, 34], [1112, 328, 46], [1176, 314, 64], [1222, 306, 56], [1268, 294, 90], [1308, 286, 74], [1350, 280, 106], [1392, 276, 72], [1428, 272, 94],
].map(([x, y, h]) => pine(x, y, h)).join('')

/** Broken bands of sunlight on the lake: [y, half width]. */
// prettier-ignore
const GLINTS: Point[] = [[196, 74], [205, 58], [215, 66], [226, 44], [238, 52], [251, 34], [265, 40], [280, 24], [296, 30]]

function Scene({ id, colors, children }: { id: string; colors: Colors; children?: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className={`scene scene-${id}`}>
      <defs>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={colors.water[0]} />
          <stop offset="1" stopColor={colors.water[1]} />
        </linearGradient>
        {/* Solid down to the bottom of the cover, then melting into the sky of the next section. */}
        <linearGradient id={`${id}-front`} gradientUnits="userSpaceOnUse" x1="0" y1="400" x2="0" y2={HEIGHT}>
          <stop stopColor={colors.front} />
          <stop offset="0.35" stopColor={colors.front} stopOpacity="0.68" />
          <stop offset="0.7" stopColor={colors.front} stopOpacity="0.2" />
          <stop offset="1" stopColor={colors.front} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={FAR} fill={colors.far} />
      <path d={RIDGE} fill={colors.ridge} />
      <path d={HILLS} fill={colors.hills} />
      <rect y={HORIZON - 1} width={WIDTH} height="201" fill={`url(#${id}-water)`} />
      {/* The mountains, upside down in the lake. */}
      <path d={RIDGE} fill={colors.ridge} opacity="0.28" transform={`matrix(1 0 0 -0.8 0 ${HORIZON * 1.8})`} />
      {children}
      <path d={SHORE} fill={colors.shore} />
      <path d={PINES} fill={colors.front} />
      <path d={FRONT} fill={`url(#${id}-front)`} />
    </svg>
  )
}

/** Flat-bottomed cloud, in two see-through layers. */
function Cloud({ tint }: { tint: 'peach' | 'lavender' }) {
  return (
    <svg viewBox="0 0 240 70" className="cloud">
      <defs>
        <linearGradient id={`cloud-${tint}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={tint === 'peach' ? '#ffe6d2' : '#f3d9f2'} stopOpacity="0.75" />
          <stop offset="1" stopColor={tint === 'peach' ? '#ffc9b4' : '#d9b2e0'} stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <g fill={`url(#cloud-${tint})`}>
        <path
          opacity="0.6"
          d="M14 60a11 11 0 0 1 2-22 17 17 0 0 1 27-9 27 27 0 0 1 49-9 20 20 0 0 1 32 9 14 14 0 0 1 24 9h22a11 11 0 0 1 0 22z"
        />
        <path d="M66 68a9 9 0 0 1 1-18 15 15 0 0 1 25-7 23 23 0 0 1 42-5 17 17 0 0 1 27 10 12 12 0 0 1 18 3h40a8.5 8.5 0 0 1 0 17z" />
      </g>
    </svg>
  )
}

/** Small flock: [x, y, width] inside the group, in px. */
const BIRDS = [
  [0, 20, 22],
  [34, 4, 17],
  [48, 32, 15],
  [82, 16, 12],
]

export default function Landscape() {
  return (
    <div aria-hidden data-progress className="landscape">
      <div className="sun" />
      <div className="cover-life">
        <Cloud tint="lavender" />
        <Cloud tint="lavender" />
        <Cloud tint="peach" />
        <Cloud tint="peach" />
        <div className="birds">
          {BIRDS.map(([left, top, width]) => (
            <svg key={left} viewBox="0 0 24 10" className="bird" style={{ left, top, width }}>
              <path d="M1 3.5Q7 0.5 12 8Q17 0.5 23 3.5" />
            </svg>
          ))}
        </div>
      </div>
      <Scene id="day" colors={day}>
        {GLINTS.map(([y, half], i) => (
          <rect
            key={y}
            x={720 - half + (i % 2 ? 7 : -5)}
            y={y}
            width={half * 2}
            height="4"
            rx="2"
            fill="#fff3d2"
            opacity={0.9 - i * 0.07}
          />
        ))}
      </Scene>
      <Scene id="night" colors={night} />
    </div>
  )
}
