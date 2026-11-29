import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FileLink from "@/components/ui/FileLink";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import PhotoGrid from "@/components/ui/PhotoGrid";
import { outreach, speakerLine, talkPhotos, talks, photoByAlt } from "@/lib/content";
import { formatShortDate } from "@/lib/utils";
import JsonLd from "@/components/ui/JsonLd";

const OUTREACH_TONES = ["bg-blue-soft", "bg-lilac-soft", "bg-peach-soft"];

export const metadata: Metadata = {
  title: "Events",
  description: "Guest speakers from industry and research, and the club's outreach to younger students.",
};

export default function EventsPage() {
  const firstYear = Math.min(...[...talks, ...outreach].map((e) => Number(e.date.slice(0, 4))));

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": talks.map((t) => ({
            "@type": "EducationEvent",
            name: t.title,
            startDate: t.date,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: { "@type": "Place", name: "Westwood High School", address: "Austin, TX" },
            performer: { "@type": "Person", name: t.speaker, jobTitle: t.role, ...(t.org && { worksFor: { "@type": "Organization", name: t.org } }) },
            organizer: { "@type": "Organization", name: "Westwood AI Club" },
          })),
        }}
      />
      <PageHeader
        tone="peach"
        photo={photoByAlt("Bryan Mishkin and AI Club students pose")}
        eyebrow="Events"
        title="Guest speakers and outreach"
        description="A few times a year someone who works with AI comes to a meeting to talk about their job. Members have also taught intro AI sessions at elementary and middle schools."
        stats={[
          { value: String(talks.length), label: "guest talks" },
          { value: String(outreach.length), label: "outreach events" },
          { value: String(firstYear), label: "first event" },
        ]}
      />

      <section aria-labelledby="talks" className="mb-16">
        <SectionHeader id="talks" title="Guest talks" count="newest first" />
        <ol className="grid gap-5">
          {talks.map((t) => {
            const [lead, ...more] = talkPhotos(t);
            return (
              <li
                key={t.id}
                id={t.id}
                className={`scroll-mt-24 grid overflow-hidden rounded-lg border border-rule bg-white ${lead ? "md:grid-cols-[1fr_1.1fr]" : ""}`}
              >
                <div className="flex flex-col p-6">
                  <time dateTime={t.date} className="self-start rounded-full bg-peach-soft px-3 py-1 font-mono text-xs text-ink">
                    {formatShortDate(t.date)}
                  </time>
                  <h3 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{speakerLine(t)}</p>
                  {t.slides && (
                    <p className="mt-4 text-sm">
                      <FileLink href={t.slides.url} format={t.slides.format}>Slides from the talk</FileLink>
                    </p>
                  )}
                  {more.length > 0 && (
                    <PhotoGrid photos={more} className="mt-auto grid-cols-3 pt-6" sizes="(min-width: 768px) 140px, 30vw" />
                  )}
                </div>
                {lead && (
                  // The text sets the card's height; the photo fills whatever that is.
                  <div className="relative order-first aspect-[16/10] md:order-none md:aspect-auto md:min-h-[18rem]">
                    <Image
                      src={lead.src}
                      alt={lead.alt}
                      fill
                      sizes="(min-width: 1024px) 520px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-sm leading-relaxed text-ink-muted">
          If you know someone who works with AI and would talk to students, email{" "}
          <a href="mailto:wwhs.aiexploration@gmail.com" className="link">wwhs.aiexploration@gmail.com</a>. Upcoming
          speakers are posted on the <Link href="/calendar" className="link">calendar</Link>.
        </p>
      </section>

      <section aria-labelledby="outreach">
        <SectionHeader id="outreach" title="Outreach" count="teaching younger students" />
        <ol className="grid gap-4 md:grid-cols-3">
          {outreach.map((e, i) => (
            <li key={e.id} className={`flex flex-col rounded-lg border border-rule p-5 ${OUTREACH_TONES[i % OUTREACH_TONES.length]}`}>
              <time dateTime={e.date} className="self-start rounded-full bg-white px-3 py-1 font-mono text-xs text-ink">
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
