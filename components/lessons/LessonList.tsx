import Link from "next/link";
import FileLink, { FORMAT_LABEL } from "@/components/ui/FileLink";
import { cn } from "@/lib/cn";
import type { Lesson } from "@/lib/types";
import { formatShortDate } from "@/lib/utils";

/**
 * A deck's title, linking to its page on this site (the slide viewer and a
 * link to Google). Falls back to the Google link for a deck without a page.
 * Styled like FileLink so the two sit together in lists.
 */
export function LessonLink({ lesson, className = "" }: { lesson: Lesson; className?: string }) {
  if (!lesson.href) {
    return (
      <FileLink href={lesson.url} format={lesson.format} className={className}>
        {lesson.title}
      </FileLink>
    );
  }
  return (
    <Link href={lesson.href} className={cn("group inline-flex items-baseline gap-2 text-ink", className)}>
      <span className="font-medium underline decoration-field decoration-1 underline-offset-[5px] group-hover:text-accent group-hover:decoration-accent">
        {lesson.title}
      </span>
      <span className="sr-only">, </span>
      <span className="shrink-0 font-mono text-[11px] text-ink-muted">{FORMAT_LABEL[lesson.format]}</span>
    </Link>
  );
}

export function LessonRow({ lesson }: { lesson: Lesson }) {
  return (
    <li className="flex break-inside-avoid items-baseline gap-4 border-b border-rule py-3">
      {lesson.number !== undefined && <span className="w-7 shrink-0 font-mono text-xs text-ink-muted">#{lesson.number}</span>}
      <div className="min-w-0">
        <LessonLink lesson={lesson} className="flex-wrap" />
        {lesson.date && <p className="mt-0.5 font-mono text-[11px] text-ink-muted">{formatShortDate(lesson.date)}</p>}
      </div>
    </li>
  );
}

export function CodeList({ code, headingLevel }: { code: Lesson[]; headingLevel: "h3" | "h4" }) {
  if (code.length === 0) return null;
  const Heading = headingLevel;
  return (
    <div className="mt-6">
      <Heading className="mb-2 font-mono text-xs text-ink-muted">Notebooks and data</Heading>
      <ul className="grid gap-x-10 sm:grid-cols-2">
        {code.map((c) => (
          <li key={c.url + c.title} className="border-b border-dashed border-rule py-2.5 text-sm">
            <FileLink href={c.url} format={c.format} className="flex-wrap">
              {c.title}
            </FileLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
