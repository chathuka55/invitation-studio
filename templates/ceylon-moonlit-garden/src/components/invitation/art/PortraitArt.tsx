import { useId } from 'react'
import { Frangipani, Lotus, Sprig } from '../../ui/BotanicalIllustration'

/**
 * Illustrated portrait card used until real photographs are added in
 * data/invitation.ts (bride.portrait / groom.portrait).
 */
export default function PortraitArt({ initial, variant }: { initial: string; variant: 'bride' | 'groom' }) {
  const id = useId().replace(/:/g, '')
  const bride = variant === 'bride'
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Illustrated portrait card with the initial ${initial}`}>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={bride ? '#f3e4da' : '#2a4a3b'} />
          <stop offset="1" stopColor={bride ? '#dccfba' : '#142b22'} />
        </linearGradient>
        <radialGradient id={`${id}light`} cx="0.7" cy="0.2" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity={bride ? 0.55 : 0.14} />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill={`url(#${id}bg)`} />
      <rect width="300" height="400" fill={`url(#${id}light)`} />
      <text
        x="150"
        y="268"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontWeight="300"
        fontSize="250"
        fill={bride ? 'rgba(156,127,72,.22)' : 'rgba(198,166,107,.2)'}
      >
        {initial}
      </text>
      <g fill="none" stroke={bride ? '#9c7f48' : '#c6a66b'} strokeWidth="1.1" strokeLinecap="round" opacity="0.9">
        {bride ? (
          <>
            <Sprig x={40} y={380} rotate={-62} length={260} bend={40} leaves={9} leafSize={30} seed={5} buds />
            <Sprig x={260} y={395} rotate={-118} length={220} bend={-34} leaves={8} leafSize={28} seed={6} />
          </>
        ) : (
          <>
            <Sprig x={30} y={390} rotate={-70} length={250} bend={-30} leaves={9} leafSize={28} seed={8} />
            <Sprig x={275} y={390} rotate={-110} length={250} bend={30} leaves={9} leafSize={28} seed={9} buds />
            <Lotus x={150} y={350} size={62} />
          </>
        )}
      </g>
      {bride ? (
        <>
          <Frangipani x={110} y={150} size={44} rotate={8} mode="fill" id={`${id}a`} />
          <Frangipani x={178} y={118} size={30} rotate={40} mode="fill" id={`${id}b`} />
          <Frangipani x={196} y={318} size={36} rotate={-14} mode="fill" id={`${id}c`} />
        </>
      ) : (
        <>
          <Frangipani x={92} y={112} size={26} rotate={24} mode="fill" id={`${id}a`} />
          <Frangipani x={214} y={170} size={32} rotate={-10} mode="fill" id={`${id}b`} />
        </>
      )}
    </svg>
  )
}
