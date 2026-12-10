import { useEffect, useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import { LiyawelCorner } from '../decorations/Liyawel'
import Particles from '../ui/Particles'
import PhotoImage from '../ui/PhotoImage'
import './HeritageArtwork.css'

// The mural film, pre-cut into enhanced WebP frames (denoised, sharpened, 1280×720)
// so scrolling can scrub it frame-accurately — video seeking is unreliable on phones,
// especially iOS and in-app browsers like WhatsApp's. Portrait screens get a set
// cropped to the part of the painting they actually show, so phones download ~40% less.
const toList = (g: Record<string, unknown>) =>
  Object.entries(g)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url as string)
const WIDE = toList(import.meta.glob('../../assets/mural-wide/*.webp', { eager: true, query: '?url', import: 'default' }))
const TALL = toList(import.meta.glob('../../assets/mural-tall/*.webp', { eager: true, query: '?url', import: 'default' }))
/** horizontal span of the full painting that the tall set keeps (crop 230..1050 of 1280) */
const TALL_SPAN = { from: 230 / 1280, width: 820 / 1280 }

/** Coarse-to-fine load order, so an early fast scroll still shows nearby frames. */
function loadOrder(n: number) {
  const seen = new Set<number>()
  const order: number[] = []
  for (const step of [8, 4, 2, 1]) {
    for (let i = 0; i < n; i += step) if (!seen.has(i)) seen.add(i), order.push(i)
  }
  return order
}

const BEATS = [
  { si: 'උඩරට සම්ප්‍රදාය', text: 'A tradition painted on the temple walls of the hill country' },
  { si: 'රන් සහ රතු', text: 'In gold and crimson, two families meet' },
  { si: 'මංගල සේසත යට', text: 'Beneath the royal parasol, a new story begins' },
]

/** Where the phone's narrow window looks during the film (0 = left edge, 1 = right). */
function mobileFocus(p: number) {
  const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t))
  if (p < 0.45) return 0.5
  if (p < 0.68) return lerp(0.5, 0.34, (p - 0.45) / 0.23)
  if (p < 0.88) return lerp(0.34, 0.66, (p - 0.68) / 0.2)
  return lerp(0.66, 0.5, (p - 0.88) / 0.12)
}

