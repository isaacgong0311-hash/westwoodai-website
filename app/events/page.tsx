import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FileLink from "@/components/ui/FileLink";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import PhotoGrid from "@/components/ui/PhotoGrid";
import { outreach, speakerLine, talkPhotos, talks, photoByAlt, upcomingTalks } from "@/lib/content";
import { talkEvent } from "@/lib/calendar";
import { formatEventWhen, googleAddLink, isPast } from "@/lib/events";
import { eventHref } from "@/components/calendar/EventChip";
import { formatShortDate } from "@/lib/utils";
import JsonLd from "@/components/ui/JsonLd";
import Button from "@/components/ui/Button";
import { LINKS } from "@/lib/site";
import type { Talk } from "@/lib/types";

export const metadata: Metadata = {
  title: "Events",
  description: "Guest speakers from industry and research, and the club's outreach to younger students.",
};

// Rebuilt hourly, so an announced talk leaves "Coming up" once it's over.
export const revalidate = 3600;

/** Exact start and end for talks with a time, else just the day. */
function dates(t: Talk) {
  const event = talkEvent(t);
  return event ? { startDate: event.start, endDate: event.end } : { startDate: t.date };
}

export default function EventsPage() {
  const firstYear = Math.min(...[...talks, ...outreach].map((e) => Number(e.date.slice(0, 4))));
  const now = new Date();
  const next = upcomingTalks.flatMap((talk) => {
    const event = talkEvent(talk);
    return event && !isPast(event, now) ? [{ talk, event }] : [];
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [...next.map((n) => n.talk), ...talks].map((t) => ({
            "@type": "EducationEvent",
            name: t.title,
            ...dates(t),
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: { "@type": "Place", name: "Westwood High School", address: "Austin, TX" },
            performer: { "@type": "Person", name: t.speaker, jobTitle: t.role, ...(t.org && { worksFor: { "@type": "Organization", name: t.org } }) },
            organizer: { "@type": "Organization", name: "Westwood AI Club" },
          })),
        }}
      />
      <PageHeader
        photo={photoByAlt("Bryan Mishkin and AI Club students pose")}
        title="Guest speakers and outreach"
        description="A few times a year someone who works with AI comes to a meeting to talk about their job. Members have also taught intro AI sessions at elementary and middle schools."
        stats={[
          { value: String(talks.length), label: "guest talks" },
          { value: String(outreach.length), label: "outreach events" },
          { value: String(firstYear), label: "first event" },
        ]}
      />

      {next.length > 0 && (
        <section aria-labelledby="coming-up" className="mb-16">
          <SectionHeader id="coming-up" title="Coming up" />
          <ol className="grid gap-5">
            {next.map(({ talk: t, event }) => (
              <li key={t.id} id={t.id} className="rounded-lg bg-white p-6 shadow-card sm:p-8">
                <p className="font-mono text-xs text-ink-muted">
                  <time dateTime={event.start}>{formatEventWhen(event)}</time> &middot; {event.location}
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
                  <Link href={eventHref(event)} className="hover:text-accent">
                    {t.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{speakerLine(t)}</p>
                {t.about && <p className="mt-4 max-w-prose whitespace-pre-line leading-relaxed text-ink-muted">{t.about}</p>}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={googleAddLink(event)} external>
                    Add to my calendar
                  </Button>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section aria-labelledby="talks" className="mb-16">
        <SectionHeader id="talks" title="Guest talks" />
        <ol className="grid gap-5">
          {talks.map((t, index) => {
            const [lead, ...more] = talkPhotos(t);
            return (
              <li
                key={t.id}
                id={t.id}
                className={`grid overflow-hidden rounded-lg bg-white shadow-card ${lead ? "md:grid-cols-[1fr_1.1fr] md:grid-rows-[auto_1fr]" : ""}`}
              >
                {/* Phones read title, then photo, then the extra shots. On wider
                    screens the text and extra shots share the left column and
                    the photo fills the right. */}
                <div className="p-6 md:col-start-1 md:row-start-1">
                  <time dateTime={t.date} className="inline-block rounded-full bg-paper px-3 py-1 font-mono text-xs text-ink">
                    {formatShortDate(t.date)}
                  </time>
                  <h3 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{speakerLine(t)}</p>
                  {t.slides && (
                    <p className="mt-4 text-sm">
                      <FileLink href={t.slides.url} format={t.slides.format}>
                        Slides from the talk<span className="sr-only">: {t.title}</span>
                      </FileLink>
                    </p>
                  )}
                </div>
                {lead && (
                  <div className="relative aspect-[16/10] md:col-start-2 md:row-span-2 md:row-start-1 md:aspect-auto md:min-h-[18rem]">
                    <Image
                      src={lead.src}
                      alt={lead.alt}
                      fill
                      sizes="(min-width: 1024px) 520px, (min-width: 768px) 50vw, 100vw"
                      loading={index === 0 ? "eager" : undefined}
                      className="photo object-cover"
                    />
                  </div>
                )}
                {more.length > 0 && (
                  <PhotoGrid
                    photos={more}
                    className="grid-cols-3 px-6 pb-6 pt-4 md:col-start-1 md:row-start-2 md:self-end md:pt-0"
                    sizes="(min-width: 768px) 140px, 30vw"
                  />
                )}
              </li>
            );
          })}
        </ol>
        <div className="mt-8 flex flex-col gap-5 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-ink">Give a talk at a meeting</h3>
            <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-muted">
              If you work with AI, fill out the speaker form with what you&apos;d like to talk about and when you&apos;re free, and an
              officer will get back to you. Students who know someone can send them the form or email{" "}
              <a href="mailto:wwhs.aiexploration@gmail.com" className="link">wwhs.aiexploration@gmail.com</a>. Upcoming speakers are
              posted on the <Link href="/calendar" className="link">calendar</Link>.
            </p>
          </div>
          <Button href={LINKS.speakerForm} external variant="secondary">
            Speaker form
          </Button>
        </div>
      </section>

      <section aria-labelledby="outreach">
        <SectionHeader id="outreach" title="Outreach" />
        <ol className="grid gap-4 md:grid-cols-3">
          {outreach.map((e) => (
            <li key={e.id} className="flex flex-col rounded-lg bg-white p-5 shadow-card">
              <time dateTime={e.date} className="self-start rounded-full bg-paper px-3 py-1 font-mono text-xs text-ink">
                {formatShortDate(e.date)}
              </time>
              <div className="mt-4">
                <h3 className="text-lg font-bold tracking-tight text-ink">{e.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink">{e.description}</p>
                {e.files && (
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {e.files.map((f) => (
                      <li key={f.url}>
                        <FileLink href={f.url} format={f.format}>{f.label}</FileLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
