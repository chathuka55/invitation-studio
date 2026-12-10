import { useId, useMemo } from 'react'
import { seeded, range } from '../../../lib/random'
import { Frangipani } from '../../ui/BotanicalIllustration'
import { fern, leafAt, palm, stars, stringLights, tropicalLeaf } from './geometry'

/*
  The moonlit garden, as five independent SVG layers sharing one 1600×1000 stage.
  Each layer covers its container (xMidYMax slice) so they stay aligned for parallax.
  Key content sits between x≈570 and x≈1030 so portrait phones still see it.
*/

const VB = '0 0 1600 1000'
const AR = 'xMidYMax slice'

interface LayerProps {
  className?: string
}

/* ── Sky: gradient, stars, moon ─────────────────────────────── */
export function SkyLayer({ className = '', moon = { x: 800, y: 610 } }: LayerProps & { moon?: { x: number; y: number } | null }) {
  const id = useId().replace(/:/g, '')
  const mx = moon?.x ?? 800
  const my = moon?.y ?? 260
  const starList = useMemo(() => stars(150, 7, 1600, 640), [])
  return (
    <svg className={`garden-layer ${className}`} viewBox={VB} preserveAspectRatio={AR} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06110c" />
          <stop offset="0.45" stopColor="#0d211a" />
          <stop offset="0.78" stopColor="#173327" />
          <stop offset="1" stopColor="#1d382c" />
        </linearGradient>
        <radialGradient id={`${id}glow`} cx={mx} cy={my} r="560" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e2cc9a" stopOpacity="0.32" />
          <stop offset="0.25" stopColor="#c6a66b" stopOpacity="0.12" />
          <stop offset="1" stopColor="#c6a66b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}moon`} cx="0.38" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.6" stopColor="#f3e6c6" />
          <stop offset="1" stopColor="#dcc694" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill={`url(#${id}sky)`} />
      <g fill="#f7f2e9">
        {starList.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            opacity={s.o}
            className={s.tw ? 'twinkle' : undefined}
            style={s.tw ? { animationDelay: `${s.delay}s` } : undefined}
          />
        ))}
      </g>
      <rect width="1600" height="1000" fill={`url(#${id}glow)`} />
      {moon && (
        <g className="moon" transform={`translate(${mx - 940} ${my - 230})`}>
          <circle cx="940" cy="230" r="118" fill="#f3e6c6" opacity="0.08" />
          <circle cx="940" cy="230" r="92" fill="#f3e6c6" opacity="0.1" />
          <circle cx="940" cy="230" r="72" fill={`url(#${id}moon)`} />
          <g fill="#b9a57a" opacity="0.16">
            <ellipse cx="918" cy="212" rx="16" ry="11" />
            <ellipse cx="962" cy="246" rx="21" ry="13" />
            <ellipse cx="934" cy="262" rx="9" ry="7" />
            <ellipse cx="958" cy="204" rx="7" ry="5" />
          </g>
        </g>
      )}
    </svg>
  )
}

/* ── Far: misty hills and distant palms ─────────────────────── */
export function FarLayer({ className = '' }: LayerProps) {
  const id = useId().replace(/:/g, '')
  const palms = useMemo(
    () => [
      palm(180, 680, 230, 26, 0.85, 11),
      palm(330, 650, 280, -18, 1, 12),
      palm(560, 640, 210, 14, 0.75, 13),
      palm(1080, 630, 250, -22, 0.9, 14),
      palm(1290, 650, 300, 20, 1.05, 15),
      palm(1460, 670, 220, -12, 0.8, 16),
    ],
    [],
  )
  return (
    <svg className={`garden-layer ${className}`} viewBox={VB} preserveAspectRatio={AR} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}hill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b382c" />
          <stop offset="1" stopColor="#11251d" />
        </linearGradient>
        <radialGradient id={`${id}mist`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#dccfba" stopOpacity="0.16" />
          <stop offset="1" stopColor="#dccfba" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 720C180 660 360 690 560 650S900 610 1100 655 1450 625 1600 668V1000H0Z" fill="#163126" />
      <g fill="#132a21" stroke="#132a21" strokeLinecap="round">
        {palms.map((p, i) => (
          <g key={i}>
            <path d={p.trunk} stroke="none" />
            <path d={p.fronds} fill="none" strokeWidth={2.4} />
          </g>
        ))}
      </g>
      <path d="M0 760C220 720 420 742 640 712S1000 700 1220 726 1480 716 1600 735V1000H0Z" fill={`url(#${id}hill)`} />
      <ellipse cx="420" cy="735" rx="520" ry="60" fill={`url(#${id}mist)`} />
      <ellipse cx="1240" cy="720" rx="560" ry="54" fill={`url(#${id}mist)`} />
    </svg>
  )
}

