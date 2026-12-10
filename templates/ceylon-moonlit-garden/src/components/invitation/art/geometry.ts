import { seeded, range } from '../../../lib/random'

type Pt = [number, number]
const r1 = (n: number) => Math.round(n * 10) / 10

export function quad(p0: Pt, c: Pt, p2: Pt, t: number): Pt {
  const u = 1 - t
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1]]
}

export function quadAngle(p0: Pt, c: Pt, p2: Pt, t: number): number {
  const dx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p2[0] - c[0])
  const dy = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p2[1] - c[1])
  return Math.atan2(dy, dx)
}

/** Leaf subpath at (x, y) pointing along angle a (radians). */
export function leafAt(x: number, y: number, a: number, l: number, w: number): string {
  const ca = Math.cos(a)
  const sa = Math.sin(a)
  const P = (lx: number, ly: number) => `${r1(x + lx * ca - ly * sa)} ${r1(y + lx * sa + ly * ca)}`
  return `M${P(0, 0)}C${P(l * 0.28, -w)} ${P(l * 0.72, -w * 0.9)} ${P(l, 0)}C${P(l * 0.72, w * 0.9)} ${P(l * 0.28, w)} ${P(0, 0)}Z`
}

/** Coconut palm: tapered curved trunk + feathery fronds (stroke paths). */
export function palm(x: number, baseY: number, height: number, lean: number, s: number, seed: number) {
  const r = seeded(seed)
  const tx = x + lean
  const ty = baseY - height
  const cx = x + lean * 0.15
  const cy = baseY - height * 0.55
  const wb = 9 * s
  const wt = 4.2 * s
  const trunk = `M${r1(x - wb)} ${baseY}Q${r1(cx - wb * 0.8)} ${r1(cy)} ${r1(tx - wt)} ${r1(ty)}L${r1(tx + wt)} ${r1(ty)}Q${r1(cx + wb * 0.8)} ${r1(cy)} ${r1(x + wb)} ${baseY}Z`
  // trunk rings
  let rings = ''
  for (let i = 1; i < 14; i++) {
    const t = i / 14
    const [px, py] = quad([x, baseY], [cx, cy], [tx, ty], t)
    const hw = wb + (wt - wb) * t
    rings += `M${r1(px - hw)} ${r1(py)}q${r1(hw)} ${r1(2.2 * s)} ${r1(hw * 2)} 0`
  }
  let fronds = ''
  const n = 11
  range(n).forEach((i) => {
    const side = i % 2 === 0 ? 1 : -1
    const elev = (-62 + (i / (n - 1)) * 118 + (r() - 0.5) * 14) * (Math.PI / 180)
    const L = (120 + r() * 50) * s * (elev > 0.6 ? 0.85 : 1)
    const droop = L * (0.35 + r() * 0.2)
    const p0: Pt = [tx, ty]
    const dir = (a: number): Pt => [Math.cos(a) * side, Math.sin(a)]
    const [dx, dy] = dir(elev)
    const p2: Pt = [tx + dx * L, ty + dy * L + droop]
    const c: Pt = [tx + dx * L * 0.55, ty + dy * L * 0.55 - L * 0.08]
    fronds += `M${r1(p0[0])} ${r1(p0[1])}Q${r1(c[0])} ${r1(c[1])} ${r1(p2[0])} ${r1(p2[1])}`
    const k = 16
    for (let j = 1; j < k; j++) {
      const t = j / k
      const [px, py] = quad(p0, c, p2, t)
      const a = quadAngle(p0, c, p2, t)
      const ll = L * 0.26 * (1 - t * 0.75) * (0.85 + r() * 0.3)
      for (const off of [0.85, -0.85]) {
        const la = a + off
        const ex = px + Math.cos(la) * ll
        const ey = py + Math.sin(la) * ll + ll * 0.55
        fronds += `M${r1(px)} ${r1(py)}L${r1(ex)} ${r1(ey)}`
      }
    }
  })
  const crown: Pt = [tx, ty]
  return { trunk, rings, fronds, crown }
}

