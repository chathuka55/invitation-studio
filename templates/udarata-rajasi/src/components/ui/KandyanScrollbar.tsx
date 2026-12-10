import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { leaf, scroll as curl } from '../decorations/liyawelGeometry'
import { scrollToScene, type SceneLink } from '../animations/useScrollScenes'
import './KandyanScrollbar.css'

/** The vine track: a wavering stem with little curls and leaves, generated for any height. */
function useVinePath(h: number) {
  return useMemo(() => {
    if (h < 40) return { stem: '', deco: '' }
    let stem = 'M18 0'
    for (let y = 6; y <= h; y += 6) stem += `L${(18 + Math.sin((y / 70) * Math.PI) * 4).toFixed(1)} ${y}`
    let deco = ''
    let side = 1
    for (let y = 40; y < h - 20; y += 78) {
      const x = 18 + Math.sin((y / 70) * Math.PI) * 4
      deco += curl([x, y], side > 0 ? -40 : 220, [x + side * 9, y - 9], 4.2, 1.3, side > 0 ? 1 : -1).d
      deco += leaf(x, y + 22, side > 0 ? Math.PI * 0.8 : Math.PI * 0.2, 9, 3.4, side)
      side = -side
    }
    return { stem, deco }
  }, [h])
}

/** Traditional clay oil lamp (pahana) with a living flame — the scroll handle. */
function Pahana() {
  return (
    <svg className="kscroll__pahana" viewBox="0 0 44 44" aria-hidden="true">
      <defs>
        <radialGradient id="ks-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe8a8" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#f0b85a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f0b85a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ks-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#e2532b" />
          <stop offset="0.45" stopColor="#f6b443" />
          <stop offset="1" stopColor="#fff3c4" />
        </linearGradient>
        <linearGradient id="ks-clay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c2683f" />
          <stop offset="1" stopColor="#7a3320" />
        </linearGradient>
      </defs>
      <circle className="kscroll__glow" cx="27" cy="13" r="16" fill="url(#ks-glow)" />
      <path className="kscroll__flame" d="M27 4C29.5 8.5 31 11 31 14a4 4 0 0 1-8 0c0-3 1.5-5.5 4-10z" fill="url(#ks-flame)" />
      <path d="M4 22C8 31 16 34 22 34s14-3 17-10L44 19 36 22H6z" fill="url(#ks-clay)" stroke="#b58a43" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M6 22H36" stroke="#d9b56f" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 27c3 1.6 8 2.2 12 1.4" fill="none" stroke="#d9b56f" strokeWidth=".8" strokeLinecap="round" opacity=".8" />
      <path d="M16 34h12l-2 4h-8z" fill="#7a3320" stroke="#b58a43" strokeWidth=".9" />
    </svg>
  )
}

interface Mark {
  id: string
  label: string
  si: string | undefined
  p: number
}

/**
 * A Kandyan scroll bar: a Liyawel vine that fills with gold as the guest scrolls,
 * a lit pahana that can be dragged, and lotus buds marking each scene.
 * Replaces the browser's scrollbar while the invitation is open.
 */
