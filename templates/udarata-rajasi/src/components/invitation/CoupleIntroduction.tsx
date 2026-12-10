import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../../lib/gsap'
import { invitation } from '../../data/invitation'
import type { Person } from '../../data/types'
import SectionHeading from '../ui/SectionHeading'
import PhotoImage from '../ui/PhotoImage'
import { ArchFrame, LiyawelDivider, LiyawelFloralFrame } from '../decorations/Liyawel'
import { LotusDecoration } from '../decorations/KandyanOrnament'
import { useParallax } from '../animations/useParallax'
import './CoupleIntroduction.css'

const ZOOM = 3.4
const ASPECT = 1793 / 2338 // couple photo height / width

/** A round crop of the shared couple photograph, centred on one face. */
function FaceCrop({ person }: { person: Person }) {
  const fx = 1 / ZOOM
  const fy = 1 / (ZOOM * ASPECT)
  const cx = person.faceFocus.x / 100
  const cy = person.faceFocus.y / 100
  const px = ((cx - fx / 2) / (1 - fx)) * 100
  const py = ((cy - fy / 2) / (1 - fy)) * 100
  return (
    <div
      className="face-crop"
      role="img"
      aria-label={`${person.firstName} ${person.lastName}`}
      style={{
        backgroundImage: `url(${invitation.couple.photo.src})`,
        backgroundSize: `${ZOOM * 100}% auto`,
        backgroundPosition: `${px.toFixed(1)}% ${py.toFixed(1)}%`,
      }}
    />
  )
}

function PersonCard({ person, role, roleSi }: { person: Person; role: string; roleSi: string }) {
  return (
    <article className="person">
      <LiyawelFloralFrame className="person__medal">
        <FaceCrop person={person} />
      </LiyawelFloralFrame>
      <div className="person__text">
        <p className="person__role">
          <span className="si" lang="si">
            {roleSi}
          </span>
          <span>{role}</span>
        </p>
        <h3 className="person__name">
          {person.firstName} <em>{person.lastName}</em>
        </h3>
        <p className="person__family">{person.family}</p>
        <p className="person__intro">{person.intro}</p>
      </div>
    </article>
  )
}

/** Scene 04 — The Couple. */
export default function CoupleIntroduction() {
  const root = useRef<HTMLElement>(null)
  useParallax(root)
  const { bride, groom, couple } = invitation

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ motion: `${MQ.desktop}, ${MQ.mobile}` }, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '.couple__hero', start: 'top 75%', once: true } })
          .from('.couple__hero .arch-frame__media', { clipPath: 'inset(100% 0 0 0)', duration: 1.8, ease: 'expo.inOut' })
          .from('.couple__hero .arch-frame__media img', { scale: 1.3, duration: 2.2, ease: 'expo.out' }, 0.4)
          .from('.couple__hero [data-draw]', { drawSVG: '0%', duration: 2.2, ease: 'power2.inOut', stagger: 0.01 }, 0.3)
        gsap.utils.toArray<HTMLElement>('.person').forEach((p) => {
          gsap
            .timeline({ scrollTrigger: { trigger: p, start: 'top 80%', once: true } })
            .from(p.querySelectorAll('.floral-frame__ring [data-draw]'), { drawSVG: '0%', duration: 1.8, stagger: 0.01, ease: 'power2.inOut' })
            .from(p.querySelector('.face-crop'), { scale: 0.6, autoAlpha: 0, duration: 1.4, ease: 'expo.out' }, 0.3)
            .from(p.querySelectorAll('.person__text > *'), { autoAlpha: 0, y: 18, duration: 1, stagger: 0.08 }, 0.4)
        })
        gsap
          .timeline({ scrollTrigger: { trigger: '.couple__message', start: 'top 80%', once: true } })
          .from('.couple__message [data-draw]', { drawSVG: '0%', duration: 2, ease: 'power2.inOut', stagger: 0.01 })
          .from('.couple__message p', { autoAlpha: 0, y: 20, duration: 1.2 }, 0.4)
      })
    },
    { scope: root },
  )

  return (
    <section id="couple" ref={root} className="section couple paper" aria-labelledby="couple-title">
      <LotusDecoration className="couple__lotus couple__lotus--l" />
      <LotusDecoration className="couple__lotus couple__lotus--r" />
      <div className="wrap">
        <SectionHeading sinhala="මනාලිය සහ මනාලයා" title="The bride & the groom" id="couple-title" tone="light" />

        <div className="couple__grid">
          <div className="couple__hero" data-speed="0.4">
            <ArchFrame>
              <PhotoImage photo={couple.photo} width={1400} height={1074} sizes="(max-width: 900px) 90vw, 480px" />
            </ArchFrame>
          </div>
          <div className="couple__people">
            <PersonCard person={bride} role="The Bride" roleSi="මනාලිය" />
            <PersonCard person={groom} role="The Groom" roleSi="මනාලයා" />
          </div>
        </div>

        <div className="couple__message">
          <LiyawelDivider />
          <p>“{couple.message}”</p>
        </div>
      </div>
    </section>
  )
}
