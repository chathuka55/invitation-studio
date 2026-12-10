import { useRef } from 'react'
import { invitation, coupleNames } from '../../data/invitation'
import { weddingDate } from '../../lib/date'
import { music, guestMutedEarlier } from '../../lib/music'
import { useEnvelopeAnimation } from '../animations/useEnvelopeAnimation'
import { LiyawelBorder, LiyawelCorner } from '../decorations/Liyawel'
import { RoyalSeal, SunMoon } from '../decorations/KandyanOrnament'
import './Envelope.css'

/** Scene 01 — The Royal Invitation Envelope. Nothing starts until the guest opens it. */
export default function Envelope({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLElement>(null)
  const open = useEnvelopeAnimation(root, { onReveal, onDone })
  const handleOpen = () => {
    if (invitation.music.playOnOpen && !guestMutedEarlier()) void music.play()
    open()
  }

  return (
    <section ref={root} className="renv-scene wall" aria-label="Your invitation envelope">
      <div className="renv-glow" aria-hidden="true" />
      <div className="renv-frame" aria-hidden="true">
        <LiyawelBorder inset={0} corner="clamp(96px, 22vmin, 200px)" />
      </div>

      <div className="renv-inner">
        <div className="renv-top">
          <p className="si renv-sri" lang="si">
            ශ්‍රී
          </p>
          <p className="eyebrow">A Traditional Kandyan Wedding Invitation</p>
        </div>

        <div className="renv-stage">
          <button type="button" className="renv" onClick={handleOpen} aria-label="Open the invitation">
            <div className="renv__back" aria-hidden="true" />
            <div className="renv__card" aria-hidden="true">
              <LiyawelCorner className="renv__cc renv__cc--tl" />
              <LiyawelCorner className="renv__cc renv__cc--tr" flipX />
              <LiyawelCorner className="renv__cc renv__cc--bl" flipY />
              <LiyawelCorner className="renv__cc renv__cc--br" flipX flipY />
              <div className="renv__card-inner">
                <SunMoon className="renv__sunmoon" />
                <p className="si renv__card-si">ශුභ මංගලම්</p>
                <p className="renv__card-names">{coupleNames}</p>
                <p className="renv__card-date">
                  {weddingDate.dayPadded} · {weddingDate.monthNum} · {weddingDate.year}
                </p>
                <p className="renv__card-place">{invitation.venue.location}</p>
              </div>
            </div>
            <svg className="renv__pocket" viewBox="0 0 142 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="rk-l" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#a87c38" />
                  <stop offset="1" stopColor="#bf9550" />
                </linearGradient>
                <linearGradient id="rk-r" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0" stopColor="#a67a36" />
                  <stop offset="1" stopColor="#c19752" />
                </linearGradient>
                <linearGradient id="rk-b" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#c69c57" />
                  <stop offset="1" stopColor="#ad823e" />
                </linearGradient>
              </defs>
              <polygon points="0,0 71,57 0,100" fill="url(#rk-l)" />
              <polygon points="142,0 71,57 142,100" fill="url(#rk-r)" />
              <polygon points="0,100 71,49 142,100" fill="url(#rk-b)" />
              <polyline points="0,100 71,49 142,100" fill="none" stroke="rgba(80,50,20,.35)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <polyline points="8,100 71,55 134,100" fill="none" stroke="#f0d491" strokeWidth="1" opacity=".55" vectorEffect="non-scaling-stroke" />
              <polyline points="0,0 71,57 142,0" fill="none" stroke="rgba(80,50,20,.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="renv__flap" aria-hidden="true">
              <div className="renv__face renv__face--front" />
              <div className="renv__face renv__face--back" />
            </div>
            <div className="renv__seal" aria-hidden="true">
              <span className="renv__seal-glow" />
              <RoyalSeal />
            </div>
          </button>
        </div>

        <button type="button" className="btn btn--solid renv-cta" onClick={handleOpen}>
          Open Invitation
        </button>
        <p className="si renv-hint" lang="si">
          ආරාධනය විවෘත කරන්න
        </p>
      </div>
    </section>
  )
}
