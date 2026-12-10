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

            <svg className="env__pocket" viewBox="0 0 142 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="pk-l" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#ece2d0" />
                  <stop offset="1" stopColor="#e3d6c0" />
                </linearGradient>
                <linearGradient id="pk-r" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0" stopColor="#efe6d5" />
                  <stop offset="1" stopColor="#e5d9c4" />
                </linearGradient>
                <linearGradient id="pk-b" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#f6efe2" />
                  <stop offset="1" stopColor="#ebe0cc" />
                </linearGradient>
              </defs>
              <polygon points="0,0 71,57 0,100" fill="url(#pk-l)" />
              <polygon points="142,0 71,57 142,100" fill="url(#pk-r)" />
              <polygon points="0,100 71,49 142,100" fill="url(#pk-b)" />
              <polyline points="0,100 71,49 142,100" fill="none" stroke="rgba(120,96,60,.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <polyline points="0,0 71,57 142,0" fill="none" stroke="rgba(120,96,60,.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <polyline points="9,100 71,55 133,100" fill="none" stroke="#c6a66b" strokeWidth="1" opacity=".55" vectorEffect="non-scaling-stroke" />
            </svg>

            <div className="env__flap" aria-hidden="true">
              <div className="env__flap-face env__flap-front" />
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
