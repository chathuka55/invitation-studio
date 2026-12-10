import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger, MQ } from '../../lib/gsap'
import Particles from '../ui/Particles'
import { ArchLayer, FarLayer, ForegroundLayer, MidLayer, SkyLayer } from './art/GardenArt'
import './GardenScene.css'

const LINES = [
  { script: 'Beneath a Ceylon moon', text: 'the garden holds its breath' },
  { script: 'Among frangipani & palms', text: 'two families gather as one' },
  { script: 'Step through the arch', text: 'and into our story' },
]

/**
 * Scene 03 — The Cinematic Garden.
 * A pinned, scroll-scrubbed sequence: layers part in parallax, the arch draws
 * itself and blooms, three lines of verse pass, then the camera travels through
 * the arch into moonlight, which becomes the ivory paper of the next scene.
 */
export default function GardenScene() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = root.current!
      const mm = gsap.matchMedia()

      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile, reduce: MQ.reduce }, (ctx) => {
        if (ctx.conditions?.reduce) {
          section.classList.add('is-static')
          return () => section.classList.remove('is-static')
        }

        // Where the arch's opening sits on screen, from the SVG's slice geometry (no DOM reads).
        const origin = () => {
          const W = section.clientWidth
          const H = section.clientHeight
          const s = Math.max(W / 1600, H / 1000)
          return { x: W / 2, y: H - 270 * s }
        }
        const place = () => {
          const { x, y } = origin()
          gsap.set('.garden__layer', { transformOrigin: `${x}px ${y}px` })
          gsap.set('.garden__light', { left: x, top: y })
        }
        place()
        ScrollTrigger.addEventListener('refreshInit', place)

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: ctx.conditions?.mobile ? '+=240%' : '+=320%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })

        // continuous parallax drift
        tl.to('.garden__sky', { yPercent: -5, duration: 7 }, 0)
          .to('.garden__far', { scale: 1.06, duration: 7 }, 0)
          .to('.garden__mid', { scale: 1.12, duration: 7 }, 0)
          .to('.garden__fg', { scale: 1.22, yPercent: 4, duration: 7 }, 0)
          // arch draws, then blooms
          .from('.arch-lines [data-draw]', { drawSVG: '0%', duration: 3, ease: 'power1.inOut', stagger: 0.15 }, 0.4)
          .from('.arch-cluster', { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.16, ease: 'back.out(2)' }, 1.8)

        // verses
        const lines = gsap.utils.toArray<HTMLElement>('.garden__line')
        const beats = [
          [0.2, 2.1],
          [3.0, 4.8],
          [5.6, 7.8],
        ]
        lines.forEach((line, i) => {
          const [inAt, outAt] = beats[i]
          tl.fromTo(line.children, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.25, ease: 'power2.out' }, inAt)
          if (i < lines.length - 1) tl.to(line.children, { y: -30, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: 'power1.in' }, outAt)
        })

        // through the arch
        tl.to('.garden__line:last-child > *', { autoAlpha: 0, y: -20, duration: 0.5 }, 7.6)
          .to('.garden__arch', { scale: 5.5, duration: 3, ease: 'power2.in' }, 7.4)
          .to('.garden__mid', { scale: 2.4, duration: 3, ease: 'power2.in' }, 7.4)
          .to('.garden__far', { scale: 1.6, duration: 3, ease: 'power2.in' }, 7.4)
          .to('.garden__fg', { scale: 2.6, autoAlpha: 0, duration: 2.2, ease: 'power2.in' }, 7.4)
          .to('.garden .particles', { autoAlpha: 0, duration: 1.5 }, 8)
          .fromTo('.garden__light', { scale: 0.02, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 2.4, ease: 'power2.in' }, 8.1)

        return () => ScrollTrigger.removeEventListener('refreshInit', place)
      })
    },
    { scope: root },
  )

  return (
    <section id="garden" ref={root} className="garden" aria-label="The garden">
      <div className="garden__layer garden__sky">
        <SkyLayer />
      </div>
      <div className="garden__layer garden__far">
        <FarLayer />
      </div>
      <div className="garden__layer garden__mid">
        <MidLayer />
      </div>
      <div className="garden__layer garden__arch">
        <ArchLayer />
      </div>
      <Particles kind="petals" density={0.9} />
      <div className="garden__layer garden__fg">
        <ForegroundLayer />
      </div>
      <div className="garden__fade" aria-hidden="true" />

      <div className="garden__copy">
        {LINES.map((l, i) => (
          <p key={i} className="garden__line">
            <span className="script">{l.script}</span>
            <span className="garden__text">{l.text}</span>
          </p>
        ))}
      </div>

      <div className="garden__light paper" aria-hidden="true" />
    </section>
  )
}
