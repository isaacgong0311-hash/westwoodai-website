import Link from "next/link";
import type { ClubEvent } from "@/lib/types";
import { eventsByDay, formatMonth, isPast, monthWeeks, shiftMonth } from "@/lib/events";
import { cn } from "@/lib/cn";
import { buttonClass } from "@/components/ui/buttonStyles";
import EventChip, { TypeKey } from "@/components/calendar/EventChip";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "Monday, December 14" for a day key, so screen readers get the weekday the column shows. */
function spokenDate(day: string) {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
}

interface MonthGridProps {
  month: string; // "2026-10"
  today: string; // "2026-10-05"
  events: ClubEvent[];
}

/**
 * Server-rendered month view. Prev/next are plain links to `?month=`, so it
 * works with JavaScript disabled.
 */
export default function MonthGrid({ month, today, events }: MonthGridProps) {
  const byDay = eventsByDay(events);
  const prev = shiftMonth(month, -1);
  const next = shiftMonth(month, 1);
  const now = new Date();
  const days = monthWeeks(month).flat();
  // The key lists only the types on the grid this month.
  const shownTypes = [...new Set(days.flatMap((d) => (d ? byDay.get(d) ?? [] : [])).map((e) => e.type))];

  return (
    <section aria-labelledby="month-heading">
      <div className="flex items-center justify-between gap-4 pb-4 mb-4">
        <Link
          href={`/calendar?month=${prev}`}
          scroll={false}
          className={buttonClass("secondary", "sm", "px-3.5 font-medium")}
        >
          <span aria-hidden="true">&larr;&nbsp;</span>
          {formatMonth(prev, { year: false })}
          <span className="sr-only">, previous month</span>
        </Link>
        <h2 id="month-heading" className="text-2xl font-bold tracking-tight text-ink">
          {formatMonth(month)}
        </h2>
        <Link
          href={`/calendar?month=${next}`}
          scroll={false}
          className={buttonClass("secondary", "sm", "px-3.5 font-medium")}
        >
          {formatMonth(next, { year: false })}
          <span className="sr-only">, next month</span>
          <span aria-hidden="true">&nbsp;&rarr;</span>
        </Link>
      </div>

      {/* Screen readers skip the weekday row and the empty days: each day with
          an event says its own full date instead. */}
      <div aria-hidden="true" className="font-mono grid grid-cols-7 text-xs text-ink-muted mb-2">
        {WEEKDAYS.map((d) => (
          <div key={d} className="px-2">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 overflow-hidden rounded-lg border-t border-l border-rule">
        {days.map((day, i) => {
          const dayEvents = day ? byDay.get(day) ?? [] : [];
          const isToday = day === today;
          return (
            <div
              key={day ?? `pad-${i}`}
              aria-hidden={dayEvents.length === 0 || undefined}
              className={cn(
                "min-h-28 border-r border-b border-rule p-1.5 flex flex-col gap-1",
                day ? "bg-white" : "bg-paper",
              )}
            >
              {day && (
                <span
                  className={cn(
                    "rounded font-mono text-xs tabular-nums px-1.5 py-0.5 self-start",
                    isToday ? "bg-ink text-white" : day < today ? "text-ink-muted" : "text-ink",
                  )}
                >
                  <span className="sr-only">
                    {isToday && "Today, "}
                    {spokenDate(day)}
                  </span>
                  <span aria-hidden="true">{Number(day.slice(8))}</span>
                </span>
              )}
              {dayEvents.map((event) => (
                <EventChip key={event.id} event={event} muted={isPast(event, now)} />
              ))}
            </div>
          );
        })}
      </div>
      <TypeKey types={shownTypes} className="mt-3" />
    </section>
  );
}
