import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import SectionHeading from '../ui/SectionHeading'
import { leaf, lotusFan, scroll } from '../decorations/liyawelGeometry'
import { LiyawelDivider } from '../decorations/Liyawel'
import './StoryTimeline.css'

/** A vertical Liyawel vine of any height: a wavering stem with curls and leaves to either side. */
function useVine(h: number) {
  return useMemo(() => {
    if (h < 50) return { stem: '', curls: '', leaves: '' }
    let stem = 'M40 0'
    for (let y = 8; y <= h; y += 8) stem += `L${(40 + Math.sin((y / 140) * Math.PI) * 12).toFixed(1)} ${y}`
    let curls = ''
    let leaves = ''
    let side = 1
    for (let y = 90; y < h - 40; y += 150) {
      const x = 40 + Math.sin((y / 140) * Math.PI) * 12
      const c = scroll([x, y], side > 0 ? -30 : 210, [x + side * 24, y - 22], 9, 1.4, side > 0 ? 1 : -1)
      curls += c.d
      leaves += leaf(x, y + 30, side > 0 ? Math.PI * 0.85 : Math.PI * 0.15, 20, 7, side) + leaf(x, y + 62, side > 0 ? 0.35 : Math.PI - 0.35, 16, 5.5, -side)
      side = -side
    }
    return { stem, curls, leaves }
  }, [h])
}

/** Scene 05 — Our Journey. */
export default function StoryTimeline() {
  const root = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const [h, setH] = useState(0)
  const vine = useVine(h)
  const lotus = useMemo(() => lotusFan(20, 26, 15), [])

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setH(Math.round(el.offsetHeight)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      if (!h) return
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '.journey__list', start: 'top 70%', end: 'bottom 65%', scrub: 0.8 } })
          .fromTo('.journey__stem', { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', duration: 10 }, 0)
          .from('.journey__curls, .journey__leaves', { drawSVG: '0%', ease: 'none', duration: 10 }, 0)
        gsap.utils.toArray<HTMLElement>('.moment').forEach((m) => {
          const fromX = m.classList.contains('moment--r') ? 50 : -50
          gsap
            .timeline({ scrollTrigger: { trigger: m, start: 'top 72%', toggleActions: 'play none none reverse' } })
            .from(m.querySelector('.moment__node'), { scale: 0, rotation: -90, duration: 0.8, ease: 'back.out(2.2)' })
            .from(m.querySelector('.moment__year'), { autoAlpha: 0, y: 24, duration: 0.9 }, 0.1)
            .from(m.querySelector('.moment__card'), { autoAlpha: 0, x: fromX, duration: 1.1, ease: 'expo.out' }, 0.15)
        })
      })
    },
    { scope: root, dependencies: [h], revertOnUpdate: true },
  )

  return (
    <section id="journey" ref={root} className="section journey wall" aria-labelledby="journey-title">
      <div className="wrap">
        <SectionHeading sinhala="අපේ කතාව" title="Our journey" id="journey-title" />
        <div className="journey__body">
          <svg className="journey__vine" viewBox={`0 0 80 ${Math.max(h, 1)}`} style={{ height: h || undefined }} fill="none" stroke="var(--gold)" strokeLinecap="round" aria-hidden="true">
            <path className="journey__stem" d={vine.stem} strokeWidth="1.6" />
            <path className="journey__curls" d={vine.curls} strokeWidth="1.2" />
            <path className="journey__leaves" d={vine.leaves} strokeWidth="1" fill="rgba(181,138,67,.16)" />
          </svg>
          <ol ref={listRef} className="journey__list">
            {invitation.story.map((m, i) => (
              <li key={m.year} className={`moment ${i % 2 ? 'moment--r' : 'moment--l'}`}>
                <span className="moment__node" aria-hidden="true">
                  <svg viewBox="0 0 40 40">
                    <circle cx="20" cy="20" r="18" fill="var(--kandyan-red)" stroke="var(--gold)" strokeWidth="1.4" />
                    {lotus.map((d, j) => (
                      <path key={j} d={d} fill="rgba(231,168,160,.75)" stroke="var(--gold)" strokeWidth=".6" />
                    ))}
                  </svg>
                </span>
                <span className="moment__year">{m.year}</span>
                <div className="moment__card paper">
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <LiyawelDivider className="journey__end" reveal />
      </div>
    </section>
  )
}
