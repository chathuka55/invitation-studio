import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { invitation } from '../../data/invitation'
import SectionHeading from '../ui/SectionHeading'
import { FloralCorner, Frangipani } from '../ui/BotanicalIllustration'
import WaxSeal from './WaxSeal'
import './RSVPForm.css'

type Attending = 'yes' | 'no' | ''
interface Values {
  name: string
  attending: Attending
  guests: number
  meal: string
  message: string
}
type Errors = Partial<Record<keyof Values, string>>

const STORE_KEY = 'moonlit-garden:rsvp'
const MAX_MSG = 300
const EMPTY: Values = { name: '', attending: '', guests: 1, meal: '', message: '' }
const ease = [0.22, 1, 0.36, 1] as const

function validate(v: Values): Errors {
  const e: Errors = {}
  const name = v.name.trim()
  if (name.length < 2) e.name = 'Please enter your full name.'
  else if (name.length > 80) e.name = 'Please keep your name under 80 characters.'
  if (!v.attending) e.attending = 'Please let us know if you can join us.'
  if (v.attending === 'yes') {
    if (!Number.isInteger(v.guests) || v.guests < 1 || v.guests > invitation.rsvp.maxGuests)
      e.guests = `Please choose between 1 and ${invitation.rsvp.maxGuests} guests.`
    if (!v.meal) e.meal = 'Please choose a meal preference.'
  }
  if (v.message.length > MAX_MSG) e.message = `Please keep your note under ${MAX_MSG} characters.`
  return e
}

function loadSaved(): (Values & { savedAt: string }) | null {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

async function submitRsvp(values: Values): Promise<'sent' | 'demo'> {
  const payload = { ...values, name: values.name.trim(), message: values.message.trim(), submittedAt: new Date().toISOString() }
  const { endpoint } = invitation.rsvp
  if (endpoint) {
    const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    if (!res.ok) throw new Error(`RSVP endpoint replied ${res.status}`)
    return 'sent'
  }
  // Demo mode: no backend configured. Simulate a short network wait and keep
  // the response only in this browser — it is NOT delivered to the couple.
  await new Promise((r) => setTimeout(r, 1300))
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ ...payload, savedAt: payload.submittedAt }))
  } catch {
    /* storage unavailable — still show the demo success */
  }
  return 'demo'
}

