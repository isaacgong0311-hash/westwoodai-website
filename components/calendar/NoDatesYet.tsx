import AgendaList from "@/components/calendar/AgendaList";
import { LessonLink } from "@/components/lessons/LessonList";
import NewTabNote from "@/components/ui/NewTabNote";
import { lessonYears } from "@/lib/content";
import { LINKS } from "@/lib/site";
import type { ClubEvent, SiteConfig } from "@/lib/types";

const REMINDERS = [
  { label: "Mailing list", text: "Fill out the interest form and meeting emails come to you.", href: "/join" },
  { label: "Discord", text: "Reminders go up here, and it's where people talk between meetings.", href: LINKS.discord },
  { label: "Instagram", text: "Follow @warriorai for reminders and recaps.", href: LINKS.instagram },
];

/**
 * What the Calendar shows before the Google Calendar is connected: anything
 * already announced on the site (guest talks, deadlines), the regular
 * schedule, where reminders go out, and this year's meetings so far, so the
 * page is still useful instead of an empty box.
 */
export default function NoDatesYet({ defaults, upcoming = [] }: { defaults: SiteConfig["nextMeeting"]; upcoming?: ClubEvent[] }) {
  const thisYear = lessonYears[0];
  return (
    <div className="space-y-12">
      {upcoming.length > 0 && (
        <section aria-labelledby="coming-up-title">
          <h2 id="coming-up-title" className="text-2xl font-bold tracking-tight text-ink">
            Coming up
          </h2>
          <div className="mt-2 max-w-3xl">
            <AgendaList events={upcoming} />
          </div>
        </section>
      )}

      <section aria-labelledby="when-title" className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
        <div className="rounded-lg bg-sand p-6">
          <h2 id="when-title" className="text-2xl font-bold tracking-tight text-ink">When we meet</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="font-mono text-xs text-ink-muted">Days</dt>
              <dd className="mt-0.5 text-base">Mondays or Wednesdays, alternating</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-ink-muted">Time</dt>
              <dd className="mt-0.5 text-base">{defaults.time} to 5:30 PM</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-ink-muted">Where</dt>
              <dd className="mt-0.5 text-base">
                Room {defaults.room}, {defaults.teacher}&apos;s room
              </dd>
            </div>
          </dl>
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink">Get the dates</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Regular meeting dates aren&apos;t on this page yet. These are the places they go out:
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {REMINDERS.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="lift group block h-full rounded-lg bg-white p-4 shadow-card"
                >
                  <span className="font-display text-lg font-bold text-ink group-hover:text-accent">{r.label}</span>
                  <span className="mt-1 block text-sm leading-snug text-ink-muted">{r.text}</span>
                  {r.href.startsWith("http") && <NewTabNote />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="so-far-title">
        <h2 id="so-far-title" className="text-2xl font-bold tracking-tight text-ink">
          This year so far
        </h2>
        <p className="mt-1 text-sm text-ink-muted">Slides from every {thisYear.year} meeting, newest first.</p>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...thisYear.lessons].reverse().map((l) => (
            <li key={l.url} className="rounded-lg bg-white shadow-card p-4">
              <p className="font-mono text-xs text-ink-muted">{l.number ? `Meeting ${l.number}` : "Meeting"}</p>
              <LessonLink lesson={l} className="mt-1" />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
