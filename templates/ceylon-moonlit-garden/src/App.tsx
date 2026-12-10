import { useCallback, useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import Envelope from './components/invitation/Envelope'
import HeroReveal from './components/invitation/HeroReveal'
import GardenScene from './components/invitation/GardenScene'
import CoupleStory from './components/invitation/CoupleStory'
import WeddingDetails from './components/invitation/WeddingDetails'
import VenueSection from './components/invitation/VenueSection'
import RSVPForm from './components/invitation/RSVPForm'
import ClosingScene from './components/invitation/ClosingScene'
import MusicToggle from './components/ui/MusicToggle'
import SceneNav from './components/ui/SceneNav'
import CustomCursor from './components/ui/CustomCursor'
import { useScrollScenes, type SceneLink } from './components/animations/useScrollScenes'

const SCENES: SceneLink[] = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'garden', label: 'The garden' },
  { id: 'story', label: 'Our story' },
  { id: 'details', label: 'The day' },
  { id: 'venue', label: 'The venue' },
  { id: 'rsvp', label: 'RSVP' },
  { id: 'farewell', label: 'Farewell' },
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
    document.fonts?.ready.then(finish).catch(finish)
    if (!document.fonts) finish()
    return () => window.clearTimeout(t)
  }, [timeout])
  return ready
}

export default function App() {
  const fontsReady = useFontsReady()
  const [envelope, setEnvelope] = useState(true)
  const [envelopeKey, setEnvelopeKey] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const active = useScrollScenes(revealed && fontsReady, SCENES, progressRef)

  // Always begin at the envelope, with the page locked until the guest opens it.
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
      <div ref={progressRef} className="progress" aria-hidden="true" />
      <MusicToggle visible={revealed} />
      <SceneNav scenes={SCENES} active={active} visible={revealed} />
      <CustomCursor />

      {envelope && <Envelope key={envelopeKey} onReveal={onReveal} onDone={onDone} />}

      {fontsReady && (
        <main aria-hidden={!revealed} inert={!revealed}>
          <HeroReveal play={revealed} />
          <GardenScene />
          <CoupleStory />
          <WeddingDetails />
          <VenueSection />
          <RSVPForm />
          <ClosingScene onReplay={replay} />
        </main>
      )}
    </>
  )
}