export default function KandyanScrollbar({ scenes, visible, active }: { scenes: SceneLink[]; visible: boolean; active: string }) {
  const track = useRef<HTMLDivElement>(null)
  const lamp = useRef<HTMLDivElement>(null)
  const fill = useRef<SVGSVGElement>(null)
  const [h, setH] = useState(0)
  const [marks, setMarks] = useState<Mark[]>([])
  const vine = useVinePath(h)

  // hide the native scrollbar while ours is showing
  useEffect(() => {
    document.documentElement.classList.toggle('has-kscroll', visible)
    return () => document.documentElement.classList.remove('has-kscroll')
  }, [visible])

  // track height
  useEffect(() => {
    const el = track.current
    if (!el) return
    const ro = new ResizeObserver(() => setH(Math.round(el.clientHeight)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // progress → lamp position + golden fill (no React state per scroll event)
  useEffect(() => {
    if (!visible || !h) return
    const setY = gsap.quickTo(lamp.current, 'y', { duration: 0.35, ease: 'power3.out' })
    const update = (p: number) => {
      setY(p * h)
      if (fill.current) fill.current.style.clipPath = `inset(0 0 ${(100 - p * 100).toFixed(2)}% 0)`
    }
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => update(self.progress) })
    update(st.progress)

    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setMarks(
        scenes
          .map((s): Mark | null => {
            const el = document.getElementById(s.id)
            if (!el) return null
            const box = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el
            const top = box.getBoundingClientRect().top + window.scrollY
            return { id: s.id, label: s.label, si: s.si, p: Math.min(1, Math.max(0, top / max)) }
          })
          .filter((m): m is Mark => m !== null),
      )
    }
    measure()
    ScrollTrigger.addEventListener('refresh', measure)
    return () => {
      st.kill()
      ScrollTrigger.removeEventListener('refresh', measure)
    }
  }, [visible, h, scenes])

  // on phones the bar rests quietly and brightens while the guest scrolls
  useEffect(() => {
    if (!visible) return
    const nav = track.current?.parentElement
    if (!nav) return
    let t = 0
    const wake = () => {
      nav.classList.remove('is-idle')
      window.clearTimeout(t)
      t = window.setTimeout(() => nav.classList.add('is-idle'), 1600)
    }
    wake()
    window.addEventListener('scroll', wake, { passive: true })
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('scroll', wake)
    }
  }, [visible])

  // dragging the lamp, or tapping the vine, scrolls the page
  useEffect(() => {
    const el = track.current
    if (!el || !visible) return
    let dragging = false
    const toScroll = (clientY: number) => {
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (clientY - r.top) / r.height))
      const max = document.documentElement.scrollHeight - window.innerHeight
      window.scrollTo({ top: p * max, behavior: 'auto' })
    }
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest('.kscroll__mark')) return
      dragging = true
      el.setPointerCapture(e.pointerId)
      el.classList.add('is-dragging')
      toScroll(e.clientY)
      e.preventDefault()
    }
    const move = (e: PointerEvent) => dragging && toScroll(e.clientY)
    const up = (e: PointerEvent) => {
      dragging = false
      el.classList.remove('is-dragging')
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [visible])

  return (
    <nav className={`kscroll ${visible ? 'is-visible' : ''}`} aria-label="Scroll through the invitation">
      <div ref={track} className="kscroll__track">
        <svg className="kscroll__vine" viewBox={`0 0 36 ${Math.max(h, 1)}`} style={{ height: h || undefined }} aria-hidden="true">
          <path d={vine.stem} />
          <path d={vine.deco} />
        </svg>
        <svg ref={fill} className="kscroll__vine kscroll__vine--fill" viewBox={`0 0 36 ${Math.max(h, 1)}`} style={{ height: h || undefined }} aria-hidden="true">
          <path d={vine.stem} />
          <path d={vine.deco} />
        </svg>
        {marks.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`kscroll__mark ${active === m.id ? 'is-active' : ''}`}
            style={{ top: `${m.p * 100}%` }}
            onClick={() => scrollToScene(m.id)}
            aria-label={`Go to ${m.label}`}
            aria-current={active === m.id ? 'true' : undefined}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle className="kscroll__mark-bg" cx="10" cy="10" r="9.2" />
              <path d="M10 2C13 6 14 10 10 17 6 10 7 6 10 2Z" />
              <path d="M10 17C6 14 3 11 3 8c3 1 5 4 7 9zM10 17c4-3 7-6 7-9-3 1-5 4-7 9z" />
            </svg>
            <span className="kscroll__label">
              {m.si && (
                <span className="si" lang="si">
                  {m.si}
                </span>
              )}
              {m.label}
            </span>
          </button>
        ))}
        <div ref={lamp} className="kscroll__lamp" aria-hidden="true">
          <Pahana />
        </div>
      </div>
    </nav>
  )
}
