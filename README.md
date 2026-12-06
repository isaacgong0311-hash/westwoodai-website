# Westwood AI Club Website

Built with Next.js 16, TypeScript, and Tailwind CSS. Deployed on Vercel.  
Events come from the club's **Google Calendar**; everything else is in `/data/*.json` — no database needed.

The visual direction (November 2026) comes from the club itself: the logo's copper and cornflower blue as bold blocks next to dark navy bands, pixel mosaics drawn by small neural networks that the site trains while it builds (`lib/art.ts`, `components/art/ModelField.tsx`), real photos with "fig." captions, and real club data such as the chart of every slide deck since 2019. Type: Archivo set wide and heavy for headings, Inter for body text, JetBrains Mono for small labels, and the Silkscreen pixel font for the club wordmark. The design rules live in `AGENTS.md`.

---

## Running locally

```bash
cd westwoodai-website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before you push, run the same checks GitHub runs on every pull request (`.github/workflows/ci.yml`):

```bash
npm run lint
npm run typecheck
npm run build
```

`npm run check-links` checks that every slide deck, notebook, and club link still opens for someone who isn't signed in. GitHub runs it every Monday (`.github/workflows/links.yml`) and emails the repo owner if a link breaks or a Google file gets un-shared.

---

## How to edit content

**You never need to touch component code.** Events go in Google Calendar (below); everything else is a JSON file in `/data/` — edit it and push to GitHub (auto-deploys).

Pages with no content yet (empty `[]`, or `"current": null`) stay reachable but are left out of the nav, footer, and sitemap. They appear automatically once you add the first entry.

Only publish verified club information in these files. In particular, don't add a student project, competition entry, officer news note, or prompt result until the member or officer has supplied it.

The Lessons, Events, About, and FAQ pages were moved over from the club's [old Google Site](https://sites.google.com/view/westwoodaiclub/home) in October 2026. The Google Site's Member Attendance page was deliberately not copied (it lists students by name).

The calendar and leaderboard need the club's Google credentials described below. Without them, the calendar shows a schedule pending message and the leaderboard shows the officer roster as a zero-point preview; neither state represents live events or standings.

---

### Events & meetings — Google Calendar

The Calendar page, the homepage "Up next" card, and the past-meetings archive
all read from the club's public Google Calendar. **Officers never need to touch
code or redeploy** — add or edit an event in Google Calendar and the site
updates within ~15 minutes.

**Adding an event:**

- **Title** → the topic ("Intro to Neural Networks")
- **Location** → the room ("E1307"). Leave blank to use the default room from `data/config.json`.
- **Recurring meetings** → use Google's "Repeat" (e.g. every 2 weeks). Edit or cancel one date without affecting the rest.
- **Description** → optional `key: value` lines at the very top, then anything you want people to read:

```
type: speaker
presenter: Dr. Dean Teffer, Arctic Wolf
slides: https://docs.google.com/presentation/d/...

