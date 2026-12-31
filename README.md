# Kaody — landing page

One-page landing site for **Kaody 1.0**, a free Android app that puts a real code editor, a real Linux
terminal and free AI coding agents in your pocket.

- **Stack:** Next.js 15 (App Router, static export) · Tailwind CSS 4 · Motion-free custom animation
  layer (Canvas digital rain, IntersectionObserver reveals, scramble headings, magnetic buttons)
- **Output:** a fully static `out/` folder — deployable to GitHub Pages, Netlify or Vercel
- **Bilingual:** English + French, all copy in one typed dictionary, language auto-detected and toggleable
- **Zero third-party runtime requests:** fonts are self-hosted, no analytics, no cookies

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site → ./out
npm start          # serve ./out locally
```

Node 20+ is required (22 recommended).

---

## Update the download (the only file you usually need)

Everything about the release lives in **`site.config.ts`**:

```ts
export const siteConfig = {
  version: '1.0.0',                 // shown in the nav, hero, CTA, JSON-LD
  releaseDate: '2026-12-08',
  downloadPath: '/downloads/kaody-1.0.0.apk',
  fileSize: '5.6 MB',
  fileSizeBytes: 5_884_564,         // used by JSON-LD
  sha256: '000…000',                // ← paste the real digest here
  minAndroid: '8.0',
  arch: 'arm64',
  …                                 // site URL
};
```

Then:

1. Drop the signed APK in `public/downloads/` (the filename must match `downloadPath`).
2. Bump `version`, `fileSize`, `releaseDate`.
3. Run `sha256sum public/downloads/kaody-1.0.0.apk` and paste the result into `sha256`.

The checksum box on the page reads straight from this file, so the value shown, copied and documented
can never drift apart. While `sha256` is all zeros the UI shows a clear **“placeholder checksum”** note;
paste a real digest and that notice disappears automatically.

> The APK is served directly from this site (`public/downloads/` is deployed, not git-ignored).
> Hosting it elsewhere instead? Set `downloadPath` to the absolute URL — the button
> follows it without code changes. If you host under a repository subpath, also set
> `NEXT_PUBLIC_BASE_PATH` (see below).

---

## Copy & translations

All user-facing strings live in **`app/lib/content/dictionaries.ts`** as a single `<Language>`-style object:

```ts
const en = { hero: { … }, features: { … }, faq: { … } };
const fr: Dictionary = { … };   // same shape is enforced by TypeScript
```

`en` defines the shape; `fr` must match it, so a missing or misspelled key is a build error. The
visitor's language comes from a saved cookie (their explicit choice) or `navigator.language`
(`fr-*` → French, everything else → English during hydration). The static HTML is generated in English
for crawlers, and `<html lang>` is kept in sync after hydration.

---

## Deploying

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`:

1. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main`.

The workflow sets `NEXT_PUBLIC_BASE_PATH=/<repo>` and `NEXT_PUBLIC_SITE_URL`, so assets and the APK link
work from `https://<user>.github.io/<repo>/`. For a custom domain (or root hosting), remove the
`NEXT_PUBLIC_BASE_PATH` line and set `NEXT_PUBLIC_SITE_URL` to your domain.

### Netlify / Vercel

`netlify.toml` and `vercel.json` are included: build `npm run build`, publish `out/`. They also set the
`.apk` MIME type (`application/vnd.android.package-archive`) and long-lived cache headers for fonts and
images.

### Download counts

Every download click is sent to Supabase (`public.apk_downloads`), one row per click, plus the
`apk_download` custom event in Vercel Web Analytics. To set it up:

1. Run [`supabase/apk_downloads.sql`](supabase/apk_downloads.sql) once in the Supabase SQL editor.
   It creates the table, the insert-only RLS policy and the `apk_download_count()` RPC used by the
   hero badge.
2. The project URL and publishable key live in `site.config.ts` (they are public by design). Optional
   overrides: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Count with the queries at the bottom of the SQL file. RLS only allows `insert` for `anon`, so
   nobody can read, change or delete rows with the key shipped to the browser; the RPC exposes only
   the aggregate total.
4. The hero badge shows `real tracked clicks + downloadCountBase` from `site.config.ts`. The base
   covers downloads from before click tracking existed (estimated from Vercel Analytics); set it to
   `0` for raw counts. If the RPC is unavailable the badge is simply hidden.

These are click counts, not confirmed completed downloads. Analytics failures never block the
download link.

---

## What's on the page

| Section | Notes |
| --- | --- |
| Hero | Typewriter wordmark with blinking block cursor, canvas digital rain, auto-typing terminal demo (pkg / node / git clone), tilted Android phone mockup |
| Trust strip | Language/tool marks in an infinite marquee |
| Features | Six cards with hover gradient borders |
| Git in 3 taps | Steps advance on scroll (and on tap), phone mockup |
| AI agents | OpenCode, Kilo Code, Cline (available, real logos in `AgentLogos.tsx`) + Claude Code (coming soon), static agent TUI |
| Screenshots | Swipeable, scroll-snapped phone carousel |
| Install | Three steps, SHA-256 box with copy button, requirements |
| FAQ | Accessible accordion (`aria-expanded` + animated grid rows) |
| Final CTA + footer | Large download button, credits/privacy disclosures |

### Animation & performance choices

- **Digital rain** is a single `<canvas>` capped at ~420 glyphs and ~30 fps, paused when off-screen or
  hidden, and replaced by one still frame under `prefers-reduced-motion`. Glow glyphs use a pre-rendered
  sprite instead of per-frame `shadowBlur`.
- **Reveals** use `IntersectionObserver` and pure CSS transitions (no animation library in the bundle).
- **Screenshots** are plain `<img>` with explicit dimensions and `loading="lazy"` below the fold.
- **Fonts** are two preloaded variable WOFF2 subsets (Inter + JetBrains Mono, latin).
- Under `prefers-reduced-motion: reduce`, typing, scrambling, rain, marquee and tilt are all disabled and
  every section renders immediately.

### Accessibility

Semantic landmarks, skip link, visible focus rings, `aria-expanded` accordions, labelled icon buttons,
alt text on every screenshot, AA-contrast text tokens, and the animation behaviour described above.

---

## Project layout

```
app/
  layout.tsx              metadata, JSON-LD, font preloads
  page.tsx                FAQ JSON-LD + landing page
  globals.css             design tokens, utilities, keyframes
  lib/content/dictionaries.ts   EN/FR copy
  lib/site.ts             locale detection, asset() helper
  components/             one component per section + effect primitives
site.config.ts            version, APK path, size, SHA-256, links
public/
  downloads/              drop the APK here
  images/screenshots/     app screenshots (738×1600)
  fonts/, og.png, icons
```

`app/components/effects.tsx` holds the shared effect primitives: `Reveal` (scroll fade/slide),
`DecodeText` (scramble-to-resolve headings), `Magnetic`, `Tilt` and `useReducedMotion`.

---

## Licence

Kaody is proprietary software — © 2026 Kaody, all rights reserved (`"license": "UNLICENSED"`).
The app includes open-source components, credited in-app. Agent logos (OpenCode, Kilo Code, Cline,
Claude) are trademarks of their respective owners; OpenCode/Cline/Claude marks come from Simple Icons
(CC0) and the Kilo Code mark from the official Kilo-Org/kilocode repository.
