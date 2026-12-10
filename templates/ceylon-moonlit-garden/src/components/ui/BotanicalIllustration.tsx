import { useMemo, type CSSProperties } from 'react'
import { seeded, range } from '../../lib/random'

/*
  Procedural botanical line art. Everything is generated from a seed, so the
  illustrations are crisp at any size, weigh almost nothing and can be drawn
  stroke-by-stroke with GSAP DrawSVG (every drawable path carries data-draw).
*/

export function leafPath(l: number, w: number) {
  return `M0 0C${l * 0.28} ${-w} ${l * 0.72} ${-w * 0.9} ${l} 0C${l * 0.72} ${w * 0.9} ${l * 0.28} ${w} 0 0Z`
}

const PETAL =
  'M0 0C.12-.3.58-.46.9-.24C1.06-.1.98.12.72.15C.46.18.2.12 0 0Z'

interface SprigProps {
  x?: number
  y?: number
  rotate?: number
  length?: number
  bend?: number
  leaves?: number
  leafSize?: number
  seed?: number
  buds?: boolean
}

/** A curved stem with alternating leaves. Rendered inside an existing <svg>. */
export function Sprig({ x = 0, y = 0, rotate = 0, length = 200, bend = 30, leaves = 7, leafSize = 34, seed = 1, buds = false }: SprigProps) {
  const parts = useMemo(() => {
    const r = seeded(seed)
    const P0 = [0, 0]
    const C = [length / 2, -bend]
    const P2 = [length, 0]
    const at = (t: number) => [
      (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P2[0],
      (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P2[1],
    ]
    const ang = (t: number) => {
      const dx = 2 * (1 - t) * (C[0] - P0[0]) + 2 * t * (P2[0] - C[0])
      const dy = 2 * (1 - t) * (C[1] - P0[1]) + 2 * t * (P2[1] - C[1])
      return (Math.atan2(dy, dx) * 180) / Math.PI
    }
    const items = range(leaves).map((i) => {
      const t = 0.14 + (i / Math.max(1, leaves - 1)) * 0.78
      const [px, py] = at(t)
      const side = i % 2 === 0 ? -1 : 1
      const a = ang(t) + side * (38 + r() * 18)
      const l = leafSize * (1 - t * 0.45) * (0.85 + r() * 0.3)
      return { px, py, a, l, w: l * 0.36 }
    })
    const tip = { px: P2[0], py: P2[1], a: ang(1), l: leafSize * 0.6 }
    const budPts = buds ? [0.3, 0.62].map((t) => at(t)) : []
    return { stem: `M0 0Q${C[0]} ${C[1]} ${length} 0`, items, tip, budPts }
  }, [length, bend, leaves, leafSize, seed, buds])

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path data-draw d={parts.stem} fill="none" />
      {parts.items.map((it, i) => (
        <g key={i} transform={`translate(${it.px.toFixed(1)} ${it.py.toFixed(1)}) rotate(${it.a.toFixed(1)})`}>
          <path data-draw d={leafPath(it.l, it.w)} />
          <path data-draw d={`M0 0L${(it.l * 0.82).toFixed(1)} 0`} fill="none" />
        </g>
      ))}
      <g transform={`translate(${parts.tip.px} ${parts.tip.py}) rotate(${parts.tip.a.toFixed(1)})`}>
        <path data-draw d={leafPath(parts.tip.l, parts.tip.l * 0.34)} />
      </g>
      {parts.budPts.map(([bx, by], i) => (
        <circle data-draw key={i} cx={bx} cy={by - 6} r={3.2} />
      ))}
    </g>
  )
}

interface BloomProps {
  x?: number
  y?: number
  size?: number
  rotate?: number
  /** 'line' = gold line drawing, 'fill' = painted ivory bloom */
  mode?: 'line' | 'fill'
  id?: string
}

/** Frangipani (araliya) — the flower of Sri Lankan temple gardens. */
export function Frangipani({ x = 0, y = 0, size = 40, rotate = 0, mode = 'line', id = 'fr' }: BloomProps) {
  const fill = mode === 'fill'
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}>
      {fill && (
        <defs>
          <radialGradient id={`${id}-g`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f2c46b" />
            <stop offset="0.35" stopColor="#f6e6bf" />
            <stop offset="1" stopColor="#fbf7ee" />
          </radialGradient>
        </defs>
      )}
      {range(5).map((i) => (
        <path
          key={i}
          data-draw
          d={PETAL}
          transform={`rotate(${i * 72})`}
          fill={fill ? `url(#${id}-g)` : 'none'}
          stroke={fill ? 'rgba(156,127,72,.35)' : undefined}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <circle data-draw r={0.07} fill={fill ? '#e9b34f' : 'none'} vectorEffect="non-scaling-stroke" />
    </g>
  )
}

/** Lotus line drawing, pointing up from (x, y). */
export function Lotus({ x = 0, y = 0, size = 60 }: { x?: number; y?: number; size?: number }) {
  const petals = [
    { a: 0, l: 1, w: 0.34 },
    { a: -26, l: 0.9, w: 0.3 },
    { a: 26, l: 0.9, w: 0.3 },
    { a: -52, l: 0.72, w: 0.26 },
    { a: 52, l: 0.72, w: 0.26 },
    { a: -78, l: 0.5, w: 0.2 },
    { a: 78, l: 0.5, w: 0.2 },
  ]
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {petals.map((p, i) => (
        <path
          key={i}
          data-draw
          vectorEffect="non-scaling-stroke"
          transform={`rotate(${p.a})`}
          d={`M0 0C${-p.w} ${-p.l * 0.35} ${-p.w * 0.55} ${-p.l * 0.8} 0 ${-p.l}C${p.w * 0.55} ${-p.l * 0.8} ${p.w} ${-p.l * 0.35} 0 0Z`}
        />
      ))}
      <path data-draw vectorEffect="non-scaling-stroke" fill="none" d="M-.9 .06Q0 .3 .9 .06" />
    </g>
  )
}

interface CornerProps {
  className?: string
  style?: CSSProperties
  seed?: number
  /** flip horizontally / vertically to fit any corner */
  flipX?: boolean
  flipY?: boolean
  color?: string
  strokeWidth?: number
}

/** Corner arrangement of sprigs and frangipani blooms in gold line. */
export function FloralCorner({ className, style, seed = 3, flipX, flipY, color = 'var(--gold)', strokeWidth = 1.1 }: CornerProps) {
  const sx = flipX ? -1 : 1
  const sy = flipY ? -1 : 1
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 320 320"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g transform={`translate(${flipX ? 320 : 0} ${flipY ? 320 : 0}) scale(${sx} ${sy})`}>
        <Sprig x={6} y={8} rotate={8} length={270} bend={34} leaves={9} leafSize={36} seed={seed} buds />
        <Sprig x={8} y={6} rotate={82} length={250} bend={-30} leaves={8} leafSize={34} seed={seed + 7} />
        <Sprig x={12} y={12} rotate={44} length={170} bend={18} leaves={6} leafSize={28} seed={seed + 13} />
        <Frangipani x={92} y={88} size={44} rotate={12} />
        <Frangipani x={150} y={44} size={26} rotate={40} />
        <Frangipani x={44} y={150} size={28} rotate={-20} />
        <circle data-draw cx={196} cy={120} r={3} />
        <circle data-draw cx={120} cy={196} r={3} />
        <circle data-draw cx={214} cy={100} r={1.8} />
      </g>
    </svg>
  )
}

/** Horizontal floral spray — used above headings and in the closing scene. */
export function FloralSpray({ className, style, color = 'var(--gold)' }: { className?: string; style?: CSSProperties; color?: string }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 600 160"
      fill="none"
      stroke={color}
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <Sprig x={300} y={96} rotate={186} length={250} bend={-26} leaves={8} leafSize={30} seed={21} buds />
      <Sprig x={300} y={96} rotate={-6} length={250} bend={26} leaves={8} leafSize={30} seed={22} buds />
      <Sprig x={300} y={96} rotate={214} length={130} bend={12} leaves={5} leafSize={22} seed={23} />
      <Sprig x={300} y={96} rotate={-34} length={130} bend={-12} leaves={5} leafSize={22} seed={24} />
      <Frangipani x={300} y={86} size={40} rotate={-8} />
      <Frangipani x={250} y={70} size={22} rotate={30} />
      <Frangipani x={352} y={72} size={22} rotate={-30} />
    </svg>
  )
}