/** Scene 07 — RSVP: validated form, animated choices and a sealed success state. */
export default function RSVPForm() {
  const uid = useId()
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle')
  const [mode, setMode] = useState<'sent' | 'demo'>('demo')
  const formRef = useRef<HTMLFormElement>(null)
  const { meals, maxGuests, deadline } = invitation.rsvp

  useEffect(() => {
    const saved = loadSaved()
    if (saved) setValues({ name: saved.name, attending: saved.attending, guests: saved.guests, meal: saved.meal, message: saved.message })
  }, [])

  const set = <K extends keyof Values>(key: K, val: Values[K]) => {
    const next = { ...values, [key]: val }
    setValues(next)
    if (tried) setErrors(validate(next))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    try {
      setMode(await submitRsvp(values))
      setStatus('done')
    } catch {
      setStatus('failed')
    }
  }

  const err = (k: keyof Values) =>
    errors[k] ? (
      <motion.p
        key={errors[k]}
        id={`${uid}-${k}-err`}
        className="field__error"
        role="alert"
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {errors[k]}
      </motion.p>
    ) : null

  const first = values.name.trim().split(/\s+/)[0]

  return (
    <section id="rsvp" className="section rsvp paper" aria-labelledby="rsvp-title">
      <FloralCorner className="rsvp__corner rsvp__corner--bl" seed={23} flipY color="var(--gold-deep)" />
      <FloralCorner className="rsvp__corner rsvp__corner--br" seed={29} flipX flipY color="var(--gold-deep)" />
      <div className="wrap">
        <SectionHeading script="Kindly reply" title="Will you join us?" id="rsvp-title" />
        <p className="rsvp__deadline">
          We would be grateful for your reply by <strong>{deadline}</strong>.
        </p>

        <div className="rsvp__card">
          <AnimatePresence mode="wait" initial={false}>
            {status !== 'done' ? (
              <motion.form
                key="form"
                ref={formRef}
                className="rsvp__form"
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                transition={{ duration: 0.6, ease }}
              >
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor={`${uid}-name`}>Your name</label>
                  <span className="field__control">
                  <input
                    id={`${uid}-name`}
                    data-field="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Nadeesha Wijesinghe"
                    value={values.name}
                    maxLength={90}
                    onChange={(e) => set('name', e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                  />
                  <span className="field__line" aria-hidden="true" />
                  </span>
                  {err('name')}
                </div>

                <fieldset className={`field ${errors.attending ? 'has-error' : ''}`} aria-describedby={errors.attending ? `${uid}-attending-err` : undefined}>
                  <legend>Will you attend?</legend>
                  <div className="choices">
                    {(
                      [
                        ['yes', 'Joyfully accepts', 'I will be there'],
                        ['no', 'Regretfully declines', 'I will celebrate from afar'],
                      ] as const
                    ).map(([val, title, hint], i) => (
                      <label key={val} className={`choice ${values.attending === val ? 'is-on' : ''}`}>
                        <input
                          type="radio"
                          name="attending"
                          value={val}
                          data-field={i === 0 ? 'attending' : undefined}
                          checked={values.attending === val}
                          onChange={() => set('attending', val)}
                        />
                        <span className="choice__mark" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="choice__title">{title}</span>
                        <span className="choice__hint">{hint}</span>
                      </label>
                    ))}
                  </div>
                  {err('attending')}
                </fieldset>

                <AnimatePresence initial={false}>
                  {values.attending === 'yes' && (
                    <motion.div
                      key="attending-extra"
                      className="rsvp__extra"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease }}
                    >
                      <div className={`field ${errors.guests ? 'has-error' : ''}`}>
                        <span className="field__label" id={`${uid}-guests-label`}>
                          Number of guests <small>including you</small>
                        </span>
                        <div className="stepper" role="group" aria-labelledby={`${uid}-guests-label`}>
                          <button type="button" aria-label="Fewer guests" onClick={() => set('guests', Math.max(1, values.guests - 1))} disabled={values.guests <= 1}>
                            −
                          </button>
                          <output data-field="guests" tabIndex={-1} aria-live="polite">
                            <AnimatePresence mode="popLayout" initial={false}>
                              <motion.span key={values.guests} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.3 }}>
                                {values.guests}
                              </motion.span>
                            </AnimatePresence>
                          </output>
                          <button
                            type="button"
                            aria-label="More guests"
                            onClick={() => set('guests', Math.min(maxGuests, values.guests + 1))}
                            disabled={values.guests >= maxGuests}
                          >
                            +
                          </button>
                          <span className="stepper__max">of {maxGuests} seats reserved for you</span>
                        </div>
                        {err('guests')}
                      </div>

                      <fieldset className={`field ${errors.meal ? 'has-error' : ''}`} aria-describedby={errors.meal ? `${uid}-meal-err` : undefined}>
                        <legend>Meal preference</legend>
                        <div className="meals">
                          {meals.map((m, i) => (
                            <label key={m.id} className={`meal ${values.meal === m.id ? 'is-on' : ''}`}>
                              <input
                                type="radio"
                                name="meal"
                                value={m.id}
                                data-field={i === 0 ? 'meal' : undefined}
                                checked={values.meal === m.id}
                                onChange={() => set('meal', m.id)}
                              />
                              <span className="meal__title">{m.label}</span>
                              <span className="meal__hint">{m.hint}</span>
                            </label>
                          ))}
                        </div>
                        {err('meal')}
                      </fieldset>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className={`field ${errors.message ? 'has-error' : ''}`}>
                  <label htmlFor={`${uid}-msg`}>
                    A note for the couple <small>optional</small>
                  </label>
                  <span className="field__control">
                  <textarea
                    id={`${uid}-msg`}
                    data-field="message"
                    rows={3}
                    placeholder="Wishes, song requests or dietary notes"
                    value={values.message}
                    onChange={(e) => set('message', e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={`${uid}-msg-count${errors.message ? ` ${uid}-message-err` : ''}`}
                  />
                  <span className="field__line" aria-hidden="true" />
                  </span>
                  <span id={`${uid}-msg-count`} className={`field__count ${values.message.length > MAX_MSG ? 'is-over' : ''}`}>
                    {values.message.length} / {MAX_MSG}
                  </span>
                  {err('message')}
                </div>

                {status === 'failed' && (
                  <p className="field__error rsvp__failed" role="alert">
                    We couldn’t send your reply just now. Please try again in a moment.
                  </p>
                )}

                <div className="rsvp__submit">
                  <button type="submit" className="btn btn--solid" disabled={status === 'sending'}>
                    {status === 'sending' ? (
                      <>
                        <span className="spinner" aria-hidden="true" /> Sealing your reply…
                      </>
                    ) : (
                      'Send my reply'
                    )}
                  </button>
                  {!invitation.rsvp.endpoint && <p className="rsvp__demo-note">Demo mode: replies stay on this device and are not sent to anyone.</p>}
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="done"
                className="rsvp__done"
                role="status"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease }}
              >
                <motion.div
                  className="rsvp__seal"
                  initial={{ scale: 2.2, rotate: -25, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.25 }}
                >
                  <WaxSeal />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8, ease }}>
                  <p className="script rsvp__thanks">Thank you{first ? `, ${first}` : ''}</p>
                  <p className="rsvp__summary">
                    {values.attending === 'yes'
                      ? `We’re overjoyed — we have saved ${values.guests} ${values.guests === 1 ? 'seat' : 'seats'} for you beneath the Ceylon moon.`
                      : 'We will miss you dearly, and we will feel your love from the garden.'}
                  </p>
                  <p className="rsvp__mode">
                    {mode === 'demo'
                      ? 'Demo mode — this reply was saved in this browser only and was not delivered to the couple. Connect an RSVP endpoint in the invitation settings to receive replies.'
                      : 'Your reply has been delivered to the couple.'}
                  </p>
                  <button type="button" className="btn" onClick={() => setStatus('idle')}>
                    Edit my reply
                  </button>
                </motion.div>
                <svg className="rsvp__bloom" viewBox="-60 -60 120 120" aria-hidden="true">
                  <Frangipani size={48} mode="fill" id="rsvp-bloom" />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
