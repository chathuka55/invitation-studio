import { useId, useMemo } from 'react'
import { range } from '../../../lib/random'
import { Frangipani } from '../../ui/BotanicalIllustration'
import { palm, stars, stringLights } from './geometry'

/**
 * The Botanical Garden Estate at night: a colonial-era Ceylon bungalow with a
 * glowing verandah, tiled roof, reflecting pool, palms and string lights.
 */
export default function VenueArt({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const art = useMemo(
    () => ({
      stars: stars(90, 19, 1600, 330),
      palms: [palm(170, 640, 420, 40, 1.2, 51), palm(330, 650, 330, -30, 1, 52), palm(1300, 650, 360, 30, 1.05, 53), palm(1450, 640, 430, -44, 1.2, 54)],
      lights: [stringLights(300, 360, 800, 300, 70, 12), stringLights(800, 300, 1300, 360, 70, 12)],
    }),
    [],
  )
  const arches = range(9).map((i) => 452 + i * 87)
  return (
    <svg className={className} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of the garden estate at night">
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07120d" />
          <stop offset="0.6" stopColor="#12291f" />
          <stop offset="1" stopColor="#1d382c" />
        </linearGradient>
        <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfb59f" />
          <stop offset="1" stopColor="#8f8775" />
        </linearGradient>
        <linearGradient id={`${id}roof`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3127" />
          <stop offset="1" stopColor="#2b1d18" />
        </linearGradient>
        <linearGradient id={`${id}warm`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3a3" />
          <stop offset="1" stopColor="#c98f3e" />
        </linearGradient>
        <radialGradient id={`${id}spill`} cx="800" cy="600" r="560" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e9c77e" stopOpacity="0.28" />
          <stop offset="1" stopColor="#e9c77e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}bulb`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff1c9" stopOpacity="0.95" />
          <stop offset="0.3" stopColor="#e9c77e" stopOpacity="0.4" />
          <stop offset="1" stopColor="#c6a66b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}pool`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d211a" />
          <stop offset="1" stopColor="#081610" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${id}sky)`} />
      <g fill="#f7f2e9">
        {art.stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
        ))}
      </g>
      <circle cx="1180" cy="150" r="46" fill="#f3e6c6" />
      <circle cx="1180" cy="150" r="110" fill="#f3e6c6" opacity="0.06" />

      {/* distant canopy */}
      <path d="M0 560C120 500 220 530 330 490S520 470 640 500 900 460 1040 490 1300 470 1420 500 1560 480 1600 500V700H0Z" fill="#132a21" />

      {/* building */}
      <rect x="400" y="455" width="800" height="200" fill={`url(#${id}wall)`} />
      <path d="M360 462L520 352H1080L1240 462Z" fill={`url(#${id}roof)`} />
      <g stroke="rgba(0,0,0,.22)" strokeWidth="1">
        {range(10).map((i) => (
          <path key={i} d={`M${380 + i * 4} ${452 - i * 10}H${1220 - i * 4}`} />
        ))}
      </g>
      <path d="M660 462L800 330L940 462Z" fill="#3d2820" />
      <path d="M690 456L800 354L910 456Z" fill="#cfc6b2" />
      <circle cx="800" cy="420" r="16" fill="none" stroke="#9c7f48" strokeWidth="2" />
      <path d="M352 466H1248" stroke="#d9cfb9" strokeWidth="8" />

      <rect x="400" y="470" width="800" height="185" fill={`url(#${id}spill)`} />
      {arches.map((x, i) => (
        <g key={i}>
          <path d={`M${x} 640V540A33 33 0 0 1 ${x + 66} 540V640Z`} fill={`url(#${id}warm)`} opacity={i === 4 ? 1 : 0.85} />
          <path d={`M${x + 33} 507V640M${x} 578H${x + 66}`} stroke="rgba(80,50,20,.35)" strokeWidth="1.5" />
        </g>
      ))}
      <g fill="#ddd3bd">
        {range(10).map((i) => (
          <rect key={i} x={433 + i * 87 - 8} y="488" width="14" height="160" />
        ))}
      </g>
      <rect x="390" y="648" width="820" height="14" fill="#a99f8a" />
      <path d="M720 662H880L900 690H700Z" fill="#b8ae98" />

      {/* string lights */}
      {art.lights.map((s, i) => (
        <g key={i}>
          <path d={s.d} fill="none" stroke="rgba(198,166,107,.45)" strokeWidth="1.2" />
          {s.bulbs.map(([x, y], j) => (
            <g key={j} className="lantern" style={{ animationDelay: `${(j * 0.41) % 3}s` }}>
              <circle cx={x} cy={y + 6} r="20" fill={`url(#${id}bulb)`} />
              <circle cx={x} cy={y + 6} r="3" fill="#fff4d6" />
            </g>
          ))}
        </g>
      ))}

      {/* palms */}
      <g fill="#0d1d16" stroke="#0d1d16" strokeLinecap="round">
        {art.palms.map((p, i) => (
          <g key={i}>
            <path d={p.trunk} stroke="none" />
            <path d={p.fronds} fill="none" strokeWidth="2.8" />
          </g>
        ))}
      </g>

      {/* lawn + reflecting pool */}
      <path d="M0 680C300 666 600 676 800 672S1300 664 1600 680V900H0Z" fill="#142b22" />
      <path d="M560 712H1040L1180 860H420Z" fill={`url(#${id}pool)`} stroke="rgba(198,166,107,.5)" strokeWidth="2" />
      <g opacity="0.5">
        {arches.slice(2, 7).map((x, i) => (
          <rect key={i} x={x + 20 + (x - 800) * 0.15} y={730 + (i % 2) * 4} width="26" height="90" fill={`url(#${id}warm)`} opacity="0.35" />
        ))}
      </g>
      <path d="M600 742H1000M560 790H1040M520 834H1080" stroke="rgba(247,242,233,.06)" strokeWidth="2" />

      {/* frangipani shrubs */}
      <g fill="#1a3529">
        <ellipse cx="300" cy="720" rx="180" ry="60" />
        <ellipse cx="1300" cy="720" rx="180" ry="60" />
        <ellipse cx="80" cy="850" rx="240" ry="90" />
        <ellipse cx="1520" cy="850" rx="240" ry="90" />
      </g>
      {[
        [220, 690],
        [300, 676],
        [370, 700],
        [1240, 694],
        [1320, 678],
        [1380, 702],
        [60, 800],
        [150, 780],
        [1460, 790],
        [1550, 810],
      ].map(([x, y], i) => (
        <Frangipani key={i} x={x} y={y} size={14 + (i % 3) * 4} rotate={i * 23} mode="fill" id={`${id}v${i}`} />
      ))}
    </svg>
  )
}
