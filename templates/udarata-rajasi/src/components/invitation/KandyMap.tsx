import { useMemo } from 'react'
import { invitation } from '../../data/invitation'
import { LiyawelCorner } from '../decorations/Liyawel'
import { lotusFan } from '../decorations/liyawelGeometry'

/**
 * An illustrated, hand-painted-style map of Kandy around the lake, with the
 * venue pinned. Illustrative only — the directions buttons use the exact coordinates.
 */
export default function KandyMap() {
  const lotus = useMemo(() => lotusFan(0, -2, 9), [])
  const hills = useMemo(
    () =>
      [0, 1, 2, 3].map((i) => {
        const o = i * 16
        return `M${-20 + o} ${90 + o}C${80 + o} ${40 + o} ${150 + o} ${110 - o} ${240} ${70 + o * 0.6}S${420 - o} ${20 + o} ${620} ${60 + o}`
      }),
    [],
  )
  return (
    <div className="kmap">
      <svg viewBox="0 0 600 420" role="img" aria-label={`Illustrated map of Kandy showing ${invitation.venue.name} beside Kandy Lake, near the Temple of the Tooth`}>
        <defs>
          <linearGradient id="km-lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fa898" />
            <stop offset="1" stopColor="#4f7d6c" />
          </linearGradient>
          <pattern id="km-ripple" width="24" height="10" patternUnits="userSpaceOnUse">
            <path d="M0 6q6-4 12 0t12 0" fill="none" stroke="rgba(244,233,210,.35)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="420" fill="#ead8b2" />
        <g fill="none" stroke="rgba(50,99,74,.28)" strokeWidth="1.2">
          {hills.map((d, i) => (
            <path key={i} d={d} />
          ))}
          {hills.map((d, i) => (
            <path key={`b${i}`} d={d} transform="translate(0 300) scale(1 -.6)" />
          ))}
        </g>
        {/* trees */}
        <g fill="rgba(50,99,74,.45)">
          {[
            [60, 330],
            [90, 350],
            [520, 110],
            [548, 130],
            [130, 110],
            [470, 360],
            [500, 380],
            [40, 120],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="9" />
          ))}
        </g>
        {/* roads */}
        <g fill="none" stroke="#b9925a" strokeLinecap="round">
          <path d="M0 214C60 210 120 200 170 206S250 186 300 172 400 160 600 150" strokeWidth="7" opacity=".55" />
          <path d="M0 214C60 210 120 200 170 206S250 186 300 172 400 160 600 150" strokeWidth="1.2" strokeDasharray="6 6" stroke="#f4e9d2" />
          <path d="M160 230C150 280 170 330 140 420" strokeWidth="5" opacity=".5" />
          <path d="M150 196C175 220 210 290 230 300S420 300 470 288 520 250 600 260" strokeWidth="4" opacity=".45" />
        </g>
        {/* lake */}
        <path d="M182 232C222 200 302 190 362 205S462 228 474 250C460 272 404 270 352 264S232 270 192 260C170 252 168 242 182 232Z" fill="url(#km-lake)" stroke="#8a6630" strokeWidth="1.4" />
        <path d="M182 232C222 200 302 190 362 205S462 228 474 250C460 272 404 270 352 264S232 270 192 260C170 252 168 242 182 232Z" fill="url(#km-ripple)" />
        <text x="320" y="238" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="17" fill="#f4e9d2">
          Kandy Lake
        </text>

        {/* Temple of the Tooth */}
        <g transform="translate(262 168)">
          <rect x="-18" y="-6" width="36" height="16" fill="#f4e9d2" stroke="#8a6630" />
          <path d="M-22 -6L0 -20 22 -6Z" fill="#941f25" stroke="#8a6630" />
          <path d="M-8 -20L0 -30 8 -20Z" fill="#b58a43" stroke="#8a6630" />
          <path d="M-12 10V-2M-4 10V-2M4 10V-2M12 10V-2" stroke="#8a6630" />
        </g>
        <text x="262" y="134" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fontWeight="500" fill="#35251d">
          Sri Dalada Maligawa
        </text>
        <text x="262" y="148" textAnchor="middle" fontFamily="Noto Serif Sinhala, serif" fontSize="11" fill="#941f25">
          ශ්‍රී දළදා මාළිගාව
        </text>

        {/* railway station */}
        <g transform="translate(74 196)">
          <rect x="-14" y="-10" width="28" height="18" rx="2" fill="#35251d" />
          <path d="M-10 -4H10M-6 8l-4 6M6 8l4 6" stroke="#f4e9d2" strokeWidth="1.4" />
        </g>
        <text x="74" y="236" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fontWeight="500" fill="#35251d">
          Kandy Station
        </text>

        {/* venue pin */}
        <g transform="translate(462 296)">
          <circle className="kmap__pulse" r="14" fill="none" stroke="#941f25" strokeWidth="2" />
          <circle className="kmap__pulse kmap__pulse--2" r="14" fill="none" stroke="#941f25" strokeWidth="2" />
          <path d="M0 0C-14 -16 -18 -24 -18 -32A18 18 0 0 1 18 -32C18 -24 14 -16 0 0Z" fill="#941f25" stroke="#67191c" strokeWidth="1.5" />
          <g transform="translate(0 -32)" fill="rgba(231,168,160,.95)" stroke="#d9b56f" strokeWidth=".7">
            {lotus.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </g>
        <g transform="translate(462 330)">
          <rect x="-112" y="0" width="224" height="40" fill="#67191c" stroke="#b58a43" />
          <text y="17" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="15" fontWeight="500" fill="#f4e9d2">
            {invitation.venue.name}
          </text>
          <text y="32" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9.5" letterSpacing="1.5" fill="#d9b56f">
            {invitation.venue.addressLines[0].toUpperCase()}
          </text>
        </g>

        {/* compass + title cartouche */}
        <g transform="translate(540 60)" stroke="#8a6630" fill="none">
          <circle r="26" />
          <circle r="20" strokeWidth=".6" />
          <path d="M0 -34L6 0 0 34 -6 0Z" fill="rgba(148,31,37,.8)" />
          <path d="M-34 0L0 5 34 0 0 -5Z" fill="rgba(181,138,67,.5)" />
          <text y="-38" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10" stroke="none" fill="#35251d">
            N
          </text>
        </g>
        <g transform="translate(64 52)">
          <text textAnchor="start" fontFamily="Noto Serif Sinhala, serif" fontSize="22" fontWeight="600" fill="#941f25">
            මහනුවර
          </text>
          <text y="22" fontFamily="DM Sans, sans-serif" fontSize="10.5" letterSpacing="3" fill="#35251d">
            KANDY · SRI LANKA
          </text>
        </g>
      </svg>
      <LiyawelCorner className="kmap__c kmap__c--tl" color="#8a6630" />
      <LiyawelCorner className="kmap__c kmap__c--br" color="#8a6630" flipX flipY />
    </div>
  )
}
