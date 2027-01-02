import { Billboard, Line } from '@react-three/drei'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent, type RefObject } from 'react'
import { CanvasTexture, MathUtils, SRGBColorSpace, Vector3, type Group, type MeshBasicMaterial } from 'three'
import { skills } from '../data/skills'
import type { Highlight } from './Skills'

const RADIUS = 2.1
const TILE = { width: 1.42, height: 0.5 }
const SPIN = 0.16 // radians per second
const FOV = 35
const CAMERA_Z = 8.6
const COMPACT_WIDTH = 520 // px; below this, tiles are drawn larger so they stay readable
const COMPACT_TILE_SCALE = 1.3
const DRAG_THRESHOLD = 6 // px before a press counts as a drag
/** The sky is always dark by the time the globe is on screen. */
const COLORS = {
  tile: 'rgb(37 44 92 / 0.86)',
  edge: 'rgb(190 200 255 / 0.5)',
  text: '#f4f1ea',
  lit: '#f8c17c',
  litText: '#24142a',
  line: '#a9b4ff',
}

type Props = {
  running: boolean
  highlight: Highlight
  onHighlight: (highlight: Highlight) => void
}

export default function SkillsGlobe({ running, highlight, onHighlight }: Props) {
  const [fontReady, setFontReady] = useState(false)

  // The tiles are drawn to canvas textures, so the font has to be loaded first.
  useEffect(() => {
    document.fonts.load('64px "Hina Mincho"').finally(() => setFontReady(true))
  }, [])

  const { drag, handlers } = useGlobeDrag(() => onHighlight(null))

  return (
    // pan-y: swiping up and down still scrolls the page, sideways drags spin the globe.
    <div {...handlers} className="size-full cursor-grab touch-pan-y select-none active:cursor-grabbing">
      <Canvas
        flat
        dpr={[1, 2]}
        camera={{ fov: FOV, position: [0, 0, CAMERA_Z] }}
        frameloop={running ? 'always' : 'never'}
        onPointerMissed={() => onHighlight(null)}
      >
        {fontReady && <Globe highlight={highlight} onHighlight={onHighlight} drag={drag} />}
      </Canvas>
    </div>
  )
}

/** Shared between the DOM handlers and the render loop, so dragging never re-renders React. */
type Drag = {
  x: number
  y: number
  width: number
  down: boolean
  moved: boolean
  dx: number
  dy: number
  touch: boolean
}

function useGlobeDrag(onStart: () => void) {
  const drag = useRef<Drag>({ x: 0, y: 0, width: 1, down: false, moved: false, dx: 0, dy: 0, touch: false })

  const end = () => {
    drag.current.down = false
  }
  const handlers = {
    // Capture phase: this has to be up to date before the tiles see the same event.
    onPointerDownCapture: (e: PointerEvent<HTMLElement>) => {
      const { clientX: x, clientY: y, pointerType } = e
      const width = e.currentTarget.clientWidth
      drag.current = { x, y, width, down: true, moved: false, dx: 0, dy: 0, touch: pointerType !== 'mouse' }
    },
    onPointerMoveCapture: (e: PointerEvent<HTMLElement>) => {
      const d = drag.current
      if (e.pointerType === 'mouse') d.touch = false
      if (!d.down) return
      if (!d.moved) {
        if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < DRAG_THRESHOLD) return
        d.moved = true
        e.currentTarget.setPointerCapture(e.pointerId)
        onStart()
      }
      d.dx += e.clientX - d.x
      d.dy += e.clientY - d.y
      d.x = e.clientX
      d.y = e.clientY
    },
    onPointerUp: end,
    onPointerCancel: end,
  }
  return { drag, handlers }
}

/** Closest camera distance at which no tile crosses the left or right edge, at any point of the spin. */
function fitDistance(aspect: number, tileScale: number) {
  const halfWidth = Math.tan(MathUtils.degToRad(FOV / 2)) * aspect
  const halfTile = (TILE.width / 2) * tileScale
  let distance = 0
  for (let angle = 0; angle <= Math.PI / 2; angle += 0.05) {
    distance = Math.max(distance, (RADIUS * Math.sin(angle) + halfTile) / halfWidth + RADIUS * Math.cos(angle))
  }
  return distance * 1.02
}

