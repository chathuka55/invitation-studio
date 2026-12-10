import { useId, useMemo, type CSSProperties } from 'react'
import { leaf, lotusFan } from './liyawelGeometry'
import { blob } from './blob'

/* Kandyan symbols drawn as SVG: sun & moon, moonstone, royal seal, painted lotus. */

/** Ira-handa — the sun and moon, a Sri Lankan sign of blessing that lasts "as long as the sun and moon". */
export function SunMoon({ className = '', style, color = 'var(--gold)', reveal }: { className?: string; style?: CSSProperties; color?: string; reveal?: boolean }) {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5)
  return (
    <svg className={className} data-reveal={reveal ? 'draw' : undefined} style={style} viewBox="0 0 220 80" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
      <g transform="translate(46 40)">
        <circle data-draw r="14" fill="rgba(181,138,67,.25)" />
        <circle data-draw r="9" />
        {rays.map((a) => (
          <path key={a} data-draw transform={`rotate(${a})`} d={a % 45 === 0 ? 'M0 -18L3 -24 0 -32 -3 -24Z' : 'M0 -18L2 -22 0 -27 -2 -22Z'} fill="rgba(181,138,67,.4)" />
        ))}
      </g>
      <g transform="translate(174 40)">
        <path data-draw d="M8 -22A24 24 0 1 0 8 22A18 18 0 1 1 8 -22Z" fill="rgba(181,138,67,.25)" />
        <circle data-draw cx="20" cy="-14" r="1.8" fill={color} />
        <circle data-draw cx="24" cy="6" r="1.4" fill={color} />
      </g>
      <path data-draw d="M78 40H96M124 40H142" />
      <path data-draw d="M110 30l8 10-8 10-8-10z" fill="rgba(181,138,67,.3)" />
    </svg>
  )
}

/** Sandakada pahana (moonstone) inspired half-medallion: concentric bands around a lotus. */
export function Moonstone({ className = '', style, color = 'var(--gold)', reveal }: { className?: string; style?: CSSProperties; color?: string; reveal?: boolean }) {
  const bands = useMemo(() => {
    const cx = 200
    const cy = 200
    const flames = Array.from({ length: 21 }, (_, i) => {
      const a = Math.PI + (i / 20) * Math.PI
      const p = (r: number, off = 0) => `${(cx + Math.cos(a + off) * r).toFixed(1)} ${(cy + Math.sin(a + off) * r).toFixed(1)}`
      return `M${p(176, -0.07)}Q${p(196, 0)} ${p(188, 0.05)}Q${p(184, 0.02)} ${p(176, 0.07)}`
    }).join('')
    const dots = Array.from({ length: 30 }, (_, i) => {
      const a = Math.PI + ((i + 0.5) / 30) * Math.PI
      return [cx + Math.cos(a) * 158, cy + Math.sin(a) * 158]
    })
    let vine = ''
    for (let i = 0; i < 16; i++) {
      const a = Math.PI + ((i + 0.5) / 16) * Math.PI
      vine += leaf(cx + Math.cos(a) * 128, cy + Math.sin(a) * 128, a + Math.PI / 2 + (i % 2 ? 0.5 : -0.5), 18, 6, i % 2 ? 1 : -1)
    }
    const petals = Array.from({ length: 18 }, (_, i) => {
      const a = Math.PI + ((i + 0.5) / 18) * Math.PI
      const deg = (a * 180) / Math.PI + 90
      return `translate(${(cx + Math.cos(a) * 84).toFixed(1)} ${(cy + Math.sin(a) * 84).toFixed(1)}) rotate(${deg.toFixed(1)})`
    })
    return { flames, dots, vine, petals, lotus: lotusFan(cx, cy - 4, 46) }
  }, [])
  return (
    <svg className={className} data-reveal={reveal ? 'draw' : undefined} style={style} viewBox="0 0 400 206" fill="none" stroke={color} strokeWidth="1.1" strokeLinecap="round" aria-hidden="true">
      <path data-draw d="M10 200A190 190 0 0 1 390 200" strokeWidth="1.6" />
      <path data-draw d={bands.flames} />
      <path data-draw d="M30 200A170 170 0 0 1 370 200" />
      {bands.dots.map(([x, y], i) => (
        <circle key={i} data-draw cx={x} cy={y} r="2.6" fill="rgba(181,138,67,.5)" />
      ))}
      <path data-draw d="M52 200A148 148 0 0 1 348 200" />
      <path data-draw d="M72 200A128 128 0 0 1 328 200" strokeWidth="0.8" />
      <path data-draw d={bands.vine} fill="rgba(50,99,74,.25)" />
      <path data-draw d="M94 200A106 106 0 0 1 306 200" />
      {bands.petals.map((t, i) => (
        <path key={i} data-draw transform={t} d="M0 -14C-7 -8 -7 6 0 12C7 6 7 -8 0 -14Z" fill="rgba(231,168,160,.3)" />
      ))}
      <path data-draw d="M136 200A64 64 0 0 1 264 200" />
      {bands.lotus.map((d, i) => (
        <path key={i} data-draw d={d} fill="rgba(231,168,160,.35)" />
      ))}
      <path data-draw d="M4 200H396" strokeWidth="1.6" />
    </svg>
  )
}

