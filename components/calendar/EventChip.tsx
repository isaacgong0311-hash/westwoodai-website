import Link from "next/link";
import type { ClubEvent, EventType } from "@/lib/types";
import { EVENT_TYPES } from "@/lib/events";
import { formatTime } from "@/lib/utils";
import { cn } from "@/lib/cn";

export function eventHref(event: ClubEvent): string {
  return `/calendar/${encodeURIComponent(event.id)}`;
}

// One shape per type, in a 10 × 10 box: circle, square, triangle, diamond, plus, and an upside-down triangle.
const SHAPES: Record<EventType, string> = {
  meeting: "M5 .5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z",
  speaker: "M1 1h8v8H1Z",
  workshop: "M5 .5 9.6 9H.4Z",
  competition: "M5 0 10 5 5 10 0 5Z",
  social: "M3.5 0h3v3.5H10v3H6.5V10h-3V6.5H0v-3h3.5Z",
  deadline: "M.4 1h9.2L5 9.5Z",
};

/** The event type's mark: its own shape in its own color. Decoration only; the type is always in text nearby. */
export function TypeDot({ type, className }: { type: EventType; className?: string }) {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" className={cn("inline-block size-2.5 shrink-0 fill-current", EVENT_TYPES[type].color, className)}>
      <path d={SHAPES[type]} />
    </svg>
  );
}

/** Which mark means which type, for the types shown. */
export function TypeKey({ types, className }: { types: EventType[]; className?: string }) {
  if (types.length === 0) return null;
  return (
    <ul aria-hidden="true" className={cn("flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-muted", className)}>
      {types.map((type) => (
        <li key={type} className="inline-flex items-center gap-1.5">
          <TypeDot type={type} />
          {EVENT_TYPES[type].label}
        </li>
      ))}
    </ul>
  );
}

/** One event inside a month-grid day cell. */
export default function EventChip({ event, muted }: { event: ClubEvent; muted?: boolean }) {
  return (
    <Link
      href={eventHref(event)}
      title={`${EVENT_TYPES[event.type].label}: ${event.title}`}
      className={cn(
        "flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs leading-tight bg-white border border-rule",
        "transition-colors hover:border-accent",
        muted ? "text-ink-muted" : "text-ink",
      )}
    >
      <TypeDot type={event.type} />
      <span className="truncate">
        <span className="sr-only">{EVENT_TYPES[event.type].label}: </span>
        {!event.allDay && (
          <span className="text-ink-muted tabular-nums">{formatTime(event.start).replace(":00", "")} </span>
        )}
        {event.title}
      </span>
    </Link>
  );
}
