/*
  Liyawel geometry — the flowing vine-and-scroll language of Kandyan
  temple painting. Vines travel, then roll into tight spirals; leaves are
  pointed with a small hooked tip. Everything is generated as plain path
  strings so it can be stroked, mirrored and drawn with DrawSVG.
*/
export type Pt = [number, number]
const r1 = (n: number) => Math.round(n * 10) / 10
const P = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`

/** Points of a spiral that winds inward from radius r around (cx, cy). */
export function spiralPoints(cx: number, cy: number, r: number, a0: number, turns: number, dir: 1 | -1, steps = 34): Pt[] {
  const pts: Pt[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = a0 + dir * t * turns * Math.PI * 2
    const rr = r * (1 - 0.86 * t)
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr])
  }
  return pts
}

function smooth(pts: Pt[]): string {
  let d = ''
  for (let i = 1; i < pts.length - 1; i++) {
    const m: Pt = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]
    d += `Q${P(pts[i])} ${P(m)}`
  }
  return d + `L${P(pts[pts.length - 1])}`
}

export interface Scroll {
  d: string
  /** sample points (with tangent angle) along the travelling part, for leaves */
  samples: { p: Pt; a: number }[]
}

/**
 * A vine leaving `start` in direction `ang` (degrees) that curls into a spiral
 * around `center` with radius r. dir 1 = clockwise (screen), -1 = anticlockwise.
 */
export function scroll(start: Pt, ang: number, center: Pt, r: number, turns: number, dir: 1 | -1): Scroll {
  const th = Math.atan2(center[1] - start[1], center[0] - start[0])
  const a0 = th - (dir * Math.PI) / 2
  const sp = spiralPoints(center[0], center[1], r, a0, turns, dir)
  const s0 = sp[0]
  const tan = a0 + (dir * Math.PI) / 2
  const dist = Math.hypot(s0[0] - start[0], s0[1] - start[1])
  const k = dist / 2.4
  const ar = (ang * Math.PI) / 180
  const c1: Pt = [start[0] + Math.cos(ar) * k, start[1] + Math.sin(ar) * k]
  const c2: Pt = [s0[0] - Math.cos(tan) * k, s0[1] - Math.sin(tan) * k]
  const samples: { p: Pt; a: number }[] = []
  for (let i = 1; i <= 5; i++) {
    const t = i / 6.2
    const u = 1 - t
    const p: Pt = [
      u ** 3 * start[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * s0[0],
      u ** 3 * start[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * s0[1],
    ]
    const dx = 3 * u * u * (c1[0] - start[0]) + 6 * u * t * (c2[0] - c1[0]) + 3 * t * t * (s0[0] - c2[0])
    const dy = 3 * u * u * (c1[1] - start[1]) + 6 * u * t * (c2[1] - c1[1]) + 3 * t * t * (s0[1] - c2[1])
    samples.push({ p, a: Math.atan2(dy, dx) })
  }
  const d = `M${P(start)}C${P(c1)} ${P(c2)} ${P(s0)}` + smooth(sp)
  return { d, samples }
}

/** Liyawel leaf: a pointed blade whose tip hooks back — at (x, y), pointing along angle a (radians). */
export function leaf(x: number, y: number, a: number, l: number, w: number, hook = 1): string {
  const ca = Math.cos(a)
  const sa = Math.sin(a)
  const T = (lx: number, ly: number) => P([x + lx * ca - ly * sa, y + lx * sa + ly * ca])
  const h = w * 0.55 * hook
  return (
    `M${T(0, 0)}C${T(l * 0.22, -w)} ${T(l * 0.7, -w * 1.05)} ${T(l, -h * 0.2)}` +
    `Q${T(l * 1.04, h * 0.5)} ${T(l * 0.86, h * 0.62)}` +
    `C${T(l * 0.6, w * 0.7)} ${T(l * 0.24, w * 0.75)} ${T(0, 0)}Z`
  )
}

/** Leaves alternating along a scroll's samples. */
export function leavesAlong(s: Scroll, size: number, every = 1, flip = 1): string {
  return s.samples
    .filter((_, i) => i % every === 0)
    .map(({ p, a }, i) => {
      const side = (i % 2 === 0 ? 1 : -1) * flip
      return leaf(p[0], p[1], a + side * 0.95, size * (1 - i * 0.08), size * 0.34, side)
    })
    .join('')
}

/** Front-facing stylised lotus (nelum) — a fan of petals over a cup. */
export function lotusFan(cx: number, cy: number, s: number): string[] {
  const petals: string[] = []
  const spec = [
    [0, 1, 0.3],
    [-24, 0.92, 0.27],
    [24, 0.92, 0.27],
    [-50, 0.76, 0.24],
    [50, 0.76, 0.24],
    [-76, 0.52, 0.2],
    [76, 0.52, 0.2],
  ]
  for (const [deg, l, w] of spec) {
    const a = ((deg - 90) * Math.PI) / 180
    const L = l * s
    const W = w * s
    const ca = Math.cos(a)
    const sa = Math.sin(a)
    const T = (lx: number, ly: number) => P([cx + lx * ca - ly * sa, cy + lx * sa + ly * ca])
    petals.push(`M${T(0, 0)}C${T(L * 0.35, -W)} ${T(L * 0.8, -W * 0.55)} ${T(L, 0)}C${T(L * 0.8, W * 0.55)} ${T(L * 0.35, W)} ${T(0, 0)}Z`)
  }
  return petals
}