type GlobeProps = Omit<Props, 'running'> & { drag: RefObject<Drag> }

function Globe({ highlight, onHighlight, drag }: GlobeProps) {
  const group = useRef<Group>(null)
  const spin = useRef(0)
  const speed = useRef(SPIN)
  const positions = useMemo(() => spherePoints(skills.length), [])
  const { camera, size } = useThree()
  const tileScale = size.width < COMPACT_WIDTH ? COMPACT_TILE_SCALE : 1

  useLayoutEffect(() => {
    camera.position.z = Math.max(CAMERA_Z, fitDistance(size.width / size.height, tileScale))
  }, [camera, size, tileScale])

  useFrame(({ pointer }, rawDelta) => {
    if (!group.current) return
    const delta = Math.min(rawDelta, 0.05) // no jump after a pause
    const d = drag.current
    // A finger leaves no cursor behind, so only a mouse steers the idle drift.
    const steer = d.touch ? { x: 0, y: 0 } : pointer
    let tilt = 0.18 - steer.y * 0.22

    if (d.down && d.moved) {
      // Dragging across the whole globe is about half a turn. The last speed carries on as a glide.
      const turn = (d.dx / d.width) * Math.PI * 1.1
      spin.current += turn
      speed.current = MathUtils.clamp(MathUtils.lerp(speed.current, turn / Math.max(delta, 0.008), 0.35), -5, 5)
      tilt = MathUtils.clamp(group.current.rotation.x + (d.dy / d.width) * 9, -0.7, 0.9)
      d.dx = 0
      d.dy = 0
    } else if (highlight?.turn) {
      // Turn the short way round until the chosen tile faces the camera.
      const p = positions[skills.findIndex((skill) => skill.name === highlight.name)]
      const facing = -Math.atan2(p.x, p.z)
      const turn = MathUtils.euclideanModulo(facing - spin.current + Math.PI, Math.PI * 2) - Math.PI
      spin.current = MathUtils.damp(spin.current, spin.current + turn, 4, delta)
      tilt = Math.asin(p.y / RADIUS) * 0.75
      speed.current = 0
    } else {
      // Drift, leaning a little faster or slower with the mouse. Stop while a tile is hovered.
      speed.current = MathUtils.damp(speed.current, highlight ? 0 : SPIN + steer.x * 0.22, d.moved ? 1.8 : 4, delta)
      spin.current += speed.current * delta
      if (highlight) tilt = group.current.rotation.x
    }
    group.current.rotation.y = spin.current
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, tilt, 3, delta)
  })

  return (
    <group ref={group}>
      <Graticule />
      {skills.map((skill, i) => (
        <Tile
          key={skill.name}
          name={skill.name}
          position={positions[i]}
          highlighted={highlight?.name === skill.name}
          onHighlight={onHighlight}
          scale={tileScale}
          drag={drag}
        />
      ))}
    </group>
  )
}

type TileProps = {
  name: string
  position: Vector3
  highlighted: boolean
  scale: number
  drag: RefObject<Drag>
  onHighlight: (highlight: Highlight) => void
}

function Tile({ name, position, highlighted, scale: baseScale, drag, onHighlight }: TileProps) {
  const group = useRef<Group>(null)
  const material = useRef<MeshBasicMaterial>(null)
  const world = useMemo(() => new Vector3(), [])
  const [plain, lit] = useMemo(() => [drawTile(name, false), drawTile(name, true)], [name])
  useEffect(() => () => [plain, lit].forEach((texture) => texture.dispose()), [plain, lit])

  // Tiles shrink and fade as they pass round the back.
  useFrame((_, delta) => {
    if (!group.current || !material.current) return
    group.current.getWorldPosition(world)
    const front = MathUtils.smoothstep(world.z / RADIUS, -0.9, 0.55)
    material.current.opacity = highlighted ? 1 : MathUtils.lerp(0.16, 1, front)
    const scale = baseScale * MathUtils.lerp(0.72, 1, front) * (highlighted ? 1.1 : 1)
    group.current.scale.setScalar(MathUtils.damp(group.current.scale.x, scale, 10, Math.min(delta, 0.05)))
  })

  const isFacing = () => world.z > -0.2 * RADIUS

  return (
    <Billboard ref={group} position={position}>
      <mesh
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          // Touch has no hover; taps are handled by onClick.
          if (e.pointerType !== 'mouse' || drag.current.down || !isFacing()) return
          e.stopPropagation()
          onHighlight({ name, turn: false })
        }}
        onPointerOut={(e: ThreeEvent<PointerEvent>) => e.pointerType === 'mouse' && onHighlight(null)}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          if (drag.current.moved || !isFacing()) return
          e.stopPropagation()
          onHighlight({ name, turn: drag.current.touch }) // a tapped tile also turns to the front
        }}
      >
        <planeGeometry args={[TILE.width, TILE.height]} />
        <meshBasicMaterial ref={material} map={highlighted ? lit : plain} transparent depthWrite={false} />
      </mesh>
    </Billboard>
  )
}

