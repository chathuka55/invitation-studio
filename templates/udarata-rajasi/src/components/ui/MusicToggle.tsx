import { useSyncExternalStore } from 'react'
import { music } from '../../lib/music'
import { invitation } from '../../data/invitation'
import './chrome.css'

export default function MusicToggle({ visible }: { visible: boolean }) {
  const playing = useSyncExternalStore(music.subscribe, music.isPlaying, () => false)
  return (
    <button
      type="button"
      className={`music-toggle ${playing ? 'is-playing' : ''} ${visible ? 'is-visible' : ''}`}
      onClick={() => music.toggle()}
      aria-pressed={playing}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      title={invitation.music.title}
    >
      <span className="music-toggle__bars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ animationDelay: `${i * -0.23}s` }} />
        ))}
      </span>
      <span className="music-toggle__label">{playing ? 'Music on' : 'Music off'}</span>
    </button>
  )
}
