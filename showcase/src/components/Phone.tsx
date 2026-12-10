import { forwardRef, type CSSProperties, type ReactNode } from 'react'

export const SCREEN_W = 390
export const SCREEN_H = 844

interface Props {
  /** rendered screen width in px; the frame scales around it */
  width: number
  children: ReactNode
  className?: string
  style?: CSSProperties
}

/** A modern phone body (rounded titanium frame, dynamic island, side buttons). */
const Phone = forwardRef<HTMLDivElement, Props>(function Phone({ width, children, className = '', style }, ref) {
  return (
    <div ref={ref} className={`phone ${className}`} style={{ ...style, ['--w' as string]: `${width}px`, ['--s' as string]: String(width / SCREEN_W) }}>
      <span className="phone__btn phone__btn--a" aria-hidden="true" />
      <span className="phone__btn phone__btn--b" aria-hidden="true" />
      <span className="phone__btn phone__btn--c" aria-hidden="true" />
      <div className="phone__screen">
        {children}
        <span className="phone__island" aria-hidden="true" />
      </div>
    </div>
  )
})

export default Phone
