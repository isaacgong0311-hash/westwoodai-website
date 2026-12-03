<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project notes

- Content sources: events come from Google Calendar via `lib/calendar.ts` (parsing conventions in README "Events & meetings"); leaderboard standings come from a private Google Sheet via `lib/leaderboard.ts` (service-account auth in `lib/google-auth.ts`, falls back to `data/members.json`); everything else is `data/*.json`, read through `lib/content.ts` (which also decides which pages appear in nav/footer/sitemap). No database.
- All dates must be formatted in club time (`CLUB_TZ` in `lib/utils.ts`) — Vercel renders in UTC.
- Pages must render fully with JS disabled; animation is progressive enhancement only. Buttons and inputs that need JS wait for `useHydrated()` (`lib/useHydrated.ts`) so nobody gets a control that does nothing.
- Current roadmap: `docs/superpowers/plans/2026-09-25-calendar-and-full-site.md` (all three phases built; going live needs the Google setup steps in README).
- Latest polish pass: `docs/superpowers/plans/2026-11-29-site-polish.md` (share images, no-JS controls, CI). Share images are drawn by `lib/og.tsx` with fonts from `assets/fonts/`; run `npm run lint`, `npm run typecheck`, and `npm run build` before pushing.
- Webmaster backlog: `docs/superpowers/plans/2026-12-03-webmaster-ideas.md` (what's built, what's ready, what needs a decision). Tools from it:
  - `/flyer` is the printable flyer. Its QR codes are drawn on the server with `qrcode`, and the site header and footer are `print:hidden`.
  - `/accessibility` is the accessibility statement. Keep its claims true.
  - `lib/tokenizer.ts` is the BPE tokenizer behind the fourth Playground lab. It's trained in `app/playground/page.tsx`.
  - `npm run check-links` (`scripts/check-links.mjs`) runs weekly in `.github/workflows/links.yml`.
- Design rules (November 2026, identity plus the refinement pass in `docs/superpowers/plans/2026-11-30-refinement.md`). The site should feel like this particular student AI club, built with restraint:
  - **Color, 60/30/10:** paper and white as the base, navy (`bg-night`) for the header and at most two bands per page, and copper as the single accent. `--color-accent` is copper-deep, used for links, buttons (`Button` primary is `bg-copper`), and small markers. Cornflower is only for data and the model art. No pastel card fills.
  - **Surfaces:** white cards with `shadow-card` (add `lift` for a hover rise), no borders on cards or photos. Borders are only for inputs, controls, plots, and hairline rules in lists.
  - **Signature art:** `components/art/ModelField.tsx` (pixel mosaics drawn by small networks trained at build time in `lib/art.ts`). Use it once per page plus the header ribbon, not as wallpaper.
  - **Real content:** club photos with the `photo` treatment and short "fig. N" captions, the per-year lesson chart, and name-seeded officer badges.
  - **Type:** Archivo for headings (`--font-display`; h1 106%, h2 103% width; `.display-wide` 125% only for the home headline) at `font-bold tracking-tight`; Inter for body. `font-mono` (JetBrains Mono) only for captions, dates, and data. `font-pixel` (Silkscreen) only in the wordmark.
  - **Labels:** no eyebrow labels above headings and no decorative count labels.
  - **Layout:** editorial layouts (ruled lists, numbered timelines) over grids of identical cards.
  - **Motion:** transform and opacity only, about 200ms ease-out, and nothing moves under reduced motion.
  - **Still banned:** rotated stickers, floating animation, blur glows, gradient blobs, italic serif accent words, 3D button shadows, and `rounded-2xl`+ cards. Reuse `components/ui/*`.
- Copy rules: plain sentences, no slogans, no em dashes in prose. Page titles are just the page name; `app/layout.tsx` adds " | Westwood AI Club".
- Lessons, events, officers, and FAQ live in `data/lessons.json`, `data/special-events.json`, `data/officers.json`, and `data/faq.json` (see README "How to edit content"). The Playground math is `lib/ml.ts`; keep any data rendered on the server seeded so hydration matches.
