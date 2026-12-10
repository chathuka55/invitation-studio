# The Ceylon Moonlit Garden — interactive wedding invitation

A cinematic, single-theme digital wedding invitation: an ivory envelope sealed with gold wax opens onto a moonlit Sri Lankan botanical garden, then guides the guest through eight scenes.

1. **The Enchanted Envelope**: the seal cracks, the flap opens in 3D, the card rises and flies toward the guest.
2. **The Grand Reveal**: masked letter-by-letter name reveal, with gold ornaments that draw themselves.
3. **The Cinematic Garden**: a pinned, scroll-scrubbed sequence. Five parallax layers part, the floral arch draws and blooms, three lines of verse pass, then the view travels through the arch toward the rising moon.
4. **Our Story**: arched editorial portraits and a timeline that draws as you scroll.
5. **The Wedding Details**: oversized date composition, live countdown, schedule, dress code, and Add to Calendar (Google, .ics, Outlook).
6. **The Venue**: a clip-path reveal of the illustrated estate, with the address and a Google Maps directions link.
7. **RSVP**: validated form, animated choices, guest stepper and a sealed success state.
8. **The Final Goodbye**: golden particles, fireflies and the closing lines.

## Run it

```bash
npm install
npm run dev            # local development
npm run build          # production build → dist/
npm run build:single   # one self-contained index.html → dist-single/
```

## Make it yours

All content lives in **`src/data/invitation.ts`**: names, families, date, time zone, ceremony and reception, venue, dress code, story timeline, RSVP options, music and closing lines. No other file needs editing.

- **Photos:** the bride, groom and garden photos live in `src/assets/images/` (WebP, resized for the web) and are wired up in `invitation.ts` as `bride.portrait`, `groom.portrait`, `heroImage` (the backdrop behind the names, with a moonlit colour grade) and `venue.image`. To swap one, replace the file or import a new one. `position` keeps faces in frame when the photo is cropped. Setting any of them to `null` falls back to the hand-drawn illustration.
- **Music:** set `music.src` to an MP3 in `public/audio/`. If it's `null` or the file fails to load, a soft generated ambient score (Web Audio) plays instead. Music only starts when the guest opens the envelope, which counts as a user action, and the toggle stays available.
- **RSVP:** set `rsvp.endpoint` to a URL that accepts a JSON `POST`, such as Formspree, a Google Apps Script web app, or your own API. When it's `null`, the form runs in demo mode: it saves replies in the browser only and says so plainly.
- **Sample notice:** set `sampleNotice` to `null` once the real details are in.

## Tech

React 19 + TypeScript + Vite · GSAP 3 (ScrollTrigger, SplitText, DrawSVG) via `@gsap/react` `useGSAP` (context-scoped, auto-cleanup, StrictMode-safe) · Motion for component transitions (RSVP, mobile menu) · CSS 3D for the envelope · procedural SVG for all botanicals, the garden, the venue and the wax seal · 2D canvas for petals, fireflies and gold dust · self-hosted fonts (Cormorant Garamond, DM Sans, Great Vibes, via @fontsource, OFL).

Three.js is deliberately not used. CSS 3D handles the envelope better, and a canvas particle field gives the same atmosphere for a fraction of the weight.

```
src/
  data/                 invitation.ts (all content) · types.ts
  lib/                  gsap setup, dates, calendar links, music engine
  components/
    invitation/         Envelope, WaxSeal, HeroReveal, GardenScene, CoupleStory,
                        WeddingDetails, Countdown, VenueSection, RSVPForm, ClosingScene
      art/              GardenArt (5 layers), VenueArt, PortraitArt, geometry helpers
    animations/         useEnvelopeAnimation, useScrollScenes, useTextReveal, useParallax
    ui/                 BotanicalIllustration, DecorativeDivider, SectionHeading,
                        SceneNav, MusicToggle, CustomCursor, Particles
```

## Performance and accessibility

- **Lightweight:** four optimised WebP photos (about 335 KB in total, with a small garden image for phones via `srcset`). Everything else is SVG or canvas. JavaScript is about 200 KB gzipped, plus about 190 KB of fonts. Below-the-fold photos lazy-load.
- **Efficient animation:** effects use transforms and opacity only. Particles sleep when off-screen, adapt to device power and cap DPR. Nothing updates React state per scroll event.
- **Mobile:** the garden pin is shorter on phones, and `ignoreMobileResize` keeps WhatsApp and in-app browsers steady. There is no horizontal overflow at 360 px.
- **Reduced motion:** with `prefers-reduced-motion`, the garden becomes a still composition with all text visible, and the reveals and particles are switched off.
- **Accessibility:** semantic sections, labelled controls, keyboard-reachable envelope, focus states, live countdown summary, and form errors tied to their fields.