/* ── Mid: frangipani trees, lantern strings, lawn and aisle ─── */
const BRANCHES: { d: string; w: number }[] = [
  { d: 'M0 0C5-80-10-150 10-230', w: 22 },
  { d: 'M8-200C40-260 90-280 140-330', w: 12 },
  { d: 'M10-225C0-290-30-330-40-380', w: 11 },
  { d: 'M40-262C70-330 60-380 80-420', w: 9 },
  { d: 'M110-305C150-320 190-330 220-370', w: 7 },
  { d: 'M5-150C-40-190-80-210-120-240', w: 9 },
]
const TIPS: [number, number][] = [
  [140, -330],
  [-40, -380],
  [80, -420],
  [220, -370],
  [-120, -240],
]

function FrangipaniTree({ transform, seed, idp }: { transform: string; seed: number; idp: string }) {
  const { leaves, blooms } = useMemo(() => {
    const r = seeded(seed)
    let d = ''
    const bl: { x: number; y: number; s: number; a: number }[] = []
    TIPS.forEach(([tx, ty]) => {
      range(8).forEach((i) => {
        const a = ((-170 + i * 22 + (r() - 0.5) * 14) * Math.PI) / 180
        const l = 46 + r() * 30
        d += leafAt(tx, ty, a, l, l * 0.2)
      })
      range(4).forEach(() => {
        bl.push({ x: tx + (r() - 0.5) * 50, y: ty - 12 - r() * 26, s: 10 + r() * 6, a: r() * 72 })
      })
    })
    return { leaves: d, blooms: bl }
  }, [seed])
  return (
    <g transform={transform}>
      <g fill="none" stroke="#11241c" strokeLinecap="round">
        {BRANCHES.map((b, i) => (
          <path key={i} d={b.d} strokeWidth={b.w} />
        ))}
      </g>
      <path d={leaves} fill="#1f3d30" stroke="rgba(167,176,154,.18)" strokeWidth={0.8} />
      {blooms.map((b, i) => (
        <Frangipani key={i} x={b.x} y={b.y} size={b.s} rotate={b.a} mode="fill" id={`${idp}t${seed}b${i}`} />
      ))}
    </g>
  )
}

