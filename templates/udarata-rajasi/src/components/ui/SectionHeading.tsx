import { useRef } from 'react'
import { useSVGDraw } from '../animations/useSVGDraw'
import { LiyawelDivider, LiyawelOrnament } from '../decorations/Liyawel'

interface Props {
  sinhala: string
  title: string
  id?: string
  tone?: 'light' | 'dark'
}

/** Ornament + Sinhala heading + English title + Liyawel divider. */
export default function SectionHeading({ sinhala, title, id, tone = 'dark' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useSVGDraw(ref)
  return (
    <div ref={ref} className={`heading heading--${tone}`}>
      <LiyawelOrnament className="heading__orn" reveal />
      <p className="si heading__si" data-reveal="fade">
        {sinhala}
      </p>
      <h2 id={id} className="display heading__title" data-reveal="lines">
        {title}
      </h2>
      <LiyawelDivider className="heading__div" reveal />
    </div>
  )
}
