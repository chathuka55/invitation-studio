import { useRef } from 'react'
import { useTextReveal } from '../animations/useTextReveal'
import DecorativeDivider from './DecorativeDivider'

interface Props {
  script: string
  title: string
  tone?: 'light' | 'dark'
  id?: string
}

/** Script kicker + serif title + drawn divider, revealed on scroll. */
export default function SectionHeading({ script, title, tone = 'light', id }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useTextReveal(ref)
  return (
    <div ref={ref} className={`section-heading section-heading--${tone}`}>
      <p className="script section-heading__script" data-reveal="fade">
        {script}
      </p>
      <h2 id={id} className="display section-heading__title" data-reveal="lines">
        {title}
      </h2>
      <DecorativeDivider className="section-heading__divider" />
    </div>
  )
}
