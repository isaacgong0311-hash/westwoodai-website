import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import JsonLd from "@/components/ui/JsonLd";
import NewTabNote from "@/components/ui/NewTabNote";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import { hackathon } from "@/lib/content";
import { hackathonPhase, hackathonStatus, shortDate, weekdayDate } from "@/lib/hackathon";
import { SITE_URL } from "@/lib/site";
import { formatTime } from "@/lib/utils";

const EMAIL = "wwhs.aiexploration@gmail.com";

export const metadata: Metadata = hackathon
  ? { title: hackathon.name, description: hackathon.summary }
  : { title: "Hackathon", description: "The Westwood AI Club's hackathon, when one is announced." };

// The status line ("N days from now") is worked out at render time.
export const revalidate = 3600;

function Empty() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <PageHeader title="Hackathon" />
      <EmptyState
        title="No hackathon right now"
        description="When the club announces its next hackathon, the dates and how to sign up will be here."
        cta={{ label: "See competitions", href: "/competitions" }}
      />
    </div>
  );
}

export default function HackathonPage() {
  if (!hackathon) return <Empty />;
  const h = hackathon;
  const phase = hackathonPhase(h);
  const prizeCount = h.prizes.reduce((n, p) => n + p.places.length, 0);
  const schedule = [
    { label: "Submissions open", day: weekdayDate(h.submissionsOpen), time: formatTime(h.submissionsOpen) },
    { label: "Submissions due", day: weekdayDate(h.submissionsDue), time: formatTime(h.submissionsDue) },
    { label: "Judging", day: `${shortDate(h.judging.start)} to ${shortDate(h.judging.end)}`, time: null },
    { label: "Winners announced", day: weekdayDate(h.winnersAnnounced), time: formatTime(h.winnersAnnounced) },
  ];
  const facts = [
    { label: "Where", value: "Online, on Devpost" },
    { label: "Who", value: "Students 13 and up" },
    { label: "Teams", value: "On your own or with a team" },
    { label: "Prizes", value: `${prizeCount}, listed below` },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: h.name,
          description: h.summary,
          url: `${SITE_URL}/hackathon`,
          startDate: h.submissionsOpen,
          endDate: h.submissionsDue,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          location: { "@type": "VirtualLocation", url: h.devpost },
          organizer: { "@type": "Organization", name: "Westwood AI Club", url: SITE_URL },
        }}
      />
      <PageHeader title={h.name} description={h.summary} />

      <section aria-labelledby="signup-title" className="-mt-6 rounded-lg bg-white p-6 shadow-card sm:p-8">
        <h2 id="signup-title" className="sr-only">
          Signing up
        </h2>
        <p className="text-lg leading-relaxed text-ink">{hackathonStatus(h)}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {phase === "before" || phase === "open" ? (
            <Button href={h.devpost} external>Sign up on Devpost</Button>
          ) : (
            <Button href={`${h.devpost}project-gallery`} external>See the projects</Button>
          )}
          <Button href={h.discord} external variant="secondary">Hackathon Discord</Button>
        </div>
        <dl className="mt-7 grid gap-x-8 gap-y-4 border-t border-rule pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="font-mono text-xs text-ink-muted">{f.label}</dt>
              <dd className="mt-1 text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-16 space-y-16">
        <section aria-labelledby="schedule-title">
          <SectionHeader id="schedule-title" title="Schedule" />
          <ol className="border-t border-rule">
            {schedule.map((s, i) => (
              <li key={s.label} className="grid grid-cols-[2rem_1fr] gap-x-3 border-b border-rule py-4 sm:grid-cols-[2.5rem_14rem_1fr]">
                <span aria-hidden="true" className="font-display text-xl font-semibold leading-tight text-copper-deep tabular-nums">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-ink">{s.label}</h3>
                <p className="col-start-2 text-ink-muted sm:col-start-3">
                  {s.day}
                  {s.time && <span className="ml-2 font-mono text-sm text-ink">{s.time}</span>}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-ink-muted">All times are Central time, the time zone Austin is in.</p>
        </section>

        <section aria-labelledby="categories-title">
          <SectionHeader id="categories-title" title="Categories" />
          <p className="mb-5 max-w-2xl leading-relaxed text-ink-muted">
            Pick the one your project fits best. If it doesn&apos;t fit any of them exactly, pick the closest.
          </p>
          <ul className="border-t border-rule">
            {h.categories.map((c) => (
              <li key={c.name} className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[14rem_1fr]">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{c.name}</h3>
                  <p className="mt-0.5 text-sm text-ink-muted">{c.topics}</p>
                </div>
                <p className="leading-relaxed text-ink">{c.question}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          <section aria-labelledby="build-title">
            <SectionHeader id="build-title" title="What to build" />
            <p className="leading-relaxed text-ink-muted">
              Find a problem in everyday life and write software that helps with it. A website, a phone or desktop app, and a game all
              count. Your project needs:
            </p>
            <ul className="mt-4 space-y-3">
              {h.build.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  <span className="leading-relaxed text-ink">
                    <strong className="font-semibold">{b.title}.</strong> {b.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed text-ink-muted">
              You can use AI tools such as Claude and GPT while you build, as long as you meet their age rules.
            </p>
          </section>

          <section aria-labelledby="submit-title">
            <SectionHeader id="submit-title" title="What to submit" />
            <p className="leading-relaxed text-ink">
              A video, 2 to 4 minutes long, that explains the problem, your solution, how it works, and the difference it could make.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              A working product isn&apos;t required, but a demo of whatever you built helps with judging. You can also attach your code, a
              GitHub repo, slides, mockups, or a link to the app.
            </p>
          </section>
        </div>

        <section aria-labelledby="judging-title">
          <SectionHeader id="judging-title" title="How it's judged" />
          <ul className="border-t border-rule">
            {h.criteria.map((c) => (
              <li key={c.name} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-rule py-4 sm:grid-cols-[14rem_1fr_auto]">
                <h3 className="font-semibold text-ink">{c.name}</h3>
                <p className="col-span-2 row-start-2 leading-relaxed text-ink-muted sm:col-span-1 sm:col-start-2 sm:row-start-1">{c.question}</p>
                <span className="col-start-2 row-start-1 font-mono text-sm text-ink tabular-nums sm:col-start-3">{c.weight}%</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="prizes-title">
          <SectionHeader id="prizes-title" title="Prizes" />
          <ul className="border-t border-rule">
            {h.prizes.map((p) => (
              <li key={p.group} className="grid gap-x-8 gap-y-1 border-b border-rule py-3 sm:grid-cols-[14rem_1fr]">
                <h3 className="font-semibold text-ink">{p.group}</h3>
                <p className="text-ink-muted">{p.places.join(", ")}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">{h.prizeNote}</p>
        </section>

        <section aria-labelledby="rules-title">
          <SectionHeader id="rules-title" title="Rules" />
          <ul className="space-y-3">
            {h.rules.map((r) => (
              <li key={r} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                <span className="leading-relaxed text-ink">{r}</span>
              </li>
            ))}
          </ul>
          <a href={`${h.devpost}rules`} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block text-sm">
            Read the full rules on Devpost
            <NewTabNote />
          </a>
        </section>

        <section aria-labelledby="ready-title" className="border-t border-rule pt-10">
          <SectionHeader id="ready-title" title="Getting ready" />
          <p className="max-w-2xl leading-relaxed text-ink">
            New to AI? Our <Link href="/lessons" className="link">slide decks</Link> start from the basics, and the{" "}
            <Link href="/playground" className="link">Playground</Link> lets you train small models in your browser. Devpost&apos;s{" "}
            <a href={`${h.devpost}resources`} target="_blank" rel="noopener noreferrer" className="link">
              resources page
              <NewTabNote />
            </a>{" "}
            lists free tools for coding and design.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">
            Questions? Ask in the{" "}
            <a href={h.discord} target="_blank" rel="noopener noreferrer" className="link">
              hackathon Discord
              <NewTabNote />
            </a>{" "}
            or email <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
