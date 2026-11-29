import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import OfficerCards from "@/components/home/OfficerCards";
import configData from "@/data/config.json";
import { lessonYears, members, pastTeams, photos, sponsor, talks, photoByAlt } from "@/lib/content";
import type { SiteConfig } from "@/lib/types";
import { LINKS } from "@/lib/site";
import NewTabNote from "@/components/ui/NewTabNote";

const config = configData as SiteConfig;
const meetingPhoto = photos.club.find((p) => p.alt.includes("gather around tables")) ?? photos.club[0];

export const metadata: Metadata = {
  title: "About",
  description: "What the Westwood AI Club does, who runs it, and how to stay in the loop.",
};

const CHANNELS = [
  { label: "Interest form", detail: "Gets you on the mailing list, which is how most people hear about meetings.", href: LINKS.interestForm },
  { label: "Discord", detail: "Reminders go out here, and it's where people hang out between meetings.", href: LINKS.discord },
  { label: "Instagram, @warriorai", detail: "Reminders and meeting recaps.", href: LINKS.instagram },
  { label: "GitHub, westwoodai", detail: "Code from the demos we run at meetings.", href: LINKS.github },
  { label: "Email", detail: "wwhs.aiexploration@gmail.com, for questions or ideas.", href: "mailto:wwhs.aiexploration@gmail.com" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <PageHeader
        tone="lilac"
        photo={photoByAlt("lecture hall for an AI Club presentation")}
        eyebrow="About"
        title="About the club"
        description="We teach machine learning to anyone at Westwood who's curious about it, starting from zero. A typical meeting is a short lesson and then a demo or notebook to work through. Every so often a guest speaker takes over, or we spend the hour on competition prep and projects."
        stats={[
          { value: String(pastTeams.length + 1), label: "years running" },
          { value: String(lessonYears.reduce((n, y) => n + y.lessons.length, 0)), label: "lessons posted" },
          { value: String(talks.length), label: "guest speakers" },
        ]}
      />

      <section aria-labelledby="meetings" className="mb-16 grid gap-10 md:grid-cols-2">
        <div>
          <SectionHeader id="meetings" title="Meetings" />
          <p className="text-sm leading-relaxed text-ink-muted">
            After school from {config.nextMeeting.time} to 5:30 PM, alternating between Mondays and Wednesdays, in{" "}
            {config.nextMeeting.teacher}&apos;s room ({config.nextMeeting.room}). Dates are on the calendar and go out to the mailing list.
            You can join at any point in the year.
          </p>
          <p className="mt-4 text-sm text-ink-muted">Sponsor: <span className="text-ink">{sponsor}</span></p>
          <Image
            src={meetingPhoto.src}
            alt={meetingPhoto.alt}
            width={meetingPhoto.width}
            height={meetingPhoto.height}
            sizes="(min-width: 768px) 400px, 100vw"
            className="mt-6 aspect-[4/3] w-full rounded-lg border border-rule object-cover"
          />
        </div>
        <div>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-ink">Stay in the loop</h2>
          <ul className="border-t border-rule">
            {CHANNELS.map((c) => (
              <li key={c.label} className="border-b border-rule py-3">
                <a href={c.href} {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="text-sm font-medium link">
                  {c.label}
                  {c.href.startsWith("http") && <NewTabNote />}
                </a>
                <p className="text-sm text-ink-muted">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="officers" className="mb-16">
        <SectionHeader id="officers" title="Officers" count={`${lessonYears[0].year}`} />
        <OfficerCards officers={members} />
      </section>

      <section aria-labelledby="past-officers">
        <SectionHeader id="past-officers" title="Past officers" count={`back to ${pastTeams[pastTeams.length - 1].year}`} />
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {pastTeams.map((team) => (
            <section key={team.year} aria-label={`${team.year} officers`}>
              <h3 className="border-b-2 border-ink pb-2 font-mono text-xs text-ink">{team.year}</h3>
              <dl>
                {team.officers.map((o) => (
                  <div key={o.role} className="flex items-baseline justify-between gap-3 border-b border-rule py-2 text-sm">
                    <dt className="text-ink-muted">{o.role}</dt>
                    <dd className="text-right text-ink">{o.name}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
