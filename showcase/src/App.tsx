import { useEffect, useState } from 'react'
import Home from './pages/Home'
import Preview from './pages/Preview'
import { templates } from './data/templates'
import { studio } from './data/studio'

/** Plain-hash routing: #<template-slug> opens a live preview; anything else is the home page. */
function useRoute() {
  const read = () => window.location.hash.replace(/^#/, '')
  const [hash, setHash] = useState(read)
  useEffect(() => {
    const on = () => setHash(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useRoute()
  const t = templates.find((x) => x.slug === hash)

  useEffect(() => {
    if (t) {
      window.scrollTo({ top: 0 })
      document.title = `${t.name} · ${studio.name}`
    } else {
      document.title = `${studio.name} · Digital wedding invitations`
      const el = hash ? document.getElementById(hash) : null
      if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
    }
  }, [t, hash])

  return (
    <>
      <header className="top">
        <a className="brand" href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" />
            <path d="M20 9c-3 4-3 9 0 13 3-4 3-9 0-13zM20 22c-5-3-9-2-11 1 4 2 8 2 11-1zM20 22c5-3 9-2 11 1-4 2-8 2-11-1zM12 28h16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <span className="brand__name">{studio.name}</span>
          <span className="brand__si si" lang="si">
            {studio.sinhala}
          </span>
        </a>
        <nav className="top__nav" aria-label="Main">
          <a href="#designs">Designs</a>
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
        </nav>
      </header>

      <main id="top">{t ? <Preview t={t} /> : <Home />}</main>

      <footer className="foot">
        <p className="foot__brand">
          {studio.name} <span className="si">{studio.sinhala}</span>
        </p>
        <p>{studio.tagline}</p>
        <p className="foot__note">The names, dates and venues in the preview invitations are sample content.</p>
      </footer>
    </>
  )
}
