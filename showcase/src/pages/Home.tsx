import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Phone from '../components/Phone'
import { categories, templates, type Category, type Template } from '../data/templates'
import { studio, whatsappLink } from '../data/studio'

const ease = [0.22, 1, 0.36, 1] as const

function TemplateCard({ t, index }: { t: Template; index: number }) {
  return (
    <motion.article
      layout
      className="card"
      style={{ ['--accent' as string]: t.accent, ['--t-ink' as string]: t.ink }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.8, ease, delay: index * 0.08 }}
    >
      <a className="card__stage" href={`#${t.slug}`} aria-label={`Live preview of ${t.name}`}>
        <span className="card__glow" aria-hidden="true" />
        <Phone width={238} className="card__phone">
          <img className="card__img card__img--a" src={t.posters.hero} alt="" width={390} height={844} loading="lazy" />
          <img className="card__img card__img--b" src={t.posters.scene} alt="" width={390} height={844} loading="lazy" />
        </Phone>
        <span className="card__hint">Live preview →</span>
      </a>
      <div className="card__body">
        <p className="card__kicker">
          {t.category === 'traditional' ? 'Traditional' : 'Modern'}
          {t.sinhala && (
            <span className="si" lang="si">
              {t.sinhala}
            </span>
          )}
        </p>
        <h3 className="card__name">{t.name}</h3>
        <p className="card__tagline">{t.tagline}</p>
        <ul className="card__swatches" aria-label="Colour palette">
          {t.palette.map((p) => (
            <li key={p.hex} style={{ background: p.hex }} title={p.name} />
          ))}
        </ul>
        <ul className="card__tags">
          {t.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="card__actions">
          <a className="sbtn sbtn--solid" href={`#${t.slug}`}>
            Preview on phone
          </a>
          <a className="sbtn" href={t.path} target="_blank" rel="noopener noreferrer">
            Open full screen
          </a>
        </div>
      </div>
    </motion.article>
  )
}

const FEATURES = [
  ['Opens like a real envelope', 'A tap breaks the seal, the flap lifts and the card rises out to meet your guest.'],
  ['Made for WhatsApp', 'Designed phone-first, so it opens beautifully straight from a WhatsApp link.'],
  ['Live countdown', 'Counts down the days, hours and minutes to your auspicious time.'],
  ['RSVP built in', 'Guests reply in seconds, with attendance, number of guests and a personal note.'],
  ['Maps & directions', 'One tap opens Google Maps or Waze, right to the venue gate.'],
  ['Add to calendar', 'Google, Apple and Outlook calendars, with the date and venue filled in.'],
  ['Music on open', 'A soft score that only starts when the guest opens the invitation, and can be turned off.'],
  ['Sinhala & English', 'Bilingual lettering that keeps the traditions in their own words.'],
]

export default function Home() {
  const [filter, setFilter] = useState<'all' | Category>('all')
  const shown = useMemo(() => templates.filter((t) => filter === 'all' || t.category === filter), [filter])
  const contact = whatsappLink(`Hello ${studio.name}! I'd like a digital wedding invitation.`)
  const [first, second] = templates

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <p className="hero__si si" lang="si">
            {studio.sinhala}
          </p>
          <motion.h1 className="hero__title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
            Wedding invitations that open like a gift
          </motion.h1>
          <motion.p className="hero__lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.15 }}>
            Cinematic digital invitations with envelopes that really open, music, a live countdown, maps and RSVP. Every one is designed for the phone your guests hold.
          </motion.p>
          <motion.div className="hero__actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.3 }}>
            <a className="sbtn sbtn--solid" href="#designs">
              Browse designs
            </a>
            <a className="sbtn" href={`#${first.slug}`}>
              Try {first.name}
            </a>
          </motion.div>
        </div>
        <div className="hero__phones" aria-hidden="true">
          <motion.div className="hero__phone hero__phone--back" initial={{ opacity: 0, y: 60, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: 6 }} transition={{ duration: 1.3, ease, delay: 0.25 }}>
            <Phone width={230}>
              <img src={second.posters.hero} alt="" width={390} height={844} />
            </Phone>
          </motion.div>
          <motion.div className="hero__phone hero__phone--front" initial={{ opacity: 0, y: 80, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ duration: 1.3, ease, delay: 0.1 }}>
            <Phone width={262}>
              <img src={first.posters.envelope} alt="" width={390} height={844} />
            </Phone>
          </motion.div>
        </div>
      </section>

      <section id="designs" className="designs" aria-labelledby="designs-title">
        <div className="designs__head">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 id="designs-title" className="h2">
              Choose your invitation
            </h2>
          </div>
          <div className="chips" role="tablist" aria-label="Filter designs">
            {categories.map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={filter === c.id} className={`chip ${filter === c.id ? 'is-on' : ''}`} onClick={() => setFilter(c.id)}>
                {filter === c.id && <motion.span layoutId="chip-bg" className="chip__bg" transition={{ duration: 0.5, ease }} />}
                <span>{c.label}</span>
                <small>{c.id === 'all' ? templates.length : templates.filter((t) => t.category === c.id).length}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="grid">
          <AnimatePresence mode="popLayout">
            {shown.map((t, i) => (
              <TemplateCard key={t.slug} t={t} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </section>

      <section id="how" className="how" aria-labelledby="how-title">
        <p className="eyebrow">How it works</p>
        <h2 id="how-title" className="h2">
          From your details to your guests’ phones
        </h2>
        <ol className="steps">
          {[
            ['Pick a design', 'Preview every invitation on a phone, exactly as your guests will see it.'],
            ['Send your details', 'Names, date, nekath time, venue, photos and your story.'],
            ['Share the link', 'Send it on WhatsApp, Viber or SMS, and watch the replies come in.'],
          ].map(([h, p], i) => (
            <li key={h}>
              <span className="steps__n">{i + 1}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="features" className="features" aria-labelledby="features-title">
        <p className="eyebrow">In every invitation</p>
        <h2 id="features-title" className="h2">
          Everything your guests need, in one link
        </h2>
        <ul className="features__list">
          {FEATURES.map(([h, p]) => (
            <li key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ul>
      </section>

      {contact && (
        <section id="contact" className="cta">
          <h2 className="h2">Let’s make your invitation</h2>
          <a className="sbtn sbtn--solid" href={contact} target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp
          </a>
        </section>
      )}
    </>
  )
}
