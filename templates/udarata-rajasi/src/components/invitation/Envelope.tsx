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
            {/* The pocket: side flaps folded in, the bottom flap over them, each casting a soft shadow. */}
            <svg className="renv__pocket" viewBox="0 0 142 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="rk-l" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#b48740" />
                  <stop offset="1" stopColor="#a47736" />
                </linearGradient>
                <linearGradient id="rk-r" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0" stopColor="#b68942" />
                  <stop offset="1" stopColor="#a67937" />
                </linearGradient>
                <linearGradient id="rk-b" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#cfa660" />
                  <stop offset="1" stopColor="#b88c45" />
                </linearGradient>
                <filter id="rk-fold" x="-10%" y="-30%" width="120%" height="160%">
                  <feDropShadow dx="0" dy="-0.6" stdDeviation="1.2" floodColor="#3a1a08" floodOpacity="0.32" />
                </filter>
                <filter id="rk-side" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="0" stdDeviation="1" floodColor="#3a1a08" floodOpacity="0.22" />
                </filter>
              </defs>
              <g filter="url(#rk-side)">
                <path d="M0,0 L63,50.5 Q70,56.5 63,62.5 L0,100 Z" fill="url(#rk-l)" />
                <path d="M142,0 L79,50.5 Q72,56.5 79,62.5 L142,100 Z" fill="url(#rk-r)" />
              </g>
              <path d="M0,100 L61,56 Q71,48.5 81,56 L142,100 Z" fill="url(#rk-b)" filter="url(#rk-fold)" />
              <path d="M9,100 L62.5,61.5 Q71,55.4 79.5,61.5 L133,100" fill="none" stroke="#f0d491" strokeWidth="1" opacity=".6" vectorEffect="non-scaling-stroke" />
              <path d="M11.5,100 L63.3,62.9 Q71,57.4 78.7,62.9 L130.5,100" fill="none" stroke="#7a1e22" strokeWidth="1" opacity=".35" vectorEffect="non-scaling-stroke" />
              <path d="M0,100 L61,56 Q71,48.5 81,56 L142,100" fill="none" stroke="rgba(255,236,190,.55)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path d="M.5,0 V99.5 H141.5 V0" fill="none" stroke="rgba(60,25,8,.3)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="renv__grain" aria-hidden="true" />

            <div className="renv__flap-shadow" aria-hidden="true">
              <span />
            </div>
            <div className="renv__flap" aria-hidden="true">
              <div className="renv__face renv__face--front">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,0 L45,90 Q50,99 55,90 L100,0" fill="none" stroke="rgba(60,25,8,.4)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                  <path d="M4,0 L46.6,84.5 Q50,91 53.4,84.5 L96,0" fill="none" stroke="#f0d491" strokeWidth="1" opacity=".65" vectorEffect="non-scaling-stroke" />
                  <path d="M6.4,0 L47.5,81.5 Q50,86.4 52.5,81.5 L93.6,0" fill="none" stroke="#7a1e22" strokeWidth="1" opacity=".35" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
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
