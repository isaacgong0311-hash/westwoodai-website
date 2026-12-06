import type { Metadata } from "next";
import type { ReactNode } from "react";
import ModelField from "@/components/art/ModelField";
import DiscordCard from "@/components/club/DiscordCard";
import Button from "@/components/ui/Button";
import FaqList from "@/components/ui/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import NewTabNote from "@/components/ui/NewTabNote";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import { buildDays, hackathon, hackathonPhase, longDay, phaseText, shortDay } from "@/lib/hackathon";
import { SITE_URL } from "@/lib/site";
import { dateKey, formatTime, clubTime } from "@/lib/utils";

const { name, theme, summary, dates, devpost, discord } = hackathon;
const EMAIL = "wwhs.aiexploration@gmail.com";

export const metadata: Metadata = {
  title: name,
  description: `${theme}, the Westwood AI Club's online hackathon, ${shortDay(dates.start)} to ${shortDay(dates.winners)}. ${hackathon.eligibility}`,
};

// The day count and "Day N of 12" are worked out when the page renders, so rebuild hourly.
export const revalidate = 3600;

const DAY_MS = 86400000;
const nextDay = (day: string) => new Date(Date.parse(day) + DAY_MS).toISOString().slice(0, 10);
const graceStart = nextDay(dates.lastBuildDay);
const graceDays = Math.round((Date.parse(dates.submissionsClose) - Date.parse(dates.lastBuildDay)) / DAY_MS);

/** A note that the officers are still settling this part, shown until `final` is true in data/hackathon.json. */
function DraftNote({ children }: { children: ReactNode }) {
  if (hackathon.final) return null;
  return (
    <p className="mt-5 flex items-baseline gap-2.5 text-sm text-ink-muted">
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full bg-copper" />
      <span>{children}</span>
    </p>
  );
}

interface Row {
  start: string;
  end?: string;
  title: string;
  text: string;
}

/** The phases, with any workshops or livestreams from the data file slotted in by date. */
function scheduleRows(): Row[] {
  const sessions: Row[] = hackathon.sessions.map((s) => ({
    start: s.date,
    title: s.title,
    text: [
      s.time && `${formatTime(clubTime(s.date, s.time.start))} to ${formatTime(clubTime(s.date, s.time.end))} Central`,
      s.where,
      s.text,
    ]
      .filter(Boolean)
      .join(". "),
  }));
  const phases: Row[] = [
    {
      start: dates.start,
      end: dates.lastBuildDay,
      title: `${buildDays().length} days of building`,
      text: "Building starts on Day 1. Find a team in the Discord if you want one, and ask questions there as you go.",
    },
    {
      start: graceStart,
      end: dates.submissionsClose,
      title: "Grace period",
      text: `After Day ${buildDays().length} you get ${graceDays} more days to finish your demo video and write-up. Submit on Devpost by the last one.`,
    },
    { start: dates.winners, title: "Winners announced", text: "On Devpost and in the Discord." },
  ];
  // Stable sort: a phase stays ahead of a session that starts the same day.
  return [...phases, ...sessions].sort((a, b) => a.start.localeCompare(b.start));
}

const STEPS = [
  {
    title: "Register on Devpost",
    text: `Sign up on the ${name} page. You'll submit your project there too.`,
    link: { href: devpost, label: `${name} on Devpost` },
  },
  {
    title: "Join the Discord",
    text: discord
      ? "Announcements, questions, and finding teammates all happen there."
      : "Announcements, questions, and finding teammates will all happen there. The invite goes up on this page before kickoff.",
    link: discord ? { href: discord, label: "Discord invite" } : undefined,
  },
  { title: "Build something", text: `Pick a track and build it between ${longDay(dates.start)} and ${longDay(dates.lastBuildDay)}.` },
  { title: "Submit it", text: `Send in a short demo video, a write-up, and your code on Devpost by ${longDay(dates.submissionsClose)}.` },
];

