// The club meets in Austin, but Vercel renders in UTC — every date shown on
// the site has to be formatted in club time or evening events slide onto
// the next day.
export const CLUB_TZ = "America/Chicago";

/** "2026–27" becomes "2026-27", for URLs and page anchors. */
export const yearSlug = (year: string) => year.replace(/[–—]/g, "-");

/** The Lessons page anchor for one school year's section. */
export const yearId = (year: string) => `year-${yearSlug(year)}`;

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Parses an ISO datetime or a bare "YYYY-MM-DD". Bare dates parse as UTC
 * midnight, which is the previous evening in Austin — pin them to noon UTC
 * instead so they land on the same calendar day in any US timezone.
 */
export function toDate(value: string): Date {
  return DATE_ONLY.test(value) ? new Date(`${value}T12:00:00Z`) : new Date(value);
}

/**
 * A club-time date and clock time ("2026-12-14", "16:30") as a UTC
 * timestamp, with Austin's daylight saving offset for that day.
 */
export function clubTime(date: string, time: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, h, min);
  const zone =
    new Intl.DateTimeFormat("en-US", { timeZone: CLUB_TZ, timeZoneName: "longOffset" })
      .formatToParts(new Date(guess))
      .find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  // "GMT-06:00" in winter, "GMT-05:00" in summer.
  const [, sign = "+", hh = "0", mm = "0"] = zone.match(/GMT([+-])(\d{2}):(\d{2})/) ?? [];
  const offset = (sign === "-" ? -1 : 1) * (Number(hh) * 60 + Number(mm));
  return new Date(guess - offset * 60_000).toISOString();
}

/** "YYYY-MM-DD" of the given instant, in club time. */
export function dateKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CLUB_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function formatDate(dateStr: string): string {
  return toDate(dateStr).toLocaleDateString("en-US", {
    timeZone: CLUB_TZ,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatShortDate(dateStr: string): string {
  return toDate(dateStr).toLocaleDateString("en-US", {
    timeZone: CLUB_TZ,
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(dateStr: string): string {
  return toDate(dateStr).toLocaleTimeString("en-US", {
    timeZone: CLUB_TZ,
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Whole calendar days from today (club time) to the given date. */
export function daysUntil(dateStr: string): number {
  const target = DATE_ONLY.test(dateStr) ? dateStr : dateKey(new Date(dateStr));
  const today = dateKey(new Date());
  // Both keys parse as UTC midnight, so the difference is an exact day count.
  return Math.round((Date.parse(target) - Date.parse(today)) / 86400000);
}

/**
 * Turns a photo's alt text into a "fig. N" caption: no final period, and a
 * lowercase first letter so it reads on after "fig. 1, ". Names stay as they
 * are. "Bryan Mishkin speaks" and "Dr. C. J. Paul explains" keep their
 * capitals because the second word is capitalized too, while "Students sit"
 * becomes "students sit".
 */
export function figCaption(alt: string): string {
  const text = alt.trim().replace(/\.$/, "");
  const [first = "", second = ""] = text.split(/\s+/);
  const isName = /^[A-Z]/.test(second) || /^[A-Z]{2,}/.test(first) || first.endsWith(".");
  return isName ? text : text.charAt(0).toLowerCase() + text.slice(1);
}
