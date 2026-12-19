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
    { label: "Prizes", value: `${prizeCount}, from ${h.sponsors.length} sponsors` },
  ];
  const due = `${weekdayDate(h.submissionsDue)} at ${formatTime(h.submissionsDue)} Central time`;

  const external = { target: "_blank", rel: "noopener noreferrer", className: "link" } as const;
  const firstSteps = [
    {
      title: "Sign up on Devpost",
      text: (
        <>
          It&apos;s free and takes a minute.{" "}
          <a href={h.devpost} {...external}>
            Sign up here
            <NewTabNote />
          </a>
          . You can sign up alone and find a team later.
        </>
      ),
    },
    {
      title: "Find a team, if you want one",
      text: (
        <>
          Say hi in the{" "}
          <a href={h.discord} {...external}>
            hackathon Discord
            <NewTabNote />
          </a>{" "}
          and tell people what you&apos;d like to build. That&apos;s where people find teammates.
        </>
      ),
    },
    {
      title: "Pick a problem",
      text: <>Start from one of the ideas above, or from something that gets in the way for you or someone you know.</>,
    },
    {
      title: "Build a small version",
      text: (
        <>
          A website or script that calls an AI model is enough, and so is a mockup that shows how it would work. Our{" "}
          <Link href="/lessons" className="link">slide decks</Link> start from the basics, the{" "}
          <Link href="/playground" className="link">Playground</Link>{" "}
          lets you train small models in your browser, and Devpost&apos;s{" "}
          <a href={`${h.devpost}resources`} {...external}>
            resources page
            <NewTabNote />
          </a>{" "}
          lists free tools for coding and design.
        </>
      ),
    },
    {
      title: "Record a video and submit",
      text: <>Explain the problem and show what you built in 2 to 4 minutes, then submit it on Devpost by {due}.</>,
    },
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
        <section aria-labelledby="prizes-title">
          <SectionHeader id="prizes-title" title="Prizes" />
          <p className="max-w-2xl leading-relaxed text-ink">{h.prizeNote}</p>
          {/* <details> opens and closes without any JavaScript, and screen readers announce it as expandable. */}
          <ul className="mt-6 border-t border-rule">
            {h.prizes.map((p) => (
              <li key={p.group} className="grid gap-x-8 gap-y-1 border-b border-rule py-3 sm:grid-cols-[14rem_1fr]">
                <h3 className="pt-2.5 font-semibold text-ink">{p.group}</h3>
                <div>
                  {p.places.map((place) => (
                    <details key={place.name} className="group">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-ink [&::-webkit-details-marker]:hidden">
                        <span>{place.name}</span>
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-sm text-ink-muted tabular-nums">{place.value}</span>
                          <span
                            aria-hidden="true"
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-paper text-lg leading-none transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
                          >
                            +
                          </span>
                        </span>
                      </summary>
                      <ul className="space-y-1.5 pb-4 pt-1">
                        {place.items.map((item) => (
                          <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Thanks to our sponsors:{" "}
            {h.sponsors.map((sp, i) => (
              <span key={sp.name}>
                <a href={sp.url} target="_blank" rel="noopener noreferrer" className="link">
                  {sp.name}
                  <NewTabNote />
                </a>
                {i < h.sponsors.length - 2 ? ", " : i === h.sponsors.length - 2 ? ", and " : "."}
              </span>
            ))}{" "}
            <a href={h.devpost} target="_blank" rel="noopener noreferrer" className="link">
              See the prizes on Devpost
              <NewTabNote />
            </a>
          </p>
        </section>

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
            Pick the one your project fits best. If it doesn&apos;t fit any of them exactly, pick the closest. The ideas under each one
            are only examples: use one, change it, or bring your own.
          </p>
          <ul className="border-t border-rule">
            {h.categories.map((c) => (
              <li key={c.name} className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[14rem_1fr]">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{c.name}</h3>
                  <p className="mt-0.5 text-sm text-ink-muted">{c.topics}</p>
                </div>
                <div>
                  <p className="leading-relaxed text-ink">{c.question}</p>
                  <p className="mt-3 text-sm text-ink-muted">Some ideas to start from:</p>
                  <ul className="mt-1.5 space-y-1.5">
                    {c.ideas.map((idea) => (
                      <li key={idea} className="flex gap-3 text-sm leading-relaxed text-ink">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper" />
                        {idea}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="first-title">
          <SectionHeader id="first-title" title="Your first hackathon" />
          <p className="mb-5 max-w-2xl leading-relaxed text-ink-muted">
            You don&apos;t need a team, an idea, or much coding experience to sign up. This is the whole path, start to finish.
          </p>
          <ol className="border-t border-rule">
            {firstSteps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-3 border-b border-rule py-4 sm:grid-cols-[2.5rem_14rem_1fr]">
                <span aria-hidden="true" className="font-display text-xl font-semibold leading-tight text-copper-deep tabular-nums">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-ink">{step.title}</h3>
                <p className="col-start-2 leading-relaxed text-ink-muted sm:col-start-3">{step.text}</p>
              </li>
            ))}
          </ol>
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

        <section aria-labelledby="questions-title" className="border-t border-rule pt-10">
          <SectionHeader id="questions-title" title="Questions" />
          <p className="max-w-2xl leading-relaxed text-ink">
            Ask in the{" "}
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
