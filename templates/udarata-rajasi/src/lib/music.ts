import { invitation } from '../data/invitation'

/**
 * Background music controller.
 * - Never starts before a user gesture (play() is only called from click handlers).
 * - Uses invitation.music.src when provided; if it is missing or fails to load,
 *   falls back to a soft generative ambient score made with the Web Audio API,
 *   so the toggle always works and nothing breaks.
 * - Pauses while the tab is hidden and resumes when the guest returns.
 */

type Listener = () => void
const listeners = new Set<Listener>()
let playing = false
let wantPlaying = false
let fileAudio: HTMLAudioElement | null = null
let fileFailed = false
let ambient: AmbientScore | null = null

const MUTE_KEY = 'udarata-rajasi:music-muted'

function emit() {
  listeners.forEach((l) => l())
}

function setPlaying(v: boolean) {
  playing = v
  emit()
}

function remember(muted: boolean) {
  try {
    sessionStorage.setItem(MUTE_KEY, muted ? '1' : '0')
  } catch {
    /* storage unavailable — fine */
  }
}

export function guestMutedEarlier(): boolean {
  try {
    return sessionStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

async function startFile(): Promise<boolean> {
  const src = invitation.music.src
  if (!src || fileFailed) return false
  try {
    if (!fileAudio) {
      fileAudio = new Audio(src)
      fileAudio.loop = true
      fileAudio.preload = 'none'
      fileAudio.volume = 0
      fileAudio.addEventListener('error', () => {
        fileFailed = true
        if (wantPlaying) void startAmbient()
      })
    }
    await fileAudio.play()
    fade(fileAudio, 0.55, 1800)
    return true
  } catch {
    fileFailed = true
    return false
  }
}

function fade(el: HTMLAudioElement, to: number, ms: number, done?: () => void) {
  const from = el.volume
  const t0 = performance.now()
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / ms)
    el.volume = from + (to - from) * k
    if (k < 1) requestAnimationFrame(step)
    else done?.()
  }
  requestAnimationFrame(step)
}

async function startAmbient(): Promise<boolean> {
  try {
    ambient ??= new AmbientScore()
    await ambient.start()
    return true
  } catch {
    return false
  }
}

export const music = {
  subscribe(l: Listener) {
    listeners.add(l)
    return () => listeners.delete(l)
  },
  isPlaying: () => playing,
  async play() {
    wantPlaying = true
    remember(false)
    const ok = (await startFile()) || (await startAmbient())
    setPlaying(ok)
  },
  pause(byGuest = true) {
    wantPlaying = !byGuest && wantPlaying
    if (byGuest) remember(true)
    if (fileAudio && !fileAudio.paused) {
      const a = fileAudio
      fade(a, 0, 600, () => a.pause())
    }
    ambient?.stop()
    setPlaying(false)
  },
  toggle() {
    if (playing) this.pause()
    else void this.play()
  },
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) {
      music.pause(false)
      wantPlaying = true
    } else if (!document.hidden && wantPlaying && !playing) {
      void music.play()
    }
  })
}

/* ───────────────────────── Generative ambient score ───────────────────────── */

const midi = (n: number) => 440 * 2 ** ((n - 69) / 12)

// A warm drone (tonic + fifth) under a bamboo-flute melody in a major pentatonic,
// with a soft magul bera (drum) pattern — evocative of a Kandyan procession.
const CHORDS = [
  [38, 45, 50, 57],
  [38, 45, 50, 55],
  [38, 45, 50, 57],
  [36, 43, 48, 55],
]
const MELODY = [62, 64, 66, 69, 71, 74, 76, 78]
const CHORD_SECONDS = 10
const BEAT = 60 / 84 / 2 // eighth notes at 84 bpm
// 12 eighths (two bars of 6/8): 'D' low drum, 't' high slap, '.' rest
const DRUMS = 'D..t.tD.tt.t'

class AmbientScore {
  private ctx: AudioContext | null = null
  private master!: GainNode
  private wet!: GainNode
  private timer: number | null = null
  private nextChordAt = 0
  private chordIndex = 0
  private nextPluckAt = 0
  private nextDrumAt = 0
  private drumStep = 0
  private lastNote = 3

