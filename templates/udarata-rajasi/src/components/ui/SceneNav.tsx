import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { scrollToScene, type SceneLink } from '../animations/useScrollScenes'
import { invitation } from '../../data/invitation'
import './chrome.css'

interface Props {
  scenes: SceneLink[]
  active: string
  visible: boolean
}

/** Desktop: a gold dot rail with labels. Mobile: a monogram button that opens a stationery-style menu. */
export default function SceneNav({ scenes, active, visible }: Props) {
  const [open, setOpen] = useState(false)
  const go = (id: string) => {
    setOpen(false)
    // let the sheet close before scrolling
    window.setTimeout(() => scrollToScene(id), open ? 280 : 0)
  }
  const [a, k] = [invitation.bride.firstName[0], invitation.groom.firstName[0]]

  return (
    <>
      <nav className={`scene-rail ${visible ? 'is-visible' : ''}`} aria-label="Invitation sections">
        <ol>
          {scenes.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className={active === s.id ? 'is-active' : ''}
                aria-current={active === s.id ? 'true' : undefined}
                onClick={() => go(s.id)}
              >
                <span className="scene-rail__label">{s.label}</span>
                <span className="scene-rail__dot" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <button
        type="button"
        className={`menu-button ${visible ? 'is-visible' : ''}`}
        aria-expanded={open}
        aria-controls="scene-sheet"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="menu-button__mono" aria-hidden="true">
          {a}
          <em>&amp;</em>
          {k}
        </span>
        <span className="menu-button__label">{open ? 'Close' : 'Menu'}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="scene-sheet"
            className="scene-sheet wall"
            role="dialog"
            aria-modal="true"
            aria-label="Invitation sections"
            initial={{ clipPath: 'circle(0% at 40px 40px)' }}
            animate={{ clipPath: 'circle(150% at 40px 40px)' }}
            exit={{ clipPath: 'circle(0% at 40px 40px)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
          >
            <ol>
              {scenes.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button type="button" onClick={() => go(s.id)} className={active === s.id ? 'is-active' : ''}>
                    <span className="scene-sheet__num">{String(i + 1).padStart(2, '0')}</span>
                    {s.label}
                  </button>
                </motion.li>
              ))}
            </ol>
            <p className="scene-sheet__foot">{`${invitation.bride.sinhalaName} & ${invitation.groom.sinhalaName}`}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