export function MidLayer({ className = '', lanterns = true }: LayerProps & { lanterns?: boolean }) {
  const id = useId().replace(/:/g, '')
  const strings = useMemo(
    () => [stringLights(60, 250, 1540, 240, 150, 22), stringLights(260, 430, 1340, 440, 70, 14)],
    [],
  )
  const candles = useMemo(() => range(6).flatMap((i) => [[690 - i * 42, 915 + i * 15], [910 + i * 42, 915 + i * 15]]), [])
  return (
    <svg className={`garden-layer ${className}`} viewBox={VB} preserveAspectRatio={AR} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}bulb`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff1c9" stopOpacity="0.95" />
          <stop offset="0.25" stopColor="#e9c77e" stopOpacity="0.45" />
          <stop offset="1" stopColor="#c6a66b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}aisle`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dccfba" stopOpacity="0.28" />
          <stop offset="1" stopColor="#dccfba" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={`${id}lawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a3529" />
          <stop offset="1" stopColor="#0f2219" />
        </linearGradient>
      </defs>

      {lanterns &&
        strings.map((s, i) => (
          <g key={i} opacity={i === 0 ? 1 : 0.8}>
            <path d={s.d} fill="none" stroke="rgba(198,166,107,.35)" strokeWidth={1.2} />
            {s.bulbs.map(([x, y], j) => (
              <g key={j} className="lantern" style={{ animationDelay: `${(j * 0.37) % 3}s` }}>
                <circle cx={x} cy={y + 8} r={i === 0 ? 24 : 18} fill={`url(#${id}bulb)`} />
                <circle cx={x} cy={y + 8} r={i === 0 ? 3.6 : 2.8} fill="#fff4d6" />
              </g>
            ))}
          </g>
        ))}

      <FrangipaniTree transform="translate(470 905) scale(1.25)" seed={31} idp={id} />
      <FrangipaniTree transform="translate(1135 905) scale(-1.2 1.2)" seed={32} idp={id} />

      <path d="M0 880C260 850 520 872 800 862S1340 850 1600 875V1000H0Z" fill={`url(#${id}lawn)`} />
      <g fill="#152d23">
        <ellipse cx="150" cy="880" rx="190" ry="50" />
        <ellipse cx="420" cy="888" rx="160" ry="40" />
        <ellipse cx="1180" cy="886" rx="170" ry="42" />
        <ellipse cx="1460" cy="878" rx="200" ry="52" />
      </g>
      <path d="M716 898H884L1130 1000H470Z" fill={`url(#${id}aisle)`} />
      {candles.map(([x, y], i) => (
        <g key={i} className="lantern" style={{ animationDelay: `${(i * 0.53) % 3}s` }}>
          <circle cx={x} cy={y} r={16} fill={`url(#${id}bulb)`} />
          <rect x={x - 2.5} y={y - 2} width={5} height={9} rx={1} fill="#f3e6c6" />
        </g>
      ))}
    </svg>
  )
}

/* ── Arch: gold double line + floral garland ────────────────── */
const ARCH_LEN = 320 + Math.PI * 160 + 320
function archPoint(u: number): [number, number, number] {
  const s = u * ARCH_LEN
  if (s < 320) return [640, 920 - s, -Math.PI / 2]
  if (s < 320 + Math.PI * 160) {
    const t = (s - 320) / (Math.PI * 160)
    const a = Math.PI + t * Math.PI
    return [800 + Math.cos(a) * 160, 600 + Math.sin(a) * 160, a + Math.PI / 2]
  }
  return [960, 600 + (s - 320 - Math.PI * 160), Math.PI / 2]
}

const CLUSTERS = [0.04, 0.12, 0.2, 0.26, 0.31, 0.35, 0.385, 0.42, 0.455, 0.49, 0.53, 0.57, 0.615, 0.66, 0.72, 0.79, 0.87, 0.96]