/** Fern frond: rachis with pinnae as filled leaf subpaths. */
export function fern(x: number, y: number, angle: number, L: number, bend: number, seed: number): string {
  const r = seeded(seed)
  const a = (angle * Math.PI) / 180
  const p0: Pt = [x, y]
  const p2: Pt = [x + Math.cos(a) * L, y + Math.sin(a) * L]
  const nx = -Math.sin(a)
  const ny = Math.cos(a)
  const c: Pt = [(x + p2[0]) / 2 + nx * bend, (y + p2[1]) / 2 + ny * bend]
  let d = ''
  const k = 22
  for (let j = 1; j <= k; j++) {
    const t = j / (k + 1)
    const [px, py] = quad(p0, c, p2, t)
    const ta = quadAngle(p0, c, p2, t)
    const len = L * 0.2 * Math.sin(Math.PI * (0.15 + t * 0.85)) * (0.9 + r() * 0.2)
    d += leafAt(px, py, ta - 1.05, len, len * 0.22)
    d += leafAt(px, py, ta + 1.05, len, len * 0.22)
  }
  d += leafAt(p2[0], p2[1], quadAngle(p0, c, p2, 1), L * 0.06, L * 0.015)
  const stem = `M${r1(x)} ${r1(y)}Q${r1(c[0])} ${r1(c[1])} ${r1(p2[0])} ${r1(p2[1])}`
  return d + stem
}

/** Large tropical leaf with midrib and side veins/slits. Returns [blade, veins]. */
export function tropicalLeaf(x: number, y: number, angle: number, L: number, W: number): [string, string] {
  const a = (angle * Math.PI) / 180
  const blade = leafAt(x, y, a, L, W)
  const ca = Math.cos(a)
  const sa = Math.sin(a)
  const P = (lx: number, ly: number) => `${r1(x + lx * ca - ly * sa)} ${r1(y + lx * sa + ly * ca)}`
  let veins = `M${P(0, 0)}L${P(L * 0.96, 0)}`
  for (let i = 1; i < 9; i++) {
    const t = i / 9
    const half = W * 0.85 * Math.sin(Math.PI * Math.min(1, t * 1.05)) * 0.92
    veins += `M${P(L * t, 0)}Q${P(L * (t + 0.05), -half * 0.5)} ${P(L * (t + 0.09), -half)}`
    veins += `M${P(L * t, 0)}Q${P(L * (t + 0.05), half * 0.5)} ${P(L * (t + 0.09), half)}`
  }
  return [blade, veins]
}

/** Catenary-ish string between two points with n bulbs; returns path + bulb points. */
export function stringLights(x1: number, y1: number, x2: number, y2: number, sag: number, n: number) {
  const c: Pt = [(x1 + x2) / 2, Math.max(y1, y2) + sag]
  const d = `M${x1} ${y1}Q${c[0]} ${c[1]} ${x2} ${y2}`
  const bulbs = range(n).map((i) => quad([x1, y1], c, [x2, y2], (i + 0.5) / n))
  return { d, bulbs }
}

/** Organic, slightly irregular circle (wax seal edge). */
export function blob(cx: number, cy: number, r: number, wobble: number, points: number, seed: number): string {
  const rnd = seeded(seed)
  const pts: Pt[] = range(points).map((i) => {
    const a = (i / points) * Math.PI * 2
    const rr = r + (rnd() - 0.5) * wobble * 2
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]
  })
  let d = ''
  pts.forEach((p, i) => {
    const n = pts[(i + 1) % pts.length]
    const m: Pt = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]
    if (i === 0) {
      const prev = pts[pts.length - 1]
      d += `M${r1((prev[0] + p[0]) / 2)} ${r1((prev[1] + p[1]) / 2)}`
    }
    d += `Q${r1(p[0])} ${r1(p[1])} ${r1(m[0])} ${r1(m[1])}`
  })
  return d + 'Z'
}

export function stars(count: number, seed: number, w: number, h: number) {
  const r = seeded(seed)
  return range(count).map((i) => ({
    x: r1(r() * w),
    y: r1(r() * h * (0.25 + 0.75 * r())),
    r: r1(0.5 + r() ** 3 * 1.6),
    o: r1(0.3 + r() * 0.6),
    tw: i % 6 === 0,
    delay: r1(r() * 4),
  }))
}
