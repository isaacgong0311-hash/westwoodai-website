import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SlidesEmbed from "@/components/club/SlidesEmbed";
import Button from "@/components/ui/Button";
import { findLesson, lessonYears } from "@/lib/content";
import type { Lesson } from "@/lib/types";
import { formatShortDate, yearId, yearSlug } from "@/lib/utils";

// One page per deck, so every meeting's slides can be flipped through here
// and shared with a club link. Only decks in lessons.json get a page.
export const dynamicParams = false;

export function generateStaticParams() {
  return lessonYears.flatMap((y) => y.lessons.map((_, i) => ({ year: yearSlug(y.year), n: String(i + 1) })));
}

type Props = { params: Promise<{ year: string; n: string }> };

/** "2026–27, meeting 3" or just "2022–23" for years that didn't number meetings. */
function meetingLabel(year: string, lesson: Lesson) {
  return lesson.number ? `${year}, meeting ${lesson.number}` : year;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, n } = await params;
  const found = findLesson(year, n);
  if (!found) return { title: "Lesson not found" };
  return {
    title: found.lesson.title,
    description: `Slides from the Westwood AI Club's ${meetingLabel(found.year.year, found.lesson)}: ${found.lesson.title}.`,
  };
}

export default async function LessonPage({ params }: Props) {
  const { year, n } = await params;
  const found = findLesson(year, n);
  if (!found) notFound();
  const { lesson, prev, next } = found;
  const isCurrentYear = found.year === lessonYears[0];
  const onDrive = lesson.url.includes("drive.google.com");

  return (
    <div className="px-4 py-14 sm:px-6">
      <article className="mx-auto max-w-4xl">
        <Link href={isCurrentYear ? "/lessons#current-year" : `/lessons#${yearId(found.year.year)}`} className="text-sm text-ink-muted hover:text-ink">
          &larr; Lessons
        </Link>

        <p className="mb-2 mt-8 font-mono text-xs text-ink-muted">
          {meetingLabel(found.year.year, lesson)}
          {lesson.date && <> &middot; {formatShortDate(lesson.date)}</>}
        </p>
        <h1 className="mb-8 text-4xl font-bold tracking-tight text-ink sm:text-5xl">{lesson.title}</h1>

        <SlidesEmbed url={lesson.url} title={lesson.title} />

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button href={lesson.url} external variant="secondary">
            {onDrive ? "Open in Google Drive" : "Open in Google Slides"}
          </Button>
          {lesson.format === "pptx" && <p className="text-sm text-ink-muted">This one is a PowerPoint, so Drive may offer to download it.</p>}
        </div>

        {(prev || next) && (
          <nav aria-label="Other decks from this year" className="mt-14 grid gap-6 border-t border-rule pt-6 sm:grid-cols-2">
            {prev && (
              <Link href={prev.href!} className="group block">
                <span className="block font-mono text-xs text-ink-muted">&larr; Previous</span>
                <span className="mt-1 block font-medium text-ink group-hover:text-accent">{prev.title}</span>
              </Link>
            )}
            {next && (
              <Link href={next.href!} className="group block sm:col-start-2 sm:text-right">
                <span className="block font-mono text-xs text-ink-muted">Next &rarr;</span>
                <span className="mt-1 block font-medium text-ink group-hover:text-accent">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
      </article>
    </div>
  );
}