export default function HackathonPage() {
  const now = hackathonPhase();
  const { headline, detail } = phaseText(now);
  const today = dateKey(new Date());
  const days = buildDays();
  const open = now.phase === "before" || now.phase === "building" || now.phase === "grace";
  const rows = scheduleRows();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: `${name}: ${theme}`,
          description: summary,
          startDate: dates.start,
          endDate: dates.winners,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          location: { "@type": "VirtualLocation", url: devpost },
          isAccessibleForFree: true,
          url: `${SITE_URL}/hackathon`,
          organizer: { "@type": "Organization", name: "Westwood AI Club", url: SITE_URL },
        }}
      />
      <PageHeader
        title={name}
        description={summary}
        stats={[
          { value: shortDay(dates.start), label: "building starts" },
          { value: String(days.length), label: "days to build" },
          { value: String(hackathon.tracks.length), label: "tracks" },
        ]}
      />

      <section aria-labelledby="status-title" className="mb-20 overflow-hidden rounded-lg bg-white shadow-card">
        <ModelField dataset="spiral" seed={12} cols={120} rows={2} tone="soft" showPoints={false} className="h-3 w-full" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="status-title" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {headline}
            </h2>
            <p className="font-mono text-xs text-ink-muted">
              {`${shortDay(dates.start)} to ${shortDay(dates.winners)}, online`}
            </p>
          </div>
          <p className="mt-2 text-ink-muted">{detail}</p>

          {/* One segment per building day: filled once it's done, copper for today. */}
          <ol aria-label={`The ${days.length} days of building`} className="mt-7 grid grid-cols-6 gap-x-1.5 gap-y-5 sm:grid-cols-12">
            {days.map((day, i) => {
              const state = day < today ? "done" : day === today ? "today" : "ahead";
              return (
                <li key={day} aria-current={state === "today" ? "date" : undefined}>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-2 rounded-[2px]",
                      state === "done" ? "bg-ink" : state === "today" ? "bg-copper" : "bg-rule",
                    )}
                  />
                  <span className={cn("mt-2 block font-mono text-xs", state === "today" ? "font-semibold text-ink" : "text-ink")}>
                    Day {i + 1}
                  </span>
                  <time dateTime={day} className="block font-mono text-[11px] text-ink-muted">
                    {shortDay(day)}
                  </time>
                  {state !== "ahead" && <span className="sr-only">{state === "today" ? ", today" : ", done"}</span>}
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={devpost} external>
              {open ? "Register on Devpost" : "See the projects on Devpost"}
            </Button>
            {discord && (
              <Button href={discord} external variant="secondary">
                Join the Discord
              </Button>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="challenge" className="mb-20">
        <SectionHeader id="challenge" title="The challenge" />
        <p className="max-w-3xl text-lg leading-relaxed text-ink">{hackathon.challenge}</p>
        <ol className="mt-8 border-t border-rule">
          {hackathon.tracks.map((t, i) => (
            <li key={t.name} className="grid gap-x-6 gap-y-1 border-b border-rule py-5 sm:grid-cols-[2.5rem_11rem_1fr] sm:items-baseline">
              <span aria-hidden="true" className="font-display text-2xl font-semibold leading-none text-copper-deep tabular-nums">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-ink">{t.name}</h3>
              <p className="leading-relaxed text-ink-muted">{t.text}</p>
            </li>
          ))}
        </ol>
        <DraftNote>The tracks are a draft. The officers will post the final ones on Devpost before kickoff.</DraftNote>
      </section>

      <div className="mb-20 grid gap-16 md:grid-cols-2 md:gap-12">
        <section aria-labelledby="schedule">
          <SectionHeader id="schedule" title="Schedule" />
          <ol className="border-t border-rule">
            {rows.map((r) => {
              const current = today >= r.start && today <= (r.end ?? r.start);
              return (
                <li key={`${r.start}-${r.title}`} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-4">
                  <p className="pt-0.5 font-mono text-xs leading-relaxed text-ink-muted">
                    <time dateTime={r.start}>{shortDay(r.start)}</time>
                    {r.end && (
                      <span className="block">
                        to <time dateTime={r.end}>{shortDay(r.end)}</time>
                      </span>
                    )}
                  </p>
                  <div>
                    <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold tracking-tight text-ink">
                      {r.title}
                      {current && <span className="rounded-full bg-copper/15 px-2 py-0.5 font-sans text-xs font-medium text-ink">Now</span>}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{r.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="take-part">
          <SectionHeader id="take-part" title="How to take part" />
          <ol className="space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span aria-hidden="true" className="w-5 shrink-0 font-display text-2xl font-semibold leading-none text-copper-deep tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-muted">{s.text}</p>
                  {s.link && (
                    <a href={s.link.href} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block text-sm">
                      {s.link.label}
                      <NewTabNote />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-rule pt-4 text-sm text-ink-muted">Who can enter: {hackathon.eligibility}</p>
        </section>
      </div>

      <div className="mb-20">
        <div className="grid gap-16 md:grid-cols-2 md:gap-12">
          <section aria-labelledby="rules">
            <SectionHeader id="rules" title="Rules" />
            <ul className="border-t border-rule">
              {hackathon.rules.map((rule) => (
                <li key={rule} className="border-b border-rule py-3 leading-relaxed text-ink">
                  {rule}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="judging">
            <SectionHeader id="judging" title="Judging" />
            <dl className="border-t border-rule">
              {hackathon.judging.map((j) => (
                <div key={j.name} className="border-b border-rule py-3">
                  <dt className="font-semibold text-ink">{j.name}</dt>
                  <dd className="mt-0.5 leading-relaxed text-ink-muted">{j.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <DraftNote>The rules and judging are a draft. The final version goes up on Devpost before kickoff.</DraftNote>
      </div>

      <section aria-labelledby="people" className="mb-20">
        <SectionHeader id="people" title="Prizes, judges, and sponsors" />
        <div className="grid gap-10 border-t border-rule pt-6 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-ink">Prizes</h3>
            {hackathon.prizes.length > 0 ? (
              <dl className="mt-3 space-y-2">
                {hackathon.prizes.map((p) => (
                  <div key={p.place}>
                    <dt className="text-sm text-ink-muted">{p.place}</dt>
                    <dd className="text-ink">{p.prize}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-ink-muted">To be announced.</p>
            )}
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-ink">Judges</h3>
            {hackathon.judges.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {hackathon.judges.map((j) => (
                  <li key={j.name}>
                    <span className="block text-ink">{j.name}</span>
                    <span className="block text-sm text-ink-muted">{j.role}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-ink-muted">To be announced.</p>
            )}
            {hackathon.lastYearJudges && <p className="mt-3 text-sm leading-relaxed text-ink-muted">{hackathon.lastYearJudges}</p>}
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-ink">Sponsors</h3>
            {hackathon.sponsors.length > 0 && (
              <ul className="mt-3 space-y-1">
                {hackathon.sponsors.map((s) => (
                  <li key={s.name} className="text-ink">
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
                        {s.name}
                        <NewTabNote />
                      </a>
                    ) : (
                      s.name
                    )}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Would your company or group like to sponsor {name}? Email{" "}
              <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Sponsoring ${name}`)}`} className="link whitespace-nowrap">
                {EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="questions" className="grid gap-10 lg:grid-cols-[1fr_18rem]">
        <div>
          <SectionHeader id="questions" title="Questions" />
          <FaqList items={hackathon.faq} />
        </div>
        <aside className="space-y-3 self-start lg:sticky lg:top-24 lg:mt-[4.5rem]">
          {discord && (
            <DiscordCard href={discord} name={`${name} Discord`} blurb="Announcements, questions, and teammates." />
          )}
          <div className="rounded-lg bg-white p-6 shadow-card">
            <h3 className="text-xl font-semibold tracking-tight text-ink">Something else?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {discord ? "Ask in the Discord, or email " : "Email "}
              <a href={`mailto:${EMAIL}`} className="link whitespace-nowrap">
                {EMAIL}
              </a>
              .
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