Bring questions! We'll have pizza.
```

| Key | Values | Default |
|---|---|---|
| `type` | `meeting` · `speaker` · `workshop` · `competition` · `social` · `deadline` · `hackathon` | `meeting` |
| `presenter` | any text | — |
| `slides` | a link — shows a "Slides" button (add it after the meeting too) | — |

Events marked **Private** in Google Calendar are hidden from the site.

**One-time setup** (already done if the calendar shows events):

1. From the club Gmail, create a calendar named "Westwood AI Club". In its settings, under "Access permissions for events", tick **Make available to public** and choose **See all event details**. Share it with officers ("Make changes to events").
2. Copy the calendar's ID (settings → "Integrate calendar" → Calendar ID, which looks like `abc123@group.calendar.google.com`) into `CLUB_CALENDAR_ID` in `lib/site.ts` and push. That's it: the site reads the calendar's public feed (`lib/ics.ts`), so there's no API key or Vercel setting to add.

The calendar ID isn't a secret. It's in the subscribe links on the Calendar page, which is how those links work.

**Optional: an API key.** With a Google Calendar API key the site reads events through the API instead, which adds an "Open in Google Calendar" button to each event. In [Google Cloud Console](https://console.cloud.google.com/) (free): create a project → enable the **Google Calendar API** → Credentials → **Create API key** → restrict it to the Calendar API. Then in Vercel → Project → Settings → Environment Variables, add `GOOGLE_CALENDAR_API_KEY` (and `GOOGLE_CALENDAR_ID` if you'd rather keep the ID out of the code; it wins over `CLUB_CALENDAR_ID`). Redeploy once. For local dev: `vercel env pull .env.local` (see `.env.example`).

If there's no calendar ID, the calendar isn't public, or Google is unreachable, the site still builds and the Calendar page says no dates are listed yet.

### Meeting defaults — `data/config.json`

Fallbacks for when nothing is on the calendar: default `time`, `room`, `teacher`, and a `note` shown while the schedule is TBD.

---

### Leaderboard — Google Form + Sheet

Points are tallied automatically from one **private** Google Sheet (owned by the club Gmail). The site reads it every ~15 minutes. Until it's set up, the page shows `data/members.json` instead.

**The sheet needs three tabs, named exactly:**

| Tab | Columns (row 1 headers) | Who fills it |
|---|---|---|
| `Roster` | `id` · `name` · `role` · `email` (optional) · `show full name` (optional, `TRUE`) | Officers, once per new member |
| `Checkins` | Created by the Google Form — `Timestamp`, `Name`, … | The form, automatically |
| `Awards` | `member id` · `category` · `date` · `note` | Officers, when someone earns points |

- **`role`**: `Member` or an officer title. For privacy (most members are minors), members show as "First L." unless `show full name` is `TRUE`; officers always show full names.
- **`category`** in Awards is one of: `project`, `projectDemo`, `competitionEntry`, `competitionPlacement`, `promptEntry`, `promptWinner`, `lesson` (or the label shown on the leaderboard, e.g. "Competition entry"). Point values are in `lib/points.ts`. Tip: add a dropdown (Data → Data validation) so nobody typos it.

**Check-in form:**

1. Create a Google Form with a **Name** question (dropdown of names from the Roster works best) and a **Code** short-answer question.
2. On the Code question: ⋮ → **Response validation** → Text → *is equal to* → today's code. **Change the code every meeting** and say it out loud in the room.
3. If the school's Google Workspace allows it, turn on **Collect email addresses** (verified) and fill the Roster's `email` column — check-ins then match by email, which stops people checking in friends.
4. Responses → **Link to Sheets** → pick the leaderboard sheet, then rename the new tab to `Checkins`.
5. Put the form's link in `data/config.json` as `"checkinUrl"` — a "Check in" button then appears on the homepage on meeting days.

A check-in counts once per person per day, and only on days that have a club event on the Google Calendar (so an old code can't be reused on a random Tuesday).

**One-time setup** (free):

1. Sheet: File → Settings → **Time zone: (GMT-06:00) Central Time**.
2. [Google Cloud Console](https://console.cloud.google.com/), same project as the calendar: enable the **Google Sheets API** → IAM & Admin → Service Accounts → **Create service account** (no roles needed) → Keys → Add key → **JSON**. A file downloads.
3. Share the sheet with the service account's email (`…@….iam.gserviceaccount.com`) as **Viewer**.
4. In Vercel env vars add `LEADERBOARD_SHEET_ID` (the long ID in the sheet's URL, between `/d/` and `/edit`) and `GOOGLE_SERVICE_ACCOUNT_KEY` (paste the entire JSON file's contents). Redeploy. Treat that JSON like a password — never commit it.

`data/members.json` is still used for the officer list on the homepage.

---

### Lessons — `data/lessons.json`

After each meeting, add its slides to the **first** year in `"years"` (the current school year). At the start of a new school year, add a new year object at the top — the Lessons page shows the first one as "This school year" and the rest as the archive.

```json
{
  "number": 3,                       ← optional; leave out for unnumbered talks
  "title": "Machine learning basics",
  "url": "https://docs.google.com/presentation/d/.../edit",
  "format": "slides",                ← slides | pptx | pdf | notebook | data
  "date": "2026-10-12"               ← optional
}
```

Colab notebooks and datasets go in that year's `"code"` list in the same shape. Make sure each file is shared as "Anyone with the link can view". `"resourcesDoc"` is the officers' AI tools & resources Google Doc.

`"path"` is the "Start here" learning path at the top of the Lessons page: `{ "title", "blurb", "lesson" (slides URL), "format", "lab"? (a `/playground#…` link), "notebook"? }`, in the order a new member should go through them. The archive's topic filters are worked out from lesson titles by keyword (`lib/topics.ts`) — add a word there if a new lesson lands in no topic.

### Playground

`/playground` has three in-browser labs (gradient descent, k-means, a small neural network). They run entirely client-side with no libraries; the math is in `lib/ml.ts` and each lab is a component in `components/playground/`. Nothing a visitor does there is sent anywhere.

### Special events — `data/special-events.json`

`"upcoming"` is for talks that are booked but haven't happened yet. Each one takes the same fields as a talk, plus `time: { "start": "16:30", "end": "17:30" }` in club time, an optional `room` (if it isn't the usual one in `data/config.json`), and an optional `about` (a few sentences about the talk and the speaker, with paragraphs split by `\n\n`). A talk with a time shows up right away on the Calendar with its own event page, in the homepage "Coming up" card, and at the top of the Events page, even before anyone puts it in Google Calendar. If it's in Google Calendar too, that copy wins, so it never shows twice. After the talk, move the entry into `"talks"` (keep `time` so it stays on this season's calendar) and add its `slides` and `photos`.

`"talks"` (newest first) feeds both the Events page and the homepage speaker cards: `id`, `date`, `speaker`, `role`, `org`, `topic` (short, for the homepage), `title` (the talk's full title), and optional `slides: { url, format }`, and optional `photos` (a key into `data/photos.json`). `org` can be `""` for speakers without one. `"outreach"` lists booths and presentations for younger students: `id`, `date`, `title`, `description`, optional `files: [{ label, url, format }]`.

### Photos — `public/photos/` and `data/photos.json`

Put the image in `public/photos/` (resize to about 1600px wide and strip location data from phone photos first), then add `{ "src", "width", "height", "alt" }` to `data/photos.json`: under `"club"` for the homepage grid, or under `"events"` → a key that a talk's `photos` field points to. **Every photo needs `alt` text describing what's in it**, e.g. "Students watch Keith Moore speak beside a projected slide."

### About & FAQ — `data/officers.json`, `data/faq.json`

The current officer team is `data/members.json`. When a new team takes over, move the outgoing team into `officers.json` → `"pastTeams"` (newest first) as `{ "year": "2026–27", "officers": [{ "role", "name" }] }`; the homepage club history is built from it. FAQ entries are `{ "question", "answer", "link"?: { "label", "href" } }`.

### Student project program — `data/student-projects.json`

The top of the Projects page: the four steps, the project idea form (`ideasForm`), and the topic list. Update the form link if the officers make a new one.

### Projects — `data/projects.json`

```json
{
  "id": "my-project",
  "title": "Project Name",
  "author": "First Last",
  "authorId": "first-last",
  "description": "What it does in 1-2 sentences.",
  "category": "LLMs",   ← LLMs | CV | ML | RL | Other
  "tags": ["Python", "PyTorch"],
  "status": "active",   ← active | completed | demo
  "link": "https://github.com/westwoodai/...",  ← optional
  "date": "2026-09-15"
}
```

---

### Competitions — `data/competitions.json`

```json
{
  "id": "comp-name-year",
  "name": "Competition Name",
  "organizer": "Organizer",
  "type": "external",          ← internal | external
  "deadline": "2026-10-01",     ← optional; only once it's announced
  "timing": "Registration opens January 2027", ← shown instead while there's no deadline
  "difficulty": "intermediate", ← beginner | intermediate | advanced
  "prize": "$500",
  "status": "open",            ← open | forming | upcoming | closed
  "description": "What the competition is about.",
  "link": "https://...",       ← optional
  "participants": ["member-id"]  ← ids from members.json; shown as names
}
```

Each competition's `deadline` also shows up on the Calendar automatically, so don't add it to Google Calendar too. Leave `deadline` out until there's a real date and use `timing` instead.

---

### Hackathon — `data/hackathon.json`

The `/hackathon` page for WarriorHacks, the club's online hackathon, is built from this one file. Change the file and the page, the home page note, and the calendar all update.

- **`dates`**: `start` is Day 1 of building, `lastBuildDay` is the last building day, `submissionsClose` is the end of the grace period, and `winners` is when winners are announced. The page works out "Day 3 of 12", the countdown, and the day strip from these, in club time.
- **`devpost`** and **`discord`**: the Devpost page and the Discord invite. Leave `discord` as `null` until there's an invite; the page says it's coming. A `discord.gg/...` link also shows the server's live member count.
- **`final`**: leave it `false` while the officers are still settling the tracks, rules, and judging. The page marks those parts as drafts. Set it to `true` once they're final.
- **`tracks`**, **`rules`**, **`judging`**, **`faq`**: plain text. FAQ entries take the same fields as `data/faq.json`.
- **`prizes`** (`{ "place", "prize" }`), **`judges`** (`{ "name", "role" }`), and **`sponsors`** (`{ "name", "url"? }`) say "To be announced" until they have entries.
- **`sessions`**: workshops, livestreams, or office hours during the 12 days, as `{ "date", "title", "text"?, "time"?: { "start": "19:00", "end": "20:00" }, "where"? }` with times in club time. Each one goes in the page's schedule and on the Calendar.

The building days, the submission deadline, and winners day go on the Calendar automatically, so don't add them to Google Calendar too. The hackathon has the Competitions spot in the header until winners day; after that both pages are in the footer, and the home page note goes away.

---

### News digest — `data/news.json`

```json
{
  "id": "unique-slug",
  "title": "Article headline",
  "source": "The Verge",
  "sourceUrl": "https://theverge.com/...",
  "date": "2026-09-01",
  "summary": "One paragraph summary of the article.",
  "officerTake": "Your take on why this matters to us.",
  "officer": "Your Name",
  "hot": true,          ← true = 🔥 HOT badge
  "category": "LLMs"
}
```

---

### Prompt of the Week — `data/prompt.json`

Set `"current"` to the week's challenge (or `null` for none):

```json
{
  "current": {
    "id": "2026-w40",
    "title": "Explain backprop to a 5th grader",
    "description": "What to do, in a sentence or two.",
    "context": "Rules or setup text (line breaks are kept).",
    "postedBy": "Your Name",
    "postedDate": "2026-09-28",
    "deadline": "2026-10-05",
    "difficulty": "medium",   ← easy | medium | hard
    "entries": []
  }
}
```

Members submit in the Discord channel. To feature the best ones on the site, add them to `"entries"` as `{ "id", "author", "authorId", "content", "votes", "submittedAt" }` — they're shown ranked by `votes`.

---

## Deploying to Vercel

The live site is the **`westwoodai-website2`** Vercel project: <https://westwoodai-website2.vercel.app>. `lib/site.ts` (`SITE_URL`) points at it.

Every push to `main` deploys to production automatically (about a minute). Pull requests get a preview deployment first.

The app is at the repo root, so there's no Root Directory to set.

---

## Replacing the old Google Site (launch checklist)

Everything from sites.google.com/view/westwoodaiclub is already on this site. The Member Attendance sheet was left out on purpose because it lists students by name. These last steps need someone with the club's accounts:

1. **Point the short link at the new site.** `tinyurl.com/whsaiweb` is printed on every meeting deck and still goes to the Google Site. In the TinyURL account that owns it, change its destination to `https://westwoodai-website2.vercel.app`.
2. **Turn on the live calendar and leaderboard** (optional but recommended). For the calendar, make the club calendar public and put its ID in `CLUB_CALENDAR_ID` in `lib/site.ts` (steps in "Events & meetings" above). For the leaderboard, in Vercel → `westwoodai-website2` → Settings → Environment Variables, add `LEADERBOARD_SHEET_ID` and `GOOGLE_SERVICE_ACCOUNT_KEY` (steps in "Leaderboard" above), then redeploy. Until then the Calendar shows "No dates listed yet", and the Leaderboard stays out of the menu.
3. **Leave a pointer on the Google Site.** Replace its home page text with:
   > This site has moved! The Westwood AI Club website is now at westwoodai-website2.vercel.app, with every meeting's slides, guest talks, and how to join.

   Keep the Google Site published for a few weeks so old links still land somewhere, then unpublish it.
