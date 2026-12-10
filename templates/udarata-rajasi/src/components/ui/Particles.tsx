import { useEffect, useRef } from 'react'
import { isLowPower, prefersReducedMotion } from '../../lib/random'

interface Props {
  /** petals: drifting frangipani petals · fireflies: glowing gold motes · dust: fine golden particles */
  kind: 'petals' | 'fireflies' | 'dust'
  density?: number
  className?: string
}

interface P {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  a: number
  va: number
  phase: number
  tint: number
}

/**
 * Lightweight 2D-canvas particle field. A full WebGL scene would add ~150 KB for
 * the same effect, so this stays on canvas: DPR is capped, particle count adapts
 * to screen size and device power, and the loop sleeps while off-screen.
 */
export default function Particles({ kind, density = 1, className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || prefersReducedMotion()) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const low = isLowPower()
    const dpr = Math.min(window.devicePixelRatio || 1, low ? 1 : 1.5)
    let w = 0
    let h = 0
    let parts: P[] = []
    let raf = 0
    let visible = false
    let last = performance.now()

    const make = (initial: boolean): P => {
      const r = Math.random()
      if (kind === 'petals') {
        return {
          x: Math.random() * w,
          y: initial ? Math.random() * h : -20,
          vx: 12 + Math.random() * 22,
          vy: 22 + Math.random() * 26,
          r: 5 + r * 6,
          a: Math.random() * Math.PI * 2,
          va: (Math.random() - 0.5) * 1.6,
          phase: Math.random() * 10,
          tint: Math.random(),
        }
      }
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * (kind === 'dust' ? 8 : 14),
        vy: -(4 + Math.random() * (kind === 'dust' ? 10 : 12)),
        r: kind === 'dust' ? 0.6 + r * 1.4 : 1.2 + r * 2.2,
        a: 0,
        va: 0,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random(),
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const base = kind === 'petals' ? 26 : kind === 'dust' ? 70 : 40
      const count = Math.round(base * density * Math.min(1.3, (w * h) / (1280 * 800)) * (low ? 0.5 : 1)) + 6
      parts = Array.from({ length: count }, () => make(true))
    }

    const drawPetal = (p: P) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.a)
      ctx.scale(1, 0.55 + 0.45 * Math.sin(p.phase))
      const g = ctx.createLinearGradient(-p.r, 0, p.r, 0)
      // lotus pink, jasmine white and a few marigold-gold petals
      const c0 = p.tint < 0.55 ? 'rgba(246,205,198,.95)' : p.tint < 0.85 ? 'rgba(252,246,234,.95)' : 'rgba(232,184,96,.95)'
      const c1 = p.tint < 0.55 ? 'rgba(214,128,120,.92)' : p.tint < 0.85 ? 'rgba(236,222,196,.92)' : 'rgba(196,140,60,.92)'
      g.addColorStop(0, c0)
      g.addColorStop(1, c1)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(-p.r, 0)
      ctx.bezierCurveTo(-p.r * 0.4, -p.r * 0.9, p.r * 0.7, -p.r * 0.7, p.r, 0)
      ctx.bezierCurveTo(p.r * 0.6, p.r * 0.6, -p.r * 0.4, p.r * 0.5, -p.r, 0)
      ctx.fill()
      ctx.restore()
    }

    const drawGlow = (p: P, t: number) => {
      const pulse = kind === 'fireflies' ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.6 + p.phase)) : 0.5 + 0.5 * Math.sin(t + p.phase)
      const rad = p.r * (kind === 'fireflies' ? 5 : 3.2)
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad)
      const c = p.tint > 0.5 ? '233,210,156' : '214,186,120'
      g.addColorStop(0, `rgba(255,246,220,${0.95 * pulse})`)
      g.addColorStop(0.25, `rgba(${c},${0.55 * pulse})`)
      g.addColorStop(1, `rgba(${c},0)`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(p.x, p.y, rad, 0, Math.PI * 2)
      ctx.fill()
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = now / 1000
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = kind === 'petals' ? 'source-over' : 'lighter'
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        if (kind === 'petals') {
          p.phase += dt * 2.2
          p.a += p.va * dt
          p.x += (p.vx + Math.sin(t * 0.7 + p.phase) * 18) * dt
          p.y += p.vy * dt
          if (p.y > h + 20 || p.x > w + 30) parts[i] = { ...make(false), x: Math.random() * w * 1.1 - w * 0.2 }
          else drawPetal(p)
        } else {
          p.x += (p.vx + Math.sin(t * 0.5 + p.phase) * 6) * dt
          p.y += p.vy * dt
          if (p.y < -10) p.y = h + 10
          if (p.x < -10) p.x = w + 10
          if (p.x > w + 10) p.x = -10
          drawGlow(p, t)
        }
      }
      if (visible) raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([entry]) => {
      const was = visible
      visible = entry.isIntersecting
      if (visible && !was) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      } else if (!visible) cancelAnimationFrame(raf)
    })

    const ro = new ResizeObserver(resize)
    resize()
    ro.observe(canvas)
    io.observe(canvas)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [kind, density])

  return <canvas ref={ref} className={`particles ${className}`} aria-hidden="true" />
}
