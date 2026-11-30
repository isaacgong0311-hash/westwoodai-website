# Site Polish Workplan (November 29, 2026)

> **For agentic workers:** Work through this plan task by task, checking off each box (`- [x]`) as you finish it.

**Goal:** Polish the parts of the site the last three visual rounds didn't reach. Make link previews look like the site, remove controls that do nothing with JavaScript off, make headings consistent, and add checks so a broken build can't reach `main` unnoticed.

**Ground rules:** Follow AGENTS.md: the design rules, the copy rules, club time for dates, and pages that work with JavaScript off. Don't invent content. Anything that needs the officers goes in the last section instead of being made up.

**Tech stack:** Next.js 16.2.6 App Router, React 19, Tailwind CSS 4, TypeScript, and `next/og` for share images.

---

## Task 1: Share previews that look like the club

Links pasted into Discord, iMessage, or Instagram still show the old cold card. It has a beige background, no photo, and the default font.

- [x] Copy Bricolage Grotesque Bold (OFL) and Geist Regular/Medium into `assets/fonts/` so Satori can load them at build time. Satori can't read woff2, so use `.woff` and `.ttf`.
- [x] Redesign `lib/og.tsx`: a peach panel with the logo, the eyebrow pill, the title in Bricolage, and the subtitle in Geist. A real club photo fills the right side.
- [x] Pass a photo for each page: the group photo for home, a guest talk for events, a classroom meeting for lessons, and the classroom computers for the playground. Pick each one by alt text through `photoByAlt`, so reordering `photos.json` doesn't swap them.
- [x] Footer line in the club's voice, with meeting days, room, and "free, no experience needed".
- [x] Render all four images and look at them.
- [x] Found while picking photos: `club-3.jpg` was labeled "A student presents" but shows guest speaker Keith Moore, and `club-5.jpg` was labeled "an AI Club lesson" but is Dr. C. J. Paul's Kyndryl talk. Both alt texts are corrected, and the Lessons header now uses a real student-led meeting.

## Task 2: Lessons archive works without JavaScript

The search box and topic buttons render with JavaScript off, but typing or clicking does nothing.

- [x] Show the search and topic filters only after hydration (`lib/useHydrated.ts`, built on `useSyncExternalStore`). The full list still renders on the server. The same check found 35 dead Playground controls; `LabFrame` now holds those back too, and the existing `<noscript>` note explains why.
- [x] Headings use the display style (`font-bold tracking-tight`). Each year gets a soft band header with its lesson count.

## Task 3: Consistent headings

These headings still use `font-semibold`, which looks like the old design next to the new pages: Lessons "More reading", Projects steps and project cards, Competitions, News, Prompt, Playground "Want to see the code?", calendar event page, EmptyState, LabFrame, MonthGrid, and PointsBreakdown.

- [x] Switch them to `font-bold tracking-tight`. Sizes stay the same.

## Task 4: A friendlier 404

- [x] Show a club photo and links to the main pages (Lessons, Events, Playground, and Calendar), not just "Back home".

## Task 5: Speed check

- [x] Run Lighthouse (mobile) on home, lessons, and events against a local production build.
- [x] Fix anything it flags that we control. Result: 100 in performance, accessibility, best practices, and SEO on all three pages (LCP 0.9 s, CLS 0), so nothing needed fixing.

## Task 6: Guardrails

- [x] Add a `typecheck` script (`tsc --noEmit`).
- [x] Add `.github/workflows/ci.yml` to run lint, typecheck, and build on pushes and pull requests to `main`. Vercel only shows whether the build passed. Lint and type errors could still slip through.

## Task 7: Verify and ship

- [x] `npm run lint`, `npm run typecheck`, `npm run build`, `git diff --check`
- [x] axe-core (WCAG 2.2 AA) on every page at 1280, 768, and 320px
- [x] Every page with JavaScript off: content present, no dead controls
- [x] Screenshots of the changed pages
- [ ] Draft PR, wait for the Vercel builds, merge, check production

## Waiting on the club (not something code can fix)

- New photos from this year's meetings (the newest photos are from last year's talks).
- Officer headshots, if the officers want them instead of initials.
- Hackathon page, once there's a date and a room.
- Launch steps in the README checklist:
  - Repoint tinyurl.com/whsaiweb.
  - Post a "we moved" note on the Google Site.
  - Add the Google Calendar and leaderboard keys to Vercel.
  - Confirm which Discord invite is current.
