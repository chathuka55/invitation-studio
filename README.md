# Ārādhanā - digital wedding invitation studio

One project with three parts:

| Folder | What it is |
| --- | --- |
| `showcase/` | The client-facing site: a gallery of designs, each previewed live inside a phone (or desktop browser) frame, like invitation.lk |
| `templates/udarata-rajasi/` | **Udarata Rajasi**, a Kandyan heritage invitation (crimson, antique gold, Liyawel, Sinhala + English) |
| `templates/ceylon-moonlit-garden/` | **Ceylon Moonlit Garden**, a moonlit botanical garden invitation |

The parts are npm workspaces, so one `npm install` at the root shares the dependencies (about 115 MB).

## Commands (run at the root)

```bash
npm install
npm run build          # builds both templates into showcase/public/templates/, then the showcase → showcase/dist/
npm run preview        # serves showcase/dist
npm run dev            # builds the templates, then starts the showcase dev server
npm run dev:kandyan    # work on the Kandyan template on its own
npm run dev:ceylon     # work on the Ceylon template on its own
```

Each invitation also works on its own at `/templates/<slug>/` (for example `/templates/udarata-rajasi/`), and that's the link you send to guests.

## Deploy: GitHub → Vercel

`vercel.json` already holds the settings (install `npm install`, build `npm run build`, output `showcase/dist`), so Vercel needs no extra configuration.

1. Push this folder to a new GitHub repository. `.gitignore` already leaves out `node_modules/` and every build folder:
   ```bash
   git init
   git add .
   git commit -m "Invitation studio: showcase + Ceylon Moonlit Garden + Udarata Rajasi"
   git branch -M main
   git remote add origin https://github.com/<you>/invitation-studio.git
   git push -u origin main
   ```
2. On vercel.com, choose **Add New → Project**, import the repository and leave the Root Directory as `./`. Vercel reads `vercel.json`, so click **Deploy**.

### Automatic deploys with GitHub Actions

`.github/workflows/` holds two pipelines:

| Workflow | When it runs | What it does |
| --- | --- | --- |
| `deploy-production.yml` | every push to `main` (or by hand from the Actions tab) | installs, type-checks and builds, then deploys to Vercel **production** |
| `preview.yml` | every pull request into `main` | the same build, deployed to a **preview** link shown in the PR |

A failed build stops the pipeline, so a broken change never reaches the live site. `vercel.json` sets `"git": { "deploymentEnabled": false }`, so Vercel doesn't also deploy each push itself.

One-time setup:

1. In `D:\Projects\invitation-studio`, run `npx vercel link` and choose the project you created. This writes `.vercel/project.json` with `orgId` and `projectId`. The folder is git-ignored.
2. Create a token at vercel.com/account/tokens.
3. In GitHub, go to the repository's **Settings → Secrets and variables → Actions → New repository secret** and add:
   - `VERCEL_TOKEN`: the token
   - `VERCEL_ORG_ID`: `orgId` from `.vercel/project.json`
   - `VERCEL_PROJECT_ID`: `projectId` from `.vercel/project.json`
4. Push to `main`. Progress shows in the **Actions** tab, and the live link appears in the run summary.

## Customising an invitation

Each template keeps all of its content in **`src/data/invitation.ts`**: names (English and Sinhala), date, nekath time, programme, venue and coordinates, story, RSVP settings and music.

- **RSVP:** set `rsvp.endpoint` to a JSON POST URL, such as Formspree or a Google Apps Script web app. While it is `null`, the form runs in demo mode: replies stay on the guest's device, and the page tells them so.
- **Map:** the Kandyan template draws an illustrated Kandy map. Its Directions, Waze and View map buttons use the exact `lat` and `lng`. You can also paste a Google Maps embed URL into `venue.mapEmbedUrl`, and a live map will appear when the site is hosted.
- **Music:** set `music.src` to an MP3. Without one, a generated ambient score plays. Music only starts when the guest opens the envelope.

## Showcase settings

`showcase/src/data/studio.ts` holds the brand name and contact details. The WhatsApp "Order this design" buttons only appear once you add a number.

## Adding the next template

1. Copy a template folder to `templates/<new-slug>/`, then change `name` in its `package.json` and the output folder in its `vite.config.ts`.
2. Add `npm run build:studio -w templates/<new-slug>` to `build:templates` in the root `package.json`.
3. Add three phone posters (envelope, hero and a scene, 585×1266 WebP) to `showcase/src/assets/posters/`.
4. Add an entry to `showcase/src/data/templates.ts`.

## Udarata Rajasi: how it's built

- **Scroll-scrubbed mural:** the 8-second mural film is cut into 64 WebP frames (3.7 MB) and drawn to a canvas as the guest scrolls. This is smoother and more reliable than seeking a `<video>` on phones and in WhatsApp's browser. On portrait phones the view pans from the groom to the bride.
- **Liyawel system** (`components/decorations/`): procedurally generated vine scrolls, hooked leaves and lotus fans. The pieces are `LiyawelCorner`, `LiyawelDivider`, `LiyawelBand`, `LiyawelBorder`, `LiyawelFloralFrame`, `ArchFrame` and `LiyawelOrnament`, plus `SunMoon` (ira-handa), a moonstone half-medallion, the crimson ශ්‍රී seal and a painted lotus. Every stroke draws itself with GSAP DrawSVG.
- **Animation:** GSAP (ScrollTrigger, SplitText, DrawSVG) inside `useGSAP` contexts, and Motion for the RSVP and menu. With reduced motion turned on, the mural becomes a still image and every verse is shown.
- **Fonts:** self-hosted Cormorant Garamond, Playfair Display, DM Sans and Noto Serif Sinhala.