/** Crimson lacquer seal with the auspicious ශ්‍රී (Sri) in antique gold. */
export function RoyalSeal({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const edge = useMemo(() => blob(100, 100, 92, 5, 42, 21), [])
  const petals = Array.from({ length: 20 }, (_, i) => i * 18)
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}w`} cx="0.36" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#c8473f" />
          <stop offset="0.45" stopColor="#941f25" />
          <stop offset="1" stopColor="#4d1013" />
        </radialGradient>
        <radialGradient id={`${id}g`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#f0d491" />
          <stop offset="0.6" stopColor="#c49a54" />
          <stop offset="1" stopColor="#8a6630" />
        </radialGradient>
      </defs>
      <path d={edge} fill={`url(#${id}w)`} />
      <circle cx="100" cy="100" r="74" fill="none" stroke="#5a1316" strokeWidth="2" opacity="0.6" />
      <g fill={`url(#${id}g)`}>
        {petals.map((a) => (
          <path key={a} transform={`rotate(${a} 100 100)`} d="M100 24C95 30 95 38 100 43C105 38 105 30 100 24Z" />
        ))}
      </g>
      <circle cx="100" cy="100" r="54" fill="none" stroke={`url(#${id}g)`} strokeWidth="2" />
      <circle cx="100" cy="100" r="49" fill="none" stroke={`url(#${id}g)`} strokeWidth="0.8" />
      <text x="100" y="118" textAnchor="middle" fontFamily="Noto Serif Sinhala, serif" fontWeight="600" fontSize="50" fill={`url(#${id}g)`}>
        ශ්‍රී
      </text>
      <ellipse cx="70" cy="56" rx="26" ry="10" fill="#fff" opacity="0.16" transform="rotate(-32 70 56)" />
    </svg>
  )
}

/** Painted lotus (nelum) in side view, with a pad — used as a corner flourish. */
export function LotusDecoration({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const id = useId().replace(/:/g, '')
  const petals = useMemo(() => lotusFan(100, 112, 70), [])
  return (
    <svg className={className} style={style} viewBox="0 0 200 160" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6d3cc" />
          <stop offset="0.6" stopColor="#e7a8a0" />
          <stop offset="1" stopColor="#c9736a" />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4c8a63" />
          <stop offset="1" stopColor="#24503b" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="140" rx="86" ry="16" fill={`url(#${id}l)`} stroke="#b58a43" strokeWidth="1" />
      <path d="M100 140L100 124" stroke="#b58a43" strokeWidth="1" />
      <g stroke="#8a6630" strokeWidth="1" strokeLinejoin="round">
        {petals.map((d, i) => (
          <path key={i} data-draw d={d} fill={`url(#${id}p)`} />
        ))}
      </g>
      <path d="M78 116Q100 126 122 116" fill="none" stroke="#8a6630" strokeWidth="1" />
    </svg>
  )
}