const MERIDIANS = [0, 1, 2, 3].map((k) => (k / 4) * Math.PI)
const PARALLELS = [-0.6, 0, 0.6]

type GlowProps = { radius: number; rotation: [number, number, number]; y?: number }

/** Soft light around one line of the globe: two see-through tubes, one inside the other. */
function Glow({ radius, rotation, y = 0 }: GlowProps) {
  return [0.022, 0.05].map((thickness) => (
    <mesh key={thickness} position={[0, y, 0]} rotation={rotation} raycast={() => null}>
      <torusGeometry args={[radius, thickness, 6, 96]} />
      <meshBasicMaterial color={COLORS.line} transparent opacity={0.07} depthWrite={false} />
    </mesh>
  ))
}

/** Faint latitude and longitude lines that hold the tiles together as a globe. */
function Graticule() {
  const lines = useMemo(() => {
    const circle = (point: (angle: number) => [number, number, number]) =>
      Array.from({ length: 97 }, (_, i) => point((i / 96) * Math.PI * 2))
    const meridians = MERIDIANS.map((turn) =>
      circle((a) => [
        Math.cos(a) * Math.cos(turn) * RADIUS,
        Math.sin(a) * RADIUS,
        Math.cos(a) * Math.sin(turn) * RADIUS,
      ]),
    )
    const parallels = PARALLELS.map((latitude) =>
      circle((a) => [
        Math.cos(a) * Math.cos(latitude) * RADIUS,
        Math.sin(latitude) * RADIUS,
        Math.sin(a) * Math.cos(latitude) * RADIUS,
      ]),
    )
    return [...meridians, ...parallels]
  }, [])

  return (
    <>
      {lines.map((points, i) => (
        <Line key={i} points={points} color={COLORS.line} lineWidth={1} transparent opacity={0.32} depthWrite={false} />
      ))}
      {MERIDIANS.map((turn) => (
        <Glow key={turn} radius={RADIUS} rotation={[0, -turn, 0]} />
      ))}
      {PARALLELS.map((latitude) => (
        <Glow
          key={latitude}
          radius={RADIUS * Math.cos(latitude)}
          y={RADIUS * Math.sin(latitude)}
          rotation={[Math.PI / 2, 0, 0]}
        />
      ))}
    </>
  )
}

/** Evenly spread points on a sphere (Fibonacci lattice, as in my Particle Field project). */
function spherePoints(count: number) {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count
    const ring = Math.sqrt(1 - y * y)
    return new Vector3(Math.cos(goldenAngle * i) * ring, y, Math.sin(goldenAngle * i) * ring).multiplyScalar(RADIUS)
  })
}

function drawTile(label: string, highlighted: boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = 568
  canvas.height = 200
  const ctx = canvas.getContext('2d')!
  ctx.beginPath()
  ctx.roundRect(6, 6, canvas.width - 12, canvas.height - 12, 22)
  ctx.fillStyle = highlighted ? COLORS.lit : COLORS.tile
  ctx.fill()
  ctx.lineWidth = 4
  ctx.strokeStyle = highlighted ? COLORS.lit : COLORS.edge
  ctx.stroke()
  ctx.fillStyle = highlighted ? COLORS.litText : COLORS.text
  ctx.font = '78px "Hina Mincho", serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 4, canvas.width - 60)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
