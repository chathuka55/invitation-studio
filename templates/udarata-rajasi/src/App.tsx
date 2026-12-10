import { useCallback, useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import Envelope from './components/invitation/Envelope'
import RoyalReveal from './components/invitation/RoyalReveal'
import HeritageArtwork from './components/invitation/HeritageArtwork'
import CoupleIntroduction from './components/invitation/CoupleIntroduction'
import StoryTimeline from './components/invitation/StoryTimeline'
import WeddingDetails from './components/invitation/WeddingDetails'
import VenueSection from './components/invitation/VenueSection'
import RSVPForm from './components/invitation/RSVPForm'
import ClosingScene from './components/invitation/ClosingScene'
import MusicToggle from './components/ui/MusicToggle'
import SceneNav from './components/ui/SceneNav'
import KandyanScrollbar from './components/ui/KandyanScrollbar'
import { useScrollScenes, type SceneLink } from './components/animations/useScrollScenes'

const SCENES: SceneLink[] = [
  { id: 'welcome', label: 'Welcome', si: 'ආයුබෝවන්' },
  { id: 'heritage', label: 'The mural', si: 'සිතුවම' },
  { id: 'couple', label: 'The couple', si: 'යුවළ' },
  { id: 'journey', label: 'Our journey', si: 'අපේ කතාව' },
  { id: 'details', label: 'The wedding', si: 'මංගල්‍යය' },
  { id: 'venue', label: 'Venue & map', si: 'ස්ථානය' },
  { id: 'rsvp', label: 'RSVP', si: 'පැමිණීම' },
  { id: 'blessing', label: 'Blessing', si: 'ආශිර්වාද' },
]

function useFontsReady(timeout = 2500) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let done = false
    const finish = () => {
      if (!done) {
        done = true
        setReady(true)
      }
    }
    const t = window.setTimeout(finish, timeout)
    if (document.fonts) document.fonts.ready.then(finish).catch(finish)
    else finish()
    return () => window.clearTimeout(t)
  }, [timeout])
  return ready
}

export default function App() {
  const fontsReady = useFontsReady()
  const [envelope, setEnvelope] = useState(true)
  const [envelopeKey, setEnvelopeKey] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null) // unused: the Kandyan scroll bar shows progress
  const active = useScrollScenes(revealed && fontsReady, SCENES, progressRef)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !revealed)
  }, [revealed])

  const onReveal = useCallback(() => {
    setRevealed(true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])
  const onDone = useCallback(() => setEnvelope(false), [])
  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setRevealed(false)
    setEnvelopeKey((k) => k + 1)
    setEnvelope(true)
  }, [])

  return (
    <>
      <MusicToggle visible={revealed} />
      <SceneNav scenes={SCENES} active={active} visible={revealed} />
      {fontsReady && <KandyanScrollbar scenes={SCENES} visible={revealed} active={active} />}

      {envelope && <Envelope key={envelopeKey} onReveal={onReveal} onDone={onDone} />}

      {fontsReady && (
        <main aria-hidden={!revealed} inert={!revealed}>
          <RoyalReveal play={revealed} />
          <HeritageArtwork />
          <CoupleIntroduction />
          <StoryTimeline />
          <WeddingDetails />
          <VenueSection />
          <RSVPForm />
          <ClosingScene onReplay={replay} />
        </main>
      )}
    </>
  )
}
