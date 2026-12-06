# Webmaster Ideas Backlog (December 3, 2026)

A running list of things the webmaster can build or set up for the Westwood AI Club. Ideas are grouped by what each one needs, so it's clear which can start right away. Move items to "Built" as they ship.

## Built

- [x] **Tokenizer lab** (`/playground#read-like-a-chatbot`, `lib/tokenizer.ts`):
  - What it is: a byte-pair-encoding tokenizer trained on the server from the titles of every slide deck, notebook, and talk, so it runs on the club's own data.
  - What it teaches: how chatbots split text, and why typos cost more tokens. "neural networks" is 4 tokens, but "nueral netwrks" is 9.
  - It's linked from the "How chatbots read" step on the Lessons page.
- [x] **Printable flyer** (`/flyer`):
  - One letter-size page with the group photo, meeting facts, and QR codes for the interest form, Discord, and website.
  - The QR codes are drawn on the server.
  - The site header and footer drop away when printing.
- [x] **Weekly link checker** (`scripts/check-links.mjs`, `.github/workflows/links.yml`, `npm run check-links`):
  - It checks every link in `data/*.json` and `lib/site.ts` every Monday, and on any PR that touches data.
  - A Google file that was un-shared shows up as "private", and the run fails so GitHub emails the repo owner.
- [x] **Accessibility page** (`/accessibility`): what we aim for (WCAG 2.2 AA), how we check, known limits, and how to report a problem.
- [x] **Calmer look** (December 3): a light header, soft sand bands instead of navy ones, navy buttons, lighter heading weights, and pastel model art.
- [x] **Club integrations:**
  - `/join` has the interest form right on the page, next to what happens after you sign up. Every "Join the club" button goes there.
  - The home and Lessons pages show the latest meeting's slides. It's the first slide until you click, then Google's viewer, so visitors get no Google cookies unless they ask for the deck.
  - A Discord card with the live member and online counts sits on `/join` and at the bottom of every page.
- [x] **Hackathon page** (`/hackathon`, December 6): WarriorHacks 2.0, "12 Days of AI", online December 26 to January 11.
  - Everything comes from `data/hackathon.json`: dates, tracks, rules, judging, prizes, judges, sponsors, FAQ, and workshops.
  - It shows where things stand ("Starts in 20 days", "Day 3 of 12", "Grace period") and a strip of the 12 building days, all worked out on the server.
  - The dates go on the Calendar, and the home page has a note about it until winners day.
  - Still needed from the officers: the hackathon Discord invite, final tracks and rules (then set `final` to `true`), prizes, judges, and sponsors.

## Ready to build (no accounts or money needed)

- **More Playground labs, one per lesson:**
  - "Teach a computer to see": draw a digit and a tiny classifier guesses it.
  - A decision tree on Titanic-style data.
  - k-nearest neighbors.
  - An overfitting demo, where a curve wiggles through every point.
- **Glossary:** plain-English definitions of the words the lessons use (gradient descent, loss, overfitting, token, attention), linked from lessons and labs. It's useful for beginners and for search.
- **A page per meeting:**
  - Each lesson gets a short summary, its slides, its notebook, and the matching lab.
  - The summaries can be drafted from the slides for officers to check before they go up.
- **Lessons feed:** an RSS feed so members get new slides in a reader app.
- **"Speak at our club" page:** what guest speakers can expect, past speakers, and how to reach the Outreach Coordinator. It makes inviting the next speaker easier.
- **Accessibility check in CI:** run the same axe-core check on every pull request, so the accessibility page's promise stays true without anyone remembering to run it.
- **Officer how-to:** step-by-step instructions, with screenshots, for adding a lesson, talk, or photo through GitHub's web editor, so the next webmaster can take over.
- **Dark mode.**

## Needs a decision or an account (yours or the officers')

- **Google Calendar:**
  - The live calendar and "next meeting" card are already built.
  - Add the calendar ID and API key in Vercel (README "Deploying to Vercel").
- **Leaderboard:** already built. It needs the Google Sheet and a service-account key.
- **Custom domain:**
  - Something like `westwoodai.org`, at roughly $10 to $15 a year.
  - Then repoint tinyurl.com/whsaiweb to it.
- **Analytics:**
  - Vercel Web Analytics doesn't use cookies, and it would show which pages members actually use.
  - Check the school's rules first, since most visitors are students.
- **"Ask the club" AI helper:**
  - A chatbot that answers questions from the FAQ and lesson titles.
  - It's the strongest showcase for an AI club, and the biggest commitment: an API key, a monthly spending cap, and care about what it says to students.
- **Meeting check-in:**
  - `data/config.json` already has a `checkinUrl` slot, and the next-meeting card shows a "Check in" button on meeting days.
  - It needs the officers' check-in form.

## Needs content from officers or members

- Photos from this year's meetings, with permission to post them.
- Member project write-ups. The Projects page has no posted projects yet.
- Short meeting recaps for the News page (`data/news.json` is empty).
- Where past officers ended up, with their OK, for an alumni section.

## Webmaster habits

- After each meeting, add the slides to `data/lessons.json`. The home page, Lessons page, and chart update themselves.
- If the Monday link check fails, open the run summary. It names the file and the link to fix.
- Before pushing, run `npm run lint`, `npm run typecheck`, and `npm run build`. CI runs them too.
