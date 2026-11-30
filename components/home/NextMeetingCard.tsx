import Link from "next/link";
import type { ClubEvent, SiteConfig } from "@/lib/types";
import { EVENT_TYPES, eventStartKey, formatEventTime, formatEventWhen } from "@/lib/events";
import { daysUntil, formatDate } from "@/lib/utils";
import { eventHref } from "@/components/calendar/EventChip";
import { LINKS } from "@/lib/site";
import NewTabNote from "@/components/ui/NewTabNote";
import ModelField from "@/components/art/ModelField";

interface NextMeetingCardProps {
  event: ClubEvent | null;
  /** Room/teacher/note fallbacks from data/config.json. */
  defaults: SiteConfig["nextMeeting"];
  checkinUrl: SiteConfig["checkinUrl"];
}

export default function NextMeetingCard({ event, defaults, checkinUrl }: NextMeetingCardProps) {
  const days = event ? daysUntil(eventStartKey(event)) : null;

  return (
    <div className="overflow-hidden rounded-lg bg-night text-white">
      <ModelField dataset="circle" seed={12} cols={40} rows={4} tone="dark" showPoints={false} className="h-10 w-full" />
      <div className="p-6">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <p className="font-mono text-xs text-white/70">Next meeting</p>
        {days !== null && days >= 0 && (
          <span className="rounded-sm bg-copper px-1.5 py-0.5 font-mono text-xs text-ink">{days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`}</span>
        )}
      </div>

      {event ? (
        <div className="space-y-1.5">
          {event.type !== "meeting" && <p className="text-xs font-medium text-copper">{EVENT_TYPES[event.type].label}</p>}
          <Link href={eventHref(event)} className="block font-display text-2xl font-bold leading-snug tracking-tight text-white hover:underline hover:underline-offset-4">
            {event.title}
          </Link>
          <p className="text-sm text-white/75">
            {event.allDay ? formatEventWhen(event) : <>{formatDate(event.start)}, {formatEventTime(event)}</>}
          </p>
          <p className="text-sm text-white/75">{event.location ?? `Room ${defaults.room}, ${defaults.teacher}`}</p>
          {event.presenter && <p className="text-sm text-white/75">{event.presenter}</p>}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="font-display text-2xl font-bold tracking-tight text-white">Not on the calendar yet</p>
          {defaults.note && <p className="text-sm leading-relaxed text-white/75">{defaults.note}</p>}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-sm">
        {days === 0 && checkinUrl && (
          <a href={checkinUrl} target="_blank" rel="noopener noreferrer" className="rounded-md bg-copper px-3 py-1.5 font-medium text-ink hover:bg-white">
            Check in
            <NewTabNote />
          </a>
        )}
        {!event && (
          <a href={LINKS.interestForm} target="_blank" rel="noopener noreferrer" className="font-medium text-white underline underline-offset-4">
            Get meeting emails
            <NewTabNote />
          </a>
        )}
        <Link href="/calendar" className="font-medium text-white underline underline-offset-4">
          Full calendar
        </Link>
      </div>
      </div>
    </div>
  );
}
