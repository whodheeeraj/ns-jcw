# JCW — landing page & reel showcase

A design concept for **Nihon Sharyou Senjouki Co., Ltd. (JCW)** — Japan's first vehicle
washing machine maker, founded in Tokyo in 1947 — with an India presence in Gurugram.

The build has two jobs:

1. A fast, editorial landing page for the company.
2. A **showcase for three vertical 9:16 WebGL reels** made for Shorts / Reels, playable in a
   phone frame without loading three heavyweight scenes on first paint.

> This is a presentation concept. It is not the official ns-jcw.com website.

---

## Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, design tokens in `app/globals.css` |
| Output | Static export (`output: 'export'`) — deploy anywhere |
| Fonts | Inter + IBM Plex Mono via `next/font` |
| Motion | CSS + one shared IntersectionObserver. No animation library. |

First Load JS is ~115 kB. Reel scenes are mounted only when a card is opened.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

To preview the export exactly as it ships:

```bash
npx serve out
```

---

## Structure

```
app/
  layout.tsx            metadata, JSON-LD, nav + footer, fonts
  page.tsx              landing page composition
  reels/page.tsx        reel index
  globals.css           tokens, type scale, reveal/marquee motion
components/
  SiteNav.tsx           sticky nav, mobile menu, brand badges
  BrandBadges.tsx       "Made in JCW / Made in Tokyo / Make in India" lock-ups (inline SVG)
  Hero.tsx              headline + technical train-wash elevation (inline SVG)
  MadeInJcw.tsx         full-bleed "Made in JCW" brand banner
  Products.tsx          six product families as editorial rows
  ReelGallery.tsx       reel cards + accessible phone-frame lightbox (client)
  Reels.tsx             dark full-bleed reels section
  Story.tsx             1947 → today timeline + president quote
  Industries.tsx        who the machines are built for
  India.tsx             Gurugram presence
  Sustainability.tsx    water / energy / manufacturing
  CaseStudies.tsx       installations + customer quote
  Contact.tsx           email, phone, both offices
  SiteFooter.tsx        footer
  icons.tsx             inline icon set
  Reveal.tsx            shared scroll-reveal observer
lib/
  content.ts            all copy, products, reels, stats in one editable file
public/
  reels/<slug>/index.html   the three reels, kept as standalone WebGL pages
  vendor/three.min.js       local Three.js fallback if the CDN is blocked
  img/                  poster frames + brand photo
legacy/
  landing-page-draft.html   the original single-file concept this was ported from
```

### Why the reels stay as standalone HTML

Each reel is a self-contained WebGL page that owns its own camera, timeline and controls. They live
at `public/reels/<slug>/index.html` so the URL is a plain directory — `/reels/spotless-300/` — which
resolves correctly on Vercel, Netlify, GitHub Pages and `npx serve` alike (a bare `.html` path 404s
on some hosts). Keeping them there means:

- no React/Three.js version conflicts,
- no re-encoding when copy changes,
- the same file can be screen-recorded or published as-is,
- the landing page only pays for an iframe when someone presses play,
- Three.js loads from a CDN with a local `public/vendor/three.min.js` fallback.

The lightbox passes `autoplay`, `fullscreen` and `encrypted-media` permissions, traps focus,
closes on `Escape` or backdrop click, and restores focus to the card that opened it.

---

## Add or change a reel

1. Drop the HTML file in `public/reels/<slug>/index.html`.
2. Add an entry to `reels` in `lib/content.ts`:

```ts
{
  slug: 'my-reel',
  title: 'My reel',
  kicker: 'Story promo',
  summary: 'One line about it.',
  meta: 'WebGL · 9:16',
  tags: ['Story', 'Shorts / Reels'],
  accent: '#8DBBD4',
  poster: '/img/reels/my-reel.png', // optional — falls back to a generated poster
}
```

The gallery, the index page and the footer all read from that array.

---

## Deploy to GitHub Pages

A Pages workflow is included at `docs/github-pages-workflow.yml`.

1. Copy it to `.github/workflows/deploy.yml` (it has to live there to run — a GitHub token needs
   the `workflow` scope to push that path, so it is kept in `docs/` for now).
2. Push to `main`.
3. In the repository: **Settings → Pages → Source → GitHub Actions**.
4. The site builds with `NEXT_PUBLIC_BASE_PATH=/<repo-name>` and publishes `out/`.

For a root-domain host (Vercel, Netlify, Azure Static Web Apps) leave `NEXT_PUBLIC_BASE_PATH`
unset and point the host at `out/`.

---

## Credits

- Brand, product names, statistics, addresses and quotes are JCW's, taken from ns-jcw.com.
- Photographs (`public/img/made-in-jcw.jpg`) are used for this design concept only and remain
  the property of their owner.
- Reel poster frames are captured from the reels themselves.
- Typefaces: Inter and IBM Plex Mono (SIL Open Font License).