4. **Update the email signature and Schoology/Classroom posts** so the "Website" link points to the new address.
5. **Discord link (checked December 2026).** `tinyurl.com/aicord` (`LINKS.discord` in `lib/site.ts`) opens the club server, WWHS AI Club. The live member count on the site reads the invite code in `DISCORD_INVITE`, so if the officers ever make a new invite, update both.
6. **Update the interest form's description.** The Google Form still says "Website: sites.google.com/view/westwoodaiclub/home". In the form editor, change that line to the new address. The form is embedded on `/join`, so people see that text right on the site.

---

## Adding a custom domain

Vercel dashboard → your project → Settings → Domains.

---

## Club links

These are defined once in `lib/site.ts` (`LINKS`); change them there.

| | |
|---|---|
| Instagram | https://www.instagram.com/warriorai/ |
| Discord | https://tinyurl.com/aicord |
| GitHub | https://github.com/westwoodai |
| Email | wwhs.aiexploration@gmail.com |
| Linktree | https://linktr.ee/westwoodhsaiclub |

---

## Tech stack

| Tool | Purpose |
|------|---------|
| Next.js 16 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Google Calendar API | Events |
| Vercel | Hosting |

**Upgrading to a real database later:** all TypeScript interfaces are in `/lib/types.ts`. When you switch to Supabase, replace the JSON imports in each `app/*/page.tsx` with async fetch calls — the component code stays the same.
