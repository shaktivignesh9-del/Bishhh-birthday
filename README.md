# The Last Deployment — 2025 to 2027

A cinematic, IT-themed birthday web archive built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide icons**, and **GSAP**.

Every season has its own distinct digital world:
- **Intro (`/`)** — MemoryOS terminal boot sequence with typing animation, 0–100% progress bar, Skip Intro option, and title reveal.
- **Dashboard (`/seasons`)** — Cinematic season switcher with animated previews, Git history, Time Capsule, and End Credits.
- **Season 01 — 2025 (`/season/2025`)** — *FriendshipOS 1.0*: warm sunset gradients, retro desktop OS, glassmorphism, floating Polaroids, `Memories.exe`, `Conversations.app`, `Birthday_Wish_2025.txt`, `PhotoArchive`, and `ConnectionStatus`.
- **Season 02 — 2026 (`/season/2026`)** — *FriendshipOS 2.0*: midnight cyberpunk network monitor, digital rain canvas, system logs, drifting two-node visualization, annual connection graph, Memory Recovery, archived logs, and `Birthday_Wish_2026.txt`.
- **Season 03 — 2027 (`/season/2027`)** — *FriendshipOS 3.0*: monochrome black & white with gold accents, twinkling starfield, read-only archive manifest, unified cross-season gallery, and `[ Open Final Birthday Letter ]`.
- **Final Deployment (`/finale`)** — Deployment terminal transitioning into golden fireworks (click anywhere for extra bursts), closing message, replay button, end credits, and footer.

---

## 1. Personalize Your Story (`src/config/story.ts`)

All personal content lives in a single file: **`src/config/story.ts`**.

Update:
- `recipientName`, `senderName`, `birthdayDate`
- `seasons['2025'].birthdayWish`, `seasons['2026'].birthdayWish`, `seasons['2027'].birthdayWish` (rendered with `whitespace-pre-wrap` so exact wording, line breaks, punctuation, and emojis are preserved verbatim)
- `memories`, `conversations`, `photos`, `gitHistory`, `timeCapsule`, `specialDates`
- `closingMessage`, `credits`, and `easterEgg`
- Optional per-season audio tracks (`track.src`) and optional 2025 voice note (`optionalAudioNote.src`)
- `features` toggles (boot sequence, custom cursor, particles, digital rain, fireworks, audio, Easter egg, fullscreen)

### Adding Media Assets
Put your photos, videos, and audio inside `public/media/` (for example `public/media/photos/`, `public/media/videos/`, `public/media/audio/`) and reference them with root-relative paths like `/media/photos/example.webp`.

Missing or blank media paths render clean styled placeholders and never break the UI.

### Hidden Easter Egg
Type **`2025`** anywhere on the keyboard (outside text inputs) to unlock the secret Commit #001 snapshot.

---

## 2. Local Development & Testing

> **Note:** Make sure Node.js 20+ LTS is installed locally.

```bash
# 1. Install dependencies (this also generates package-lock.json for Render's npm ci)
npm install

# 2. Start dev server
npm run dev

# 3. Typecheck and build production bundle
npm run build

# 4. Install Playwright browsers & run end-to-end QA suite
npx playwright install
npm run test:e2e
```

---

## 3. Deploying to Render (Static Site)

1. Commit `package-lock.json` after running `npm install` once locally.
2. Push your repository to GitHub/GitLab (keep it private if you prefer, and review all content before publishing).
3. In Render, choose **New → Blueprint** and select this repository — `render.yaml` configures:
   - **Build command:** `npm ci && npm run build`
   - **Publish directory:** `dist`
   - **SPA fallback rewrite:** `/* → /index.html`
   - **Security & cache headers**
4. `public/_redirects` is also included as an extra SPA routing fallback.
5. `index.html` includes `<meta name="robots" content="noindex, nofollow" />` so the personal archive stays off search engines by default.

---

Built with memories.
Deployed with good wishes.
