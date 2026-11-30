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
- Design rules (November 2026 identity): the site should feel like this particular student AI club, not a template. Colors come from the logo: copper (`bg-copper`, `text-copper-deep`) and cornflower (`bg-cornflower`) as big solid blocks with ink text, plus `bg-night` bands with white text; the soft fills (`bg-peach-soft`, `bg-blue-soft`, `bg-lilac-soft`) are for small friendly cards inside pages. The signature graphic is `components/art/ModelField.tsx`: pixel mosaics drawn by small neural networks trained on the server at build time (`lib/art.ts`, seeded, no JS). Use real club data and photos instead of filler (photos with "fig. N" mono captions, the per-year lesson chart, name-seeded officer badges). Headings use the display font (Bricolage Grotesque, `--font-display`) at `font-bold tracking-tight`, big (section h2s `text-4xl sm:text-5xl`); body stays Geist; `font-mono text-xs` for labels. Prefer editorial layouts (ruled lists, numbered timelines) over grids of identical cards. Still no rotated stickers, floating animation, blur glows, gradient blobs, italic serif accent words, 3D button shadows, or `rounded-2xl`+ cards; use `rounded-md`/`rounded-lg` and reuse `components/ui/*` (PageHeader, SectionHeader, Button, FileLink).
- Copy rules: plain sentences, no slogans, no em dashes in prose. Page titles are just the page name; `app/layout.tsx` adds " | Westwood AI Club".
- Lessons, events, officers, and FAQ live in `data/lessons.json`, `data/special-events.json`, `data/officers.json`, and `data/faq.json` (see README "How to edit content"). The Playground math is `lib/ml.ts`; keep any data rendered on the server seeded so hydration matches.
