import type { CSSProperties } from 'react'

/** Gold ornamental separator: two flourishes meeting at a small diamond. */
export default function DecorativeDivider({ className = '', style, width = 320 }: { className?: string; style?: CSSProperties; width?: number }) {
  return (
    <svg
      className={`divider ${className}`}
      style={{ width, maxWidth: '80%', margin: '0 auto', ...style }}
      viewBox="0 0 320 28"
      fill="none"
      stroke="var(--gold)"
      strokeWidth={1}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path data-draw d="M8 14H118" />
      <path data-draw d="M202 14H312" />
      <path data-draw d="M118 14c10 0 14-9 24-9 6 0 8 4 4 7-3 2-8 0-6-3" />
      <path data-draw d="M202 14c-10 0-14-9-24-9-6 0-8 4-4 7 3 2 8 0 6-3" />
      <path data-draw d="M118 14c10 0 14 9 24 9 6 0 8-4 4-7" />
      <path data-draw d="M202 14c-10 0-14 9-24 9-6 0-8-4-4-7" />
      <path data-draw d="M160 6l8 8-8 8-8-8z" fill="rgba(198,166,107,.18)" />
      <circle data-draw cx="160" cy="14" r="1.6" fill="var(--gold)" />
      <circle data-draw cx="4" cy="14" r="1.4" />
      <circle data-draw cx="316" cy="14" r="1.4" />
    </svg>
  )
}
