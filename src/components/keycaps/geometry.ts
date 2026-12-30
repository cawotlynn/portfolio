/** Projects a small keyboard (x across, y towards you, z up) onto the screen. */
type Point = [number, number]
export type Box = { x: number; y: number; w: number; d: number }

const UNIT = 100 // px per key
const U: Point = [0.88 * UNIT, 0.33 * UNIT]
const V: Point = [-0.36 * UNIT, 0.84 * UNIT]
const CORNER_STEPS = 7

export const KEY_HEIGHT = 46
const TAPER = 0.09 // how much narrower the top is on each side

const project = (x: number, y: number, z = 0): Point => [x * U[0] + y * V[0], x * U[1] + y * V[1] - z]

/** Rounded rectangle, clockwise from the back-right corner. */
function outline({ x, y, w, d }: Box, inset: number, radius: number, z: number): Point[] {
  const [x0, y0, x1, y1] = [x + inset, y + inset, x + w - inset, y + d - inset]
  const corners: [number, number, number][] = [
    [x1 - radius, y0 + radius, -90],
    [x1 - radius, y1 - radius, 0],
    [x0 + radius, y1 - radius, 90],
    [x0 + radius, y0 + radius, 180],
  ]
  return corners.flatMap(([cx, cy, from]) =>
    Array.from({ length: CORNER_STEPS + 1 }, (_, i) => {
      const angle = ((from + (i / CORNER_STEPS) * 90) * Math.PI) / 180
      return project(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, z)
    }),
  )
}

const toPath = (points: Point[]) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`

function convexHull(points: Point[]): Point[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const half = (list: Point[]) => {
    const chain: Point[] = []
    for (const p of list) {
      while (chain.length > 1) {
        const [a, b] = chain.slice(-2)
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break
        chain.pop()
      }
      chain.push(p)
    }
    return chain.slice(0, -1)
  }
  return [...half(sorted), ...half(sorted.reverse())]
}

const base = (box: Box, z: number) => outline(box, 0, 0.17, z)
const top = (box: Box, z: number) => outline(box, TAPER, 0.2, z)

/** `lift` raises the whole key. Below zero the base stays put and the key gets shorter, like a real press. */
export function bodyPaths(box: Box, lift: number, height = KEY_HEIGHT) {
  const lower = base(box, Math.max(0, lift))
  const upper = top(box, height + lift)
  const corner = CORNER_STEPS + 1 + Math.floor(CORNER_STEPS / 2) // middle of the front-right corner
  return {
    body: toPath(convexHull([...lower, ...upper])),
    right: toPath([...upper.slice(0, corner + 1), ...lower.slice(0, corner + 1).reverse()]),
    edge: `M${upper[corner].join(' ')}L${lower[corner].join(' ')}`,
  }
}

export const topPath = (box: Box, height = KEY_HEIGHT) => toPath(top(box, height))
export const dishPath = (box: Box, height = KEY_HEIGHT) => toPath(outline(box, TAPER + 0.09, 0.17, height))
export const shadowPath = (box: Box) => toPath(base(box, 0))

/** Lays flat artwork on the top face of a key, centred. */
export function topMatrix({ x, y, w, d }: Box, height = KEY_HEIGHT) {
  const [tx, ty] = project(x + w / 2, y + d / 2, height)
  return `matrix(${U[0] / UNIT} ${U[1] / UNIT} ${V[0] / UNIT} ${V[1] / UNIT} ${tx} ${ty})`
}
