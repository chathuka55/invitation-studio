import { seeded } from '../../lib/random'

/** Organic, slightly irregular circle (wax / lacquer seal edge). */
export function blob(cx: number, cy: number, r: number, wobble: number, points: number, seed: number): string {
  const rnd = seeded(seed)
  const pts = Array.from({ length: points }, (_, i) => {
    const a = (i / points) * Math.PI * 2
    const rr = r + (rnd() - 0.5) * wobble * 2
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]
  })
  const f = (n: number) => n.toFixed(1)
  let d = ''
  pts.forEach((p, i) => {
    const n = pts[(i + 1) % pts.length]
    if (i === 0) {
      const prev = pts[pts.length - 1]
      d += `M${f((prev[0] + p[0]) / 2)} ${f((prev[1] + p[1]) / 2)}`
    }
    d += `Q${f(p[0])} ${f(p[1])} ${f((p[0] + n[0]) / 2)} ${f((p[1] + n[1]) / 2)}`
  })
  return d + 'Z'
}