  async start() {
    if (!this.ctx) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new Ctx()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0
      this.master.connect(this.ctx.destination)

      const reverb = this.ctx.createConvolver()
      reverb.buffer = this.impulse(4.2)
      this.wet = this.ctx.createGain()
      this.wet.gain.value = 0.7
      this.wet.connect(reverb).connect(this.master)
    }
    const ctx = this.ctx
    if (ctx.state === 'suspended') await ctx.resume()
    const now = ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(this.master.gain.value, now)
    this.master.gain.linearRampToValueAtTime(0.3, now + 2.5)
    if (this.timer === null) {
      this.nextChordAt = now + 0.05
      this.nextPluckAt = now + 3
      this.nextDrumAt = now + 2.5
      this.timer = window.setInterval(() => this.schedule(), 400)
      this.schedule()
    }
  }

  stop() {
    if (!this.ctx) return
    const now = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(this.master.gain.value, now)
    this.master.gain.linearRampToValueAtTime(0, now + 1.2)
    if (this.timer !== null) {
      clearInterval(this.timer)
      this.timer = null
    }
    const ctx = this.ctx
    setTimeout(() => {
      if (this.timer === null && ctx.state === 'running') void ctx.suspend()
    }, 1500)
  }

  private schedule() {
    const ctx = this.ctx!
    const horizon = ctx.currentTime + 1.5
    while (this.nextChordAt < horizon) {
      this.pad(CHORDS[this.chordIndex % CHORDS.length], this.nextChordAt)
      this.chordIndex++
      this.nextChordAt += CHORD_SECONDS
    }
    while (this.nextPluckAt < horizon) {
      if (Math.random() < 0.6) this.pluck(this.nextPluckAt)
      this.nextPluckAt += BEAT * (2 + Math.floor(Math.random() * 3))
    }
    while (this.nextDrumAt < horizon) {
      const hit = DRUMS[this.drumStep % DRUMS.length]
      if (hit === 'D') this.drum(this.nextDrumAt, true)
      else if (hit === 't') this.drum(this.nextDrumAt, false)
      this.drumStep++
      this.nextDrumAt += BEAT
    }
  }

  private pad(notes: number[], t: number) {
    const ctx = this.ctx!
    const dur = CHORD_SECONDS + 4
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 900
    filter.Q.value = 0.4
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(0.1, t + 3.5)
    env.gain.setValueAtTime(0.1, t + CHORD_SECONDS - 0.5)
    env.gain.linearRampToValueAtTime(0, t + dur)
    filter.connect(env)
    env.connect(this.master)
    env.connect(this.wet)
    notes.forEach((n, i) => {
      for (const detune of [-6, 6]) {
        const o = ctx.createOscillator()
        o.type = i === 0 ? 'sine' : 'triangle'
        o.frequency.value = midi(n)
        o.detune.value = detune
        const g = ctx.createGain()
        g.gain.value = i === 0 ? 0.5 : 0.22
        o.connect(g).connect(filter)
        o.start(t)
        o.stop(t + dur + 0.1)
      }
    })
  }

  /** Soft bamboo-flute note: triangle + sine with a gentle vibrato and breathy attack. */
  private pluck(t: number) {
    const ctx = this.ctx!
    const step = Math.round((Math.random() - 0.5) * 4)
    this.lastNote = Math.max(0, Math.min(MELODY.length - 1, this.lastNote + step))
    const f = midi(MELODY[this.lastNote])
    const dur = 0.9 + Math.random() * 0.9
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(0.06, t + 0.08)
    env.gain.setValueAtTime(0.055, t + dur * 0.7)
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.6)
    env.connect(this.master)
    env.connect(this.wet)
    const vib = ctx.createOscillator()
    vib.frequency.value = 5.2
    const vibGain = ctx.createGain()
    vibGain.gain.value = f * 0.006
    vib.connect(vibGain)
    ;(['triangle', 'sine'] as OscillatorType[]).forEach((type, i) => {
      const o = ctx.createOscillator()
      o.type = type
      o.frequency.value = f * (i === 0 ? 1 : 2)
      vibGain.connect(o.frequency)
      const g = ctx.createGain()
      g.gain.value = i === 0 ? 0.8 : 0.12
      o.connect(g).connect(env)
      o.start(t)
      o.stop(t + dur + 0.7)
    })
    vib.start(t)
    vib.stop(t + dur + 0.7)
  }

  /** Magul bera: a low skin-drum thump or a light high slap. */
  private drum(t: number, low: boolean) {
    const ctx = this.ctx!
    const g = ctx.createGain()
    g.connect(this.master)
    if (low) {
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.setValueAtTime(110, t)
      o.frequency.exponentialRampToValueAtTime(52, t + 0.18)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.008)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
      o.connect(g)
      o.start(t)
      o.stop(t + 0.5)
    } else {
      const len = Math.floor(ctx.sampleRate * 0.12)
      const buf = ctx.createBuffer(1, len, ctx.sampleRate)
      const d = buf.getChannelData(0)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3
      const src = ctx.createBufferSource()
      src.buffer = buf
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 1500
      bp.Q.value = 1.4
      g.gain.value = 0.16
      src.connect(bp).connect(g)
      g.connect(this.wet)
      src.start(t)
    }
  }

  private impulse(seconds: number) {
    const ctx = this.ctx!
    const len = Math.floor(ctx.sampleRate * seconds)
    const buf = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.6
    }
    return buf
  }
}