export function ArchLayer({ className = '' }: LayerProps) {
  const id = useId().replace(/:/g, '')
  const garland = useMemo(() => {
    const r = seeded(77)
    return CLUSTERS.map((u) => {
      const [x, y] = archPoint(u)
      const heavy = u > 0.28 && u < 0.6 ? 1.35 : 1
      let leaves = ''
      range(Math.round(6 * heavy)).forEach(() => {
        const a = r() * Math.PI * 2
        const l = (22 + r() * 22) * heavy
        leaves += leafAt(x + (r() - 0.5) * 16, y + (r() - 0.5) * 16, a, l, l * 0.32)
      })
      const blooms = range(Math.round(2 + r() * 2 * heavy)).map(() => ({
        x: x + (r() - 0.5) * 34 * heavy,
        y: y + (r() - 0.5) * 34 * heavy,
        s: (10 + r() * 8) * heavy,
        a: r() * 72,
        rose: r() > 0.62,
        blush: r() > 0.5,
      }))
      const dots = range(5).map(() => [x + (r() - 0.5) * 48, y + (r() - 0.5) * 48, 1.6 + r() * 2])
      return { x, y, leaves, blooms, dots }
    })
  }, [])
  return (
    <svg className={`garden-layer ${className}`} viewBox={VB} preserveAspectRatio={AR} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}open`} cx="800" cy="720" r="240" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f7f2e9" stopOpacity="0.34" />
          <stop offset="0.55" stopColor="#e2cc9a" stopOpacity="0.1" />
          <stop offset="1" stopColor="#e2cc9a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M660 920V600A140 140 0 0 1 940 600V920Z" fill={`url(#${id}open)`} />
      <g fill="none" stroke="#c6a66b" strokeLinecap="round" className="arch-lines">
        <path data-draw d="M640 922V600A160 160 0 0 1 960 600V922" strokeWidth={2.2} />
        <path data-draw d="M656 922V600A144 144 0 0 1 944 600V922" strokeWidth={1} opacity={0.7} />
        <path data-draw d="M624 922V604A176 176 0 0 1 976 604V922" strokeWidth={0.8} opacity={0.45} />
        <path data-draw d="M612 922H668M932 922H988" strokeWidth={2} />
      </g>
      {garland.map((c, i) => (
        <g key={i} className="arch-cluster">
          <path d={c.leaves} fill="#24473a" stroke="rgba(198,166,107,.22)" strokeWidth={0.7} />
          {c.blooms.map((b, j) =>
            b.rose ? (
              <g key={j} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`}>
                <circle r={b.s * 0.62} fill={b.blush ? '#ecd3c8' : '#f6eee2'} />
                <path
                  d={`M0 0m${-b.s * 0.12} 0a${b.s * 0.14} ${b.s * 0.14} 0 1 1 ${b.s * 0.24} ${b.s * 0.05}a${b.s * 0.3} ${b.s * 0.3} 0 1 1 ${-b.s * 0.46} ${-b.s * 0.1}a${b.s * 0.46} ${b.s * 0.46} 0 1 1 ${b.s * 0.7} ${b.s * 0.16}`}
                  fill="none"
                  stroke="rgba(150,108,90,.38)"
                  strokeWidth={0.9}
                />
              </g>
            ) : (
              <Frangipani key={j} x={b.x} y={b.y} size={b.s} rotate={b.a} mode="fill" id={`${id}c${i}b${j}`} />
            ),
          )}
          {c.dots.map(([x, y, rr], j) => (
            <circle key={j} cx={x} cy={y} r={rr} fill="#fbf6ea" opacity={0.85} />
          ))}
        </g>
      ))}
      <circle className="arch-target" cx="800" cy="730" r="1" fill="none" />
    </svg>
  )
}

/* ── Foreground: tropical leaves and ferns framing the view ─── */
export function ForegroundLayer({ className = '' }: LayerProps) {
  const id = useId().replace(/:/g, '')
  const art = useMemo(() => {
    const big = [
      tropicalLeaf(-30, 700, -28, 560, 118),
      tropicalLeaf(-60, 960, -52, 520, 104),
      tropicalLeaf(70, 1030, -78, 420, 84),
      tropicalLeaf(1630, 690, 208, 560, 118),
      tropicalLeaf(1660, 950, 232, 520, 104),
      tropicalLeaf(1530, 1030, 258, 420, 84),
    ]
    const ferns = [
      fern(560, 1015, -106, 330, 46, 41),
      fern(610, 1015, -78, 250, -36, 42),
      fern(470, 1015, -128, 300, 30, 43),
      fern(1040, 1015, -74, 330, -46, 44),
      fern(990, 1015, -102, 250, 36, 45),
      fern(1130, 1015, -52, 300, -30, 46),
    ]
    return { big, ferns }
  }, [])
  return (
    <svg className={`garden-layer ${className}`} viewBox={VB} preserveAspectRatio={AR} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#13291f" />
          <stop offset="1" stopColor="#07120d" />
        </linearGradient>
      </defs>
      <g className="fg-ferns" fill="#0b1913" stroke="rgba(226,204,154,.14)" strokeWidth={0.8}>
        {art.ferns.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g className="fg-leaves">
        {art.big.map(([blade, veins], i) => (
          <g key={i}>
            <path d={blade} fill={`url(#${id}leaf)`} stroke="rgba(226,204,154,.18)" strokeWidth={1.2} />
            <path d={veins} fill="none" stroke="rgba(198,166,107,.16)" strokeWidth={1.1} />
          </g>
        ))}
      </g>
      <Frangipani x={575} y={968} size={36} rotate={14} mode="fill" id={`${id}f1`} />
      <Frangipani x={612} y={990} size={24} rotate={50} mode="fill" id={`${id}f2`} />
      <Frangipani x={1032} y={978} size={30} rotate={-22} mode="fill" id={`${id}f3`} />
    </svg>
  )
}
