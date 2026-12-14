<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project notes

- Content sources: events come from Google Calendar via `lib/calendar.ts` (parsing conventions in README "Events & meetings"). With only a calendar ID (`CLUB_CALENDAR_ID` in `lib/site.ts`, or the `GOOGLE_CALENDAR_ID` env var) it reads the public iCal feed through `lib/ics.ts` (ical.js expands repeats, skipped dates, and moved dates, and keeps Google's event IDs); with `GOOGLE_CALENDAR_API_KEY` it uses the API. Booked guest talks in `data/special-events.json` (`upcoming`, or any talk with a `time`) become calendar events too (`talkEvent` in `lib/calendar.ts`), and a Google Calendar event at the same time replaces one. Until a club calendar ID is set, `/calendar` shows `NoDatesYet` with those announced events on top; leaderboard standings come from a private Google Sheet via `lib/leaderboard.ts` (service-account auth in `lib/google-auth.ts`, falls back to `data/members.json`); everything else is `data/*.json`, read through `lib/content.ts` (which also decides which pages appear in nav/footer/sitemap). No database.
- All dates must be formatted in club time (`CLUB_TZ` in `lib/utils.ts`) — Vercel renders in UTC.
- Pages must render fully with JS disabled; animation is progressive enhancement only. Buttons and inputs that need JS wait for `useHydrated()` (`lib/useHydrated.ts`) so nobody gets a control that does nothing.
- Current roadmap: `docs/superpowers/plans/2026-09-25-calendar-and-full-site.md` (all three phases built; going live needs the Google setup steps in README).
- Latest polish pass: `docs/superpowers/plans/2026-11-29-site-polish.md` (share images, no-JS controls, CI). Share images are drawn by `lib/og.tsx` with fonts from `assets/fonts/`; run `npm run lint`, `npm run typecheck`, and `npm run build` before pushing.
- Webmaster backlog: `docs/superpowers/plans/2026-12-03-webmaster-ideas.md` (what's built, what's ready, what needs a decision). Tools from it:
  - `/flyer` is the printable flyer. Its QR codes are drawn on the server with `qrcode`, and the site header and footer are `print:hidden`.
  - `/accessibility` is the accessibility statement. Keep its claims true.
  - `lib/tokenizer.ts` is the BPE tokenizer behind the fourth Playground lab. It's trained in `app/playground/page.tsx`.
  - `npm run check-links` (`scripts/check-links.mjs`) runs weekly in `.github/workflows/links.yml`.
  - `/hackathon` is the club's hackathon (12 Days of AI, winter 2026-27), built from `data/hackathon.json`. `lib/content.ts` turns it into the first competition and `lib/calendar.ts` adds its first and winners days; `lib/hackathon.ts` words the status. Devpost is the official source, so keep the dates and rules matching it.
- Design rules (November 2026 identity, the refinement pass in `docs/superpowers/plans/2026-11-30-refinement.md`, and the December calm pass). The site should feel like this particular student AI club, built with restraint and easy on the eyes:
  - **Color, calm 60/30/10:** cool paper (`#f6f8fb`) and white as the base, a misty blue `bg-sand` (`#ebf0f7`, the name is historical) for at most two bands per page (no dark bands), navy ink for text and the main button (`Button` primary is `bg-ink`, `ink-soft` on hover), and copper as the single accent. `--color-accent` is copper-deep (`#a3501d`, at least 4.5:1 on sand, paper, and white), used for links and small markers. Cornflower is only for data and the model art. No pastel card fills.
  - **Dark mode:** follows the device setting (`prefers-color-scheme`, screen only, so printing stays light). It works by giving the same tokens dark values in `app/globals.css`, so use the tokens (`bg-white`, `text-ink`, `var(--color-…)`) and never hard-code a light color. Every pair stays at least 4.5:1. `.scheme-light` keeps an element light (the flyer sheet). The model art reads `--art-*` variables, and Playground canvases read the event colors from CSS at draw time. Check both schemes with axe after color changes.
  - **Header:** `bg-paper/90` with a hairline rule, the active page in a soft copper pill, and the primary "Join the club" button that goes to `/join`.
  - **Surfaces:** white cards with `shadow-card` (add `lift` for a hover rise), no borders on cards or photos. Borders are only for inputs, controls, plots, and hairline rules in lists.
  - **Buttons:** every button and button-styled link gets its classes from `buttonClass` or `chipClass` in `components/ui/buttonStyles.ts`. They are capsules, 44px tall (`md`) or 36px (`sm`, for the header and Playground controls). Primary is navy and turns `ink-soft` on hover; secondary is white with a thin ring. No copper buttons. Pressing shrinks a button to 97%, and reduced motion turns that off. A forward arrow marks a next step on this site and ↗ marks a link that leaves it (`ButtonIcon` in `components/ui/Button.tsx`). Keep it to one or two buttons side by side.
  - **Signature art:** `components/art/ModelField.tsx` (pixel mosaics drawn by small networks trained at build time in `lib/art.ts`). Use it once per page, not as wallpaper. On light pages use `tone="soft"`; the dark tone is only for the printed flyer.
  - **Real content:** club photos with the `photo` treatment and short "fig. N" captions, the per-year lesson chart, and name-seeded officer badges.
  - **Type:** Archivo for headings (`--font-display`; h1 104% width at weight 700, h2 and h3 100% width at weight 600, set in `app/globals.css`; `.display-wide` 125% only for the home headline) with `tracking-tight`; Inter for body at line-height 1.65. `font-mono` (JetBrains Mono) only for captions, dates, and data. `font-pixel` (Silkscreen) only in the wordmark.
  - **Labels:** no eyebrow labels above headings and no decorative count labels.
  - **Layout:** editorial layouts (ruled lists, numbered timelines) over grids of identical cards.
  - **Motion:** transform and opacity only, about 200ms ease-out, and nothing moves under reduced motion.
  - **Still banned:** rotated stickers, floating animation, blur glows, gradient blobs, italic serif accent words, 3D button shadows, and `rounded-2xl`+ cards. Reuse `components/ui/*`.
- Club integrations (December 2026). Keep each one working with JS off and when Google or Discord is down:
  - `/join` embeds the Google interest form (`INTEREST_FORM_EMBED` in `lib/site.ts`) next to a plain link to it, and links the parent consent form (`LINKS.consentForm`, required by Texas for school clubs). Every "Join the club" button goes to `/join`. `/events` links the guest speaker form (`LINKS.speakerForm`).
  - `components/club/SlidesEmbed.tsx` shows the latest deck on the home and Lessons pages, every deck on its own page (`app/lessons/[year]/[n]`, addresses from `href` set in `lib/content.ts`), and the deck on a calendar event page when the event has a `slides:` line. It starts as the first slide (Drive's thumbnail, resized by `next/image`; the pattern is in `next.config.ts`) and loads Google's viewer only when someone clicks, so no Google cookies are set until then.
  - `components/club/DiscordCard.tsx` shows live member and online counts from Discord's public invite API (`lib/discord.ts`, `DISCORD_INVITE`), refreshed hourly, and falls back to a plain invite.
- Accessibility (WCAG 2.2 AA, which covers the ADA's WCAG 2.1 AA; claims live on `/accessibility`, keep them true):
  - Never remove focus outlines (`outline-none`); things that fill a clipped box use `.inset-focus`. `html` has `scroll-padding-top` so the sticky header never covers focus.
  - Text fields use `border-field` (3:1), not `border-rule`, and have a visible `<label>`.
  - Nothing by color alone: event types use `TypeDot` shapes, links are underlined.
  - Playground plots use `PlotPad` (click on release, arrow keys and Enter, announced). Lab stats are announced through LabFrame's settled `aria-live` text, never a live region that changes every frame.
  - Targets are at least 24px or spaced apart. Re-run axe and a keyboard pass in both schemes after UI changes.
- Copy rules: plain sentences, no slogans, no em dashes in prose. Page titles are just the page name; `app/layout.tsx` adds " | Westwood AI Club".
- Lessons, events, officers, and FAQ live in `data/lessons.json`, `data/special-events.json`, `data/officers.json`, and `data/faq.json` (see README "How to edit content"). The Playground math is `lib/ml.ts`; keep any data rendered on the server seeded so hydration matches.
