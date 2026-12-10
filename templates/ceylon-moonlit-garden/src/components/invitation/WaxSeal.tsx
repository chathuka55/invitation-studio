import { useId, useMemo } from 'react'
import { blob } from './art/geometry'
import { invitation } from '../../data/invitation'
import { Sprig } from '../ui/BotanicalIllustration'

/** Champagne-gold wax seal with embossed monogram. Pure SVG. */
export default function WaxSeal({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const edge = useMemo(() => blob(100, 100, 90, 5, 40, 9), [])
  const inner = useMemo(() => blob(100, 100, 80, 2.5, 30, 10), [])
  const [a, k] = invitation.monogram
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}wax`} cx="0.36" cy="0.32" r="0.85">
          <stop offset="0" stopColor="#f0dcaa" />
          <stop offset="0.35" stopColor="#d2b377" />
          <stop offset="0.75" stopColor="#a8864a" />
          <stop offset="1" stopColor="#7b5f31" />
        </radialGradient>
        <radialGradient id={`${id}well`} cx="0.62" cy="0.68" r="0.8">
          <stop offset="0" stopColor="#e6cd95" />
          <stop offset="0.6" stopColor="#bf9e60" />
          <stop offset="1" stopColor="#8d6f3b" />
        </radialGradient>
        <filter id={`${id}emboss`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b" />
          <feSpecularLighting in="b" surfaceScale="2.4" specularConstant="0.8" specularExponent="18" lightingColor="#fff5dc" result="s">
            <feDistantLight azimuth="225" elevation="42" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="sc" />
          <feComposite in="SourceGraphic" in2="sc" operator="arithmetic" k1="0" k2="1" k3="0.55" k4="0" />
        </filter>
      </defs>
      <path d={edge} fill={`url(#${id}wax)`} />
      <path d={inner} fill={`url(#${id}well)`} />
      <circle cx="100" cy="100" r="62" fill="none" stroke="#8a6c38" strokeWidth="1.4" opacity="0.7" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="#f3e3b8" strokeWidth="0.8" opacity="0.55" />
      <g filter={`url(#${id}emboss)`}>
        <g fill="none" stroke="#8a6c38" strokeWidth="1.3" strokeLinecap="round" opacity="0.85">
          <Sprig x={56} y={138} rotate={-28} length={46} bend={6} leaves={4} leafSize={11} seed={3} />
          <Sprig x={144} y={138} rotate={208} length={46} bend={-6} leaves={4} leafSize={11} seed={4} />
        </g>
        <text x="72" y="114" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="46" fontWeight="500" fill="#8a6c38">
          {a}
        </text>
        <text x="100" y="112" textAnchor="middle" fontFamily="Great Vibes, cursive" fontSize="30" fill="#8a6c38">
          &amp;
        </text>
        <text x="128" y="114" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="46" fontWeight="500" fill="#8a6c38">
          {k}
        </text>
      </g>
      <ellipse cx="72" cy="58" rx="26" ry="11" fill="#fff8e6" opacity="0.28" transform="rotate(-30 72 58)" />
    </svg>
  )
}
