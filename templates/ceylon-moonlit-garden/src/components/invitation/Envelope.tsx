import { useRef } from 'react'
import { invitation, coupleNames } from '../../data/invitation'
import { weddingDate } from '../../lib/date'
import { music, guestMutedEarlier } from '../../lib/music'
import { useEnvelopeAnimation } from '../animations/useEnvelopeAnimation'
import { FloralCorner, FloralSpray } from '../ui/BotanicalIllustration'
import WaxSeal from './WaxSeal'
import './Envelope.css'

interface Props {
  onReveal: () => void
  onDone: () => void
}

/** Scene 01 — The Enchanted Envelope. Nothing else starts until the guest opens it. */
export default function Envelope({ onReveal, onDone }: Props) {
  const root = useRef<HTMLElement>(null)
  const open = useEnvelopeAnimation(root, { onReveal, onDone })

  const handleOpen = () => {
    if (invitation.music.playOnOpen && !guestMutedEarlier()) void music.play()
    open()
  }

  return (
    <section ref={root} className="env-scene paper" aria-label="Your invitation envelope">
      <div className="env-scene__light" aria-hidden="true" />
      <div className="env-scene__night night" aria-hidden="true" />

      <FloralCorner className="env-corner env-corner--tl" seed={3} />
      <FloralCorner className="env-corner env-corner--tr" seed={5} flipX />
      <FloralCorner className="env-corner env-corner--bl" seed={7} flipY />
      <FloralCorner className="env-corner env-corner--br" seed={9} flipX flipY />

      <div className="env-scene__inner">
        <div className="env-scene__top">
          <p className="eyebrow">A special invitation awaits you</p>
          <p className="env-scene__names">{coupleNames}</p>
        </div>

        <div className="env-stage">
          <button type="button" className="env" onClick={handleOpen} aria-label="Open the invitation">
            <div className="env__back" aria-hidden="true" />

            <div className="env__card" aria-hidden="true">
              <div className="env__card-inner">
                <FloralSpray className="env__card-spray" color="var(--gold-deep)" />
                <p className="env__card-kicker">The wedding of</p>
                <p className="env__card-names script">{coupleNames}</p>
                <p className="env__card-date">
                  {weddingDate.dayPadded} · {weddingDate.monthNum} · {weddingDate.year}
                </p>
                <p className="env__card-place">{invitation.venue.location}</p>
              </div>
            </div>

            {/* The pocket: side flaps folded in, the bottom flap over them, each casting a soft shadow. */}
            <svg className="env__pocket" viewBox="0 0 142 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="pk-l" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#efe6d4" />
                  <stop offset="1" stopColor="#e2d4bc" />
                </linearGradient>
                <linearGradient id="pk-r" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0" stopColor="#f1e8d8" />
                  <stop offset="1" stopColor="#e4d7c1" />
                </linearGradient>
                <linearGradient id="pk-b" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#f8f2e6" />
                  <stop offset="1" stopColor="#ece2cf" />
                </linearGradient>
                <filter id="pk-fold" x="-10%" y="-30%" width="120%" height="160%">
                  <feDropShadow dx="0" dy="-0.6" stdDeviation="1.2" floodColor="#5c4522" floodOpacity="0.2" />
                </filter>
                <filter id="pk-side" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="0" stdDeviation="1" floodColor="#5c4522" floodOpacity="0.14" />
                </filter>
              </defs>
              <g filter="url(#pk-side)">
                <path d="M0,0 L63,50.5 Q70,56.5 63,62.5 L0,100 Z" fill="url(#pk-l)" />
                <path d="M142,0 L79,50.5 Q72,56.5 79,62.5 L142,100 Z" fill="url(#pk-r)" />
              </g>
              <path d="M0,100 L61,56 Q71,48.5 81,56 L142,100 Z" fill="url(#pk-b)" filter="url(#pk-fold)" />
              <path d="M10,100 L62.5,61.5 Q71,55.4 79.5,61.5 L132,100" fill="none" stroke="#c6a66b" strokeWidth="1" opacity=".55" vectorEffect="non-scaling-stroke" />
              <path d="M0,100 L61,56 Q71,48.5 81,56 L142,100" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path d="M.5,0 V99.5 H141.5 V0" fill="none" stroke="rgba(120,96,60,.18)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="env__grain" aria-hidden="true" />

            <div className="env__flap-shadow" aria-hidden="true">
              <span />
            </div>
            <div className="env__flap" aria-hidden="true">
              <div className="env__flap-face env__flap-front">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,0 L45,90 Q50,99 55,90 L100,0" fill="none" stroke="rgba(120,96,60,.28)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                  <path d="M4,0 L46.6,84.5 Q50,91 53.4,84.5 L96,0" fill="none" stroke="#c6a66b" strokeWidth="1" opacity=".5" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <div className="env__flap-face env__flap-back" />
            </div>

            <div className="env__seal" aria-hidden="true">
              <span className="seal-glow" />
              <span className="seal-half seal-half--l">
                <WaxSeal />
              </span>
              <span className="seal-half seal-half--r">
                <WaxSeal />
              </span>
            </div>
          </button>
        </div>

        <button type="button" className="btn btn--solid env-cta" onClick={handleOpen}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M3 7l9 6 9-6M3 7v11h18V7M3 7l9-4 9 4" />
          </svg>
          Open Invitation
        </button>
        <p className="env-tap">Break the seal to step into the garden</p>
      </div>
    </section>
  )
}
