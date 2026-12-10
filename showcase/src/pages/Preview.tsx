import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Phone, { SCREEN_H, SCREEN_W } from '../components/Phone'
import { templates, type Template } from '../data/templates'
import { studio, whatsappLink } from '../data/studio'

const ease = [0.22, 1, 0.36, 1] as const
type Device = 'phone' | 'desktop'

/** Fit the device into the stage: phones by height, desktops by width. */
function useFit(stage: React.RefObject<HTMLDivElement | null>, device: Device) {
  const [size, setSize] = useState({ phone: 320, desktop: 800 })
  useLayoutEffect(() => {
    const el = stage.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      const narrow = window.innerWidth < 900
      const availH = narrow ? window.innerHeight * 0.78 : window.innerHeight - r.top - 36
      const byH = (availH - 20) / (SCREEN_H / SCREEN_W + 0.1)
      const byW = (r.width - 24) / 1.12
      setSize({ phone: Math.max(220, Math.min(SCREEN_W, byH, byW)), desktop: Math.max(320, r.width) })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [stage, device])
  return size
}

export default function Preview({ t }: { t: Template }) {
  const stage = useRef<HTMLDivElement>(null)
  const [device, setDevice] = useState<Device>('phone')
  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const size = useFit(stage, device)
  const i = templates.indexOf(t)
  const prev = templates[(i - 1 + templates.length) % templates.length]
  const next = templates[(i + 1) % templates.length]
  const order = whatsappLink(`Hello ${studio.name}! I'd like the "${t.name}" invitation.`)

  useEffect(() => {
    setLoading(true)
  }, [t.slug, reloadKey, device])

  const frame = (
    <iframe
      key={`${t.slug}-${reloadKey}-${device}`}
      className="live__frame"
      src={t.path}
      title={`${t.name} — live preview`}
      allow="autoplay; fullscreen; clipboard-write"
      onLoad={() => setLoading(false)}
      style={
        device === 'phone'
          ? { width: SCREEN_W, height: SCREEN_H, transform: `scale(${size.phone / SCREEN_W})` }
          : { width: 1440, height: 900, transform: `scale(${size.desktop / 1440})` }
      }
    />
  )

  return (
    <div className="preview" style={{ ['--accent' as string]: t.accent, ['--t-ink' as string]: t.ink }}>
      <div className="preview__bar">
        <a className="preview__back" href="#designs">
          ← All designs
        </a>
        <div className="preview__nav">
          <a href={`#${prev.slug}`} aria-label={`Previous design: ${prev.name}`}>
            ‹
          </a>
          <span>
            {i + 1} / {templates.length}
          </span>
          <a href={`#${next.slug}`} aria-label={`Next design: ${next.name}`}>
            ›
          </a>
        </div>
      </div>

      <div className="preview__grid">
        <motion.aside className="info" key={t.slug} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }}>
          <p className="eyebrow">
            {t.category === 'traditional' ? 'Traditional' : 'Modern'} design
            {t.sinhala && (
              <span className="si" lang="si">
                {' '}
                · {t.sinhala}
              </span>
            )}
          </p>
          <h1 className="info__name">{t.name}</h1>
          <p className="info__tagline">{t.tagline}</p>
          <p className="info__desc">{t.description}</p>

          <div className="info__actions">
            <a className="sbtn sbtn--solid" href={t.path} target="_blank" rel="noopener noreferrer">
              Open full screen
            </a>
            {order && (
              <a className="sbtn" href={order} target="_blank" rel="noopener noreferrer">
                Order this design
              </a>
            )}
          </div>

          <h2 className="info__h">Palette</h2>
          <ul className="info__palette">
            {t.palette.map((p) => (
              <li key={p.hex}>
                <span style={{ background: p.hex }} />
                {p.name}
              </li>
            ))}
          </ul>

          <h2 className="info__h">The experience</h2>
          <ol className="info__scenes">
            {t.scenes.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>

          <h2 className="info__h">Highlights</h2>
          <ul className="info__tags">
            {t.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </motion.aside>

        <div className="live">
          <div className="live__controls">
            <div className="seg" role="radiogroup" aria-label="Preview device">
              {(['phone', 'desktop'] as Device[]).map((d) => (
                <button key={d} type="button" role="radio" aria-checked={device === d} className={device === d ? 'is-on' : ''} onClick={() => setDevice(d)}>
                  {device === d && <motion.span layoutId="seg-bg" className="seg__bg" transition={{ duration: 0.45, ease }} />}
                  <span>{d === 'phone' ? 'Mobile' : 'Desktop'}</span>
                </button>
              ))}
            </div>
            <button type="button" className="live__replay" onClick={() => setReloadKey((k) => k + 1)}>
              ↻ Replay
            </button>
          </div>

          <div ref={stage} className={`live__stage live__stage--${device}`}>
            <AnimatePresence mode="wait">
              {device === 'phone' ? (
                <motion.div key="phone" className="live__device" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6, ease }}>
                  <Phone width={size.phone} className="live__phone">
                    {frame}
                    {loading && <span className="live__loading">Opening invitation…</span>}
                  </Phone>
                  <p className="live__tip">Tap the envelope, then scroll inside the phone.</p>
                </motion.div>
              ) : (
                <motion.div key="desktop" className="live__device" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.6, ease }}>
                  <div className="browser" style={{ width: size.desktop }}>
                    <div className="browser__bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span>{t.name.toLowerCase().replace(/\s+/g, '-')}.wedding</span>
                    </div>
                    <div className="browser__screen" style={{ height: (size.desktop / 1440) * 900 }}>
                      {frame}
                      {loading && <span className="live__loading">Opening invitation…</span>}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
