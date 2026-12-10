import { useId, useMemo, type CSSProperties, type ReactNode } from 'react'
import { leaf, leavesAlong, lotusFan, scroll } from './liyawelGeometry'
import './decorations.css'

/*
  Reusable Liyawel (traditional Sri Lankan vine-scroll) artwork.
  Every drawable stroke carries data-draw so GSAP DrawSVG can animate it.
*/

interface DecoProps {
  /** mark for useSVGDraw: strokes draw themselves on scroll */
  reveal?: boolean
  className?: string
  style?: CSSProperties
  color?: string
  strokeWidth?: number
}

/* ── LiyawelCorner ─────────────────────────────────────────── */
function cornerHalf() {
  const A = scroll([18, 20], -2, [200, 56], 21, 1.6, 1)
  const B = scroll([66, 22], 28, [116, 76], 13, 1.45, -1)
  const C = scroll([150, 32], -40, [170, 14], 6.5, 1.3, 1)
  const D = scroll([108, 30], 60, [96, 50], 6, 1.2, 1)
  return {
    vines: [A.d, B.d, C.d, D.d],
    leaves: leavesAlong(A, 26) + leavesAlong(B, 17, 1, -1),
  }
}

export function LiyawelCorner({ reveal, className = '', style, color = 'var(--gold)', strokeWidth = 1.3, flipX, flipY }: DecoProps & { flipX?: boolean; flipY?: boolean }) {
  const half = useMemo(cornerHalf, [])
  const lotus = useMemo(() => lotusFan(0, 0, 30), [])
  const Half = (
    <>
      {half.vines.map((d, i) => (
        <path key={i} data-draw d={d} />
      ))}
      <path data-draw d={half.leaves} fill="rgba(181,138,67,.14)" />
    </>
  )
  return (
    <svg
      className={`liyawel-corner ${className}`}
      data-reveal={reveal ? 'draw' : undefined}
      style={{ ...style, transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})` }}
      viewBox="0 0 260 260"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path data-draw d="M3 3H258M3 3V258" strokeWidth={strokeWidth * 1.4} />
      <path data-draw d="M10 10H258M10 10V258" strokeWidth={strokeWidth * 0.6} />
      {Half}
      <g transform="matrix(0 1 1 0 0 0)">{Half}</g>
      <path data-draw d="M14 14Q46 40 80 80" />
      <path data-draw d={leaf(42, 38, -0.1, 22, 8) + leaf(38, 42, 1.67, 22, 8, -1)} fill="rgba(181,138,67,.14)" />
      <g transform="translate(88 88) rotate(135)">
        {lotus.map((d, i) => (
          <path key={i} data-draw d={d} fill="rgba(231,168,160,.16)" />
        ))}
      </g>
      <circle data-draw cx="232" cy="24" r="2.4" fill={color} />
      <circle data-draw cx="24" cy="232" r="2.4" fill={color} />
    </svg>
  )
}

/* ── LiyawelDivider ────────────────────────────────────────── */
export function LiyawelDivider({ reveal, className = '', style, color = 'var(--gold)', strokeWidth = 1.2 }: DecoProps) {
  const art = useMemo(() => {
    const v1 = scroll([190, 38], 180, [136, 24], 13, 1.5, 1)
    const v2 = scroll([152, 42], 172, [78, 44], 11, 1.45, -1)
    return { v: [v1.d, v2.d], leaves: leavesAlong(v1, 15, 2) + leavesAlong(v2, 13, 2, -1), lotus: lotusFan(210, 48, 28) }
  }, [])
  const Half = (
    <>
      {art.v.map((d, i) => (
        <path key={i} data-draw d={d} />
      ))}
      <path data-draw d={art.leaves} fill="rgba(181,138,67,.16)" />
      <path data-draw d="M66 44Q40 34 14 36" />
      <circle data-draw cx="9" cy="36" r="2.2" fill={color} />
    </>
  )
  return (
    <svg
      className={`liyawel-divider ${className}`}
      data-reveal={reveal ? 'draw' : undefined}
      style={style}
      viewBox="0 0 420 64"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {Half}
      <g transform="translate(420 0) scale(-1 1)">{Half}</g>
      {art.lotus.map((d, i) => (
        <path key={i} data-draw d={d} fill="rgba(231,168,160,.22)" />
      ))}
      <path data-draw d="M190 50Q210 60 230 50" />
    </svg>
  )
}

/* ── LiyawelBand: a running vine-scroll strip ─────────────── */
export function LiyawelBand({ className = '', style, color = 'var(--gold)' }: DecoProps) {
  const id = useId().replace(/:/g, '')
  const tile = useMemo(() => {
    const c1 = scroll([30, 9], 200, [19, 14], 5.5, 1.3, -1)
    const c2 = scroll([90, 31], 20, [101, 26], 5.5, 1.3, -1)
    return {
      d: 'M0 20C20 2 40 2 60 20S100 38 120 20' + c1.d + c2.d,
      leaves: leaf(44, 11, -0.35, 12, 4.4) + leaf(76, 29, 2.8, 12, 4.4) + leaf(14, 26, 2.2, 9, 3.4, -1) + leaf(106, 14, -0.9, 9, 3.4, -1),
    }
  }, [])
  return (
    <svg className={`liyawel-band ${className}`} style={style} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id={`${id}p`} width="120" height="40" patternUnits="userSpaceOnUse" y="-1">
          <g fill="none" stroke={color} strokeWidth="1.1" strokeLinecap="round">
            <path d={tile.d} />
            <path d={tile.leaves} fill="rgba(181,138,67,.18)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="40" fill={`url(#${id}p)`} />
    </svg>
  )
}

/* ── LiyawelBorder: a framed panel with four corners and bands ─ */
export function LiyawelBorder({
  className = '',
  color = 'var(--gold)',
  corner = 'clamp(84px, 16vw, 170px)',
  band = true,
  inset = 14,
}: {
  className?: string
  color?: string
  corner?: string
  band?: boolean
  inset?: number
}) {
  return (
    <div className={`liyawel-border ${className}`} style={{ inset, ['--corner' as string]: corner }} aria-hidden="true">
      <span className="liyawel-border__rule" style={{ borderColor: color }} />
      <LiyawelCorner className="liyawel-border__c liyawel-border__c--tl" color={color} />
      <LiyawelCorner className="liyawel-border__c liyawel-border__c--tr" color={color} flipX />
      <LiyawelCorner className="liyawel-border__c liyawel-border__c--bl" color={color} flipY />
      <LiyawelCorner className="liyawel-border__c liyawel-border__c--br" color={color} flipX flipY />
      {band && (
        <>
          <LiyawelBand className="liyawel-border__band liyawel-border__band--t" color={color} />
          <LiyawelBand className="liyawel-border__band liyawel-border__band--b" color={color} />
        </>
      )}
    </div>
  )
}

/* ── LiyawelFloralFrame: round medallion with a lotus-petal ring ─ */
export function LiyawelFloralFrame({ children, className = '', color = 'var(--gold)' }: { children: ReactNode; className?: string; color?: string }) {
  const petals = useMemo(() => {
    const n = 32
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 360
      return `rotate(${a} 150 150)`
    })
  }, [])
  return (
    <div className={`floral-frame ${className}`}>
      <div className="floral-frame__media">{children}</div>
      <svg className="floral-frame__ring" viewBox="0 0 300 300" fill="none" stroke={color} strokeWidth="1.1" aria-hidden="true">
        <circle data-draw cx="150" cy="150" r="147" strokeWidth="1.6" />
        <circle data-draw cx="150" cy="150" r="126" />
        <circle data-draw cx="150" cy="150" r="121" strokeWidth="0.7" />
        {petals.map((t, i) => (
          <path key={i} data-draw transform={t} d="M150 6C144 12 143 20 150 26C157 20 156 12 150 6Z" fill="rgba(181,138,67,.25)" />
        ))}
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a} 150 150)`}>
            <circle data-draw cx="150" cy="3" r="3" fill={color} />
          </g>
        ))}
      </svg>
    </div>
  )
}

/* ── ArchFrame: a Kandyan doorway arch around a photograph ─── */
export function ArchFrame({ children, className = '', color = 'var(--gold)' }: { children: ReactNode; className?: string; color?: string }) {
  const art = useMemo(() => {
    const L = scroll([60, 220], -80, [92, 130], 16, 1.5, 1)
    const L2 = scroll([46, 300], -95, [30, 250], 9, 1.3, -1)
    return { vines: [L.d, L2.d], leaves: leavesAlong(L, 18) + leavesAlong(L2, 12, 1, -1), lotus: lotusFan(200, 26, 30) }
  }, [])
  const Side = (
    <>
      {art.vines.map((d, i) => (
        <path key={i} data-draw d={d} />
      ))}
      <path data-draw d={art.leaves} fill="rgba(181,138,67,.18)" />
    </>
  )
  return (
    <div className={`arch-frame ${className}`}>
      <div className="arch-frame__media">{children}</div>
      <svg className="arch-frame__lines" viewBox="0 0 400 520" preserveAspectRatio="none" fill="none" stroke={color} strokeLinecap="round" aria-hidden="true">
        <path data-draw d="M14 520V200A186 186 0 0 1 386 200V520" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path data-draw d="M26 520V200A174 174 0 0 1 374 200V520" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="arch-frame__deco" viewBox="0 0 400 520" fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
        {Side}
        <g transform="translate(400 0) scale(-1 1)">{Side}</g>
        {art.lotus.map((d, i) => (
          <path key={i} data-draw d={d} fill="rgba(231,168,160,.3)" />
        ))}
      </svg>
    </div>
  )
}

/* ── LiyawelOrnament: symmetrical crown motif for headings ─── */
export function LiyawelOrnament({ reveal, className = '', style, color = 'var(--gold)' }: DecoProps) {
  const art = useMemo(() => {
    const s = scroll([100, 60], 200, [60, 34], 12, 1.5, 1)
    const t = scroll([96, 46], 230, [78, 16], 7, 1.3, -1)
    return { v: [s.d, t.d], leaves: leavesAlong(s, 13, 2), lotus: lotusFan(100, 58, 34) }
  }, [])
  const Half = (
    <>
      {art.v.map((d, i) => (
        <path key={i} data-draw d={d} />
      ))}
      <path data-draw d={art.leaves} fill="rgba(181,138,67,.2)" />
    </>
  )
  return (
    <svg className={`liyawel-ornament ${className}`} data-reveal={reveal ? 'draw' : undefined} style={style} viewBox="0 0 200 72" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
      {Half}
      <g transform="translate(200 0) scale(-1 1)">{Half}</g>
      {art.lotus.map((d, i) => (
        <path key={i} data-draw d={d} fill="rgba(231,168,160,.28)" />
      ))}
      <path data-draw d="M78 62Q100 72 122 62" />
    </svg>
  )
}
