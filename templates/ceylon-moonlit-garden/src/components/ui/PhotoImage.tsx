import type { Photo } from '../../data/types'

interface Props {
  photo: Photo
  className?: string
  sizes?: string
  /** Above-the-fold images load eagerly with high priority; the rest lazy-load. */
  priority?: boolean
  width: number
  height: number
}

export default function PhotoImage({ photo, className, sizes = '100vw', priority = false, width, height }: Props) {
  return (
    <img
      className={className}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={photo.srcSet ? sizes : undefined}
      alt={photo.alt}
      width={width}
      height={height}
      style={photo.position ? { objectPosition: photo.position } : undefined}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      draggable={false}
    />
  )
}