/** Scene 03 — The Kandyan Heritage Artwork: the mural comes alive as the guest scrolls. */
export default function HeritageArtwork() {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const images = useRef<(HTMLImageElement | null)[]>([])
  const progress = useRef(0)
  const draw = useRef<() => void>(() => undefined)

  // frame loading: first frame now, the rest when the scene approaches
  const tall = useRef(false)

  useEffect(() => {
    tall.current = window.innerWidth / window.innerHeight < 0.95
    const urls = tall.current ? TALL : WIDE
    const imgs: (HTMLImageElement | null)[] = urls.map(() => null)
    images.current = imgs
    let cancelled = false
    const load = (i: number) =>
      new Promise<void>((res) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          if (!cancelled) {
            imgs[i] = img
            draw.current()
          }
          res()
        }
        img.onerror = () => res()
        img.src = urls[i]
      })
    void load(0)
    let started = false
    const loadAll = async () => {
      if (started) return
      started = true
      const order = loadOrder(urls.length).slice(1)
      let next = 0
      const worker = async () => {
        while (!cancelled && next < order.length) await load(order[next++])
      }
      await Promise.all([worker(), worker(), worker(), worker()])
    }
    const io = new IntersectionObserver((e) => e[0].isIntersecting && void loadAll(), { rootMargin: '200% 0px' })
    if (root.current) io.observe(root.current)
    return () => {
      cancelled = true
      io.disconnect()
    }
  }, [])

  // canvas drawing
  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const nearest = (i: number) => {
      const imgs = images.current
      for (let d = 0; d < imgs.length; d++) {
        if (imgs[i - d]) return imgs[i - d]
        if (imgs[i + d]) return imgs[i + d]
      }
      return null
    }
    const paint = (img: HTMLImageElement, p: number, alpha: number) => {
      const W = c.width
      const H = c.height
      const iw = img.naturalWidth
      const ih = img.naturalHeight
      const portrait = W / H < 1.1
      const zoom = portrait ? 1 : 1 + p * 0.06
      const scale = Math.max(W / iw, H / ih) * zoom
      const sw = W / scale
      const sh = H / scale
      // focus point across the full painting, mapped into this frame set
      let fx = portrait ? mobileFocus(p) : 0.5
      if (tall.current) fx = (fx - TALL_SPAN.from) / TALL_SPAN.width
      const sx = Math.min(iw - sw, Math.max(0, fx * iw - sw / 2))
      const sy = Math.max(0, (ih - sh) / 2)
      ctx.globalAlpha = alpha
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H)
    }
    const render = () => {
      const imgs = images.current
      if (!imgs.length) return
      const p = progress.current
      const f = p * (imgs.length - 1)
      const i0 = Math.floor(f)
      const t = f - i0
      const a = imgs[i0] ?? nearest(i0)
      if (!a) return
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      paint(a, p, 1)
      // cross-fade into the next frame so scrubbing stays smooth between frames
      const b = imgs[i0 + 1]
      if (b && t > 0.02 && imgs[i0]) paint(b, p, t)
      ctx.globalAlpha = 1
    }
    draw.current = render
    const ro = new ResizeObserver(() => {
      const r = c.getBoundingClientRect()
      c.width = Math.round(r.width * dpr)
      c.height = Math.round(r.height * dpr)
      render()
    })
    ro.observe(c)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      const section = root.current!
      const mm = gsap.matchMedia()
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile, reduce: MQ.reduce }, (ctx) => {
        if (ctx.conditions?.reduce) {
          section.classList.add('is-static')
          progress.current = 1
          draw.current()
          return () => section.classList.remove('is-static')
        }
        const state = { p: 0 }
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: ctx.conditions?.mobile ? '+=260%' : '+=320%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
        tl.to(state, {
          p: 1,
          duration: 10,
          onUpdate: () => {
            progress.current = state.p
            draw.current()
          },
        }, 0)
          .fromTo('.heritage__meter i', { scaleY: 0 }, { scaleY: 1, duration: 10 }, 0)
          .from('.heritage .liyawel-corner [data-draw]', { drawSVG: '0%', duration: 3, stagger: 0.004 }, 0)

        const beats = gsap.utils.toArray<HTMLElement>('.heritage__beat')
        const at = [
          [0.4, 2.6],
          [3.6, 5.9],
          [7.0, 10],
        ]
        beats.forEach((b, i) => {
          tl.fromTo(b.children, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.15, ease: 'power2.out' }, at[i][0])
          if (i < beats.length - 1) tl.to(b.children, { y: -20, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: 'power1.in' }, at[i][1])
        })
        ScrollTrigger.addEventListener('refresh', draw.current)
        return () => ScrollTrigger.removeEventListener('refresh', draw.current)
      })
    },
    { scope: root },
  )

  return (
    <section id="heritage" ref={root} className="heritage" aria-label="The Kandyan mural">
      <canvas ref={canvas} className="heritage__canvas" role="img" aria-label="A Kandyan temple-style mural: gold Liyawel vines and lotus flowers grow across a crimson wall, then the bride and groom appear beneath a royal parasol with attendants." />
      <div className="heritage__fallback" aria-hidden="true">
        <PhotoImage photo={invitation.media.muralStill} width={1280} height={720} />
      </div>
      <div className="heritage__shade" aria-hidden="true" />
      <Particles kind="petals" density={0.7} />
      <LiyawelCorner className="heritage__c heritage__c--tl" color="var(--gold-light)" />
      <LiyawelCorner className="heritage__c heritage__c--tr" color="var(--gold-light)" flipX />

      <div className="heritage__copy">
        {BEATS.map((b, i) => (
          <p key={i} className="heritage__beat">
            <span className="si" lang="si">
              {b.si}
            </span>
            <span className="heritage__text">{b.text}</span>
          </p>
        ))}
      </div>
      <div className="heritage__meter" aria-hidden="true">
        <i />
      </div>
    </section>
  )
}
