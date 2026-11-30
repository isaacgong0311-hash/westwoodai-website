import type { Metadata } from "next";
import Link from "next/link";
import LessonArchive from "@/components/lessons/LessonArchive";
import { CodeList } from "@/components/lessons/LessonList";
import SectionHeader from "@/components/ui/SectionHeader";
import PageHeader from "@/components/ui/PageHeader";
import FileLink from "@/components/ui/FileLink";
import { learningPath, lessonYears, resourcesDoc, photoByAlt } from "@/lib/content";
import NewTabNote from "@/components/ui/NewTabNote";

// Soft fills cycle through the beginner path so it reads as steps, not a list.
const STEP_TONES = ["bg-blue-soft", "bg-peach-soft", "bg-lilac-soft"];

export const metadata: Metadata = {
  title: "Lessons",
  description: "Slides from every Westwood AI Club meeting since 2019, plus the Colab notebooks and datasets we coded along with.",
};

const linkClass = "link";

export default function LessonsPage() {
  const [current, ...past] = lessonYears;
  const totalLessons = lessonYears.reduce((n, y) => n + y.lessons.length, 0);
  const totalCode = lessonYears.reduce((n, y) => n + y.code.length, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <PageHeader
        tone="blue"
        photo={photoByAlt("gather around tables during a classroom meeting")}
        eyebrow="Lessons"
        title="Every meeting, since 2019"
        description="Every deck we've presented, plus the Colab notebooks and datasets that went with them. It all opens in your browser through Google Drive or Colab."
        stats={[
          { value: String(totalLessons), label: "slide decks" },
          { value: String(totalCode), label: "notebooks and datasets" },
          { value: String(lessonYears.length), label: "school years" },
        ]}
      />

      <section aria-labelledby="start-here" className="mb-16">
        <SectionHeader id="start-here" title="New here? Start with these" count="picked by the officers" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learningPath.map((step, i) => (
            <li key={step.title} className={`flex flex-col rounded-lg border border-rule p-5 ${STEP_TONES[i % STEP_TONES.length]}`}>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white font-mono text-sm font-medium text-ink">
                {i + 1}
              </span>
              <div className="mt-4">
                <h3 className="text-lg font-bold tracking-tight text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink">{step.blurb}</p>
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <a href={step.lesson} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Slides<span className="sr-only"> for {step.title}</span>
                    <NewTabNote />
                  </a>
                  {step.lab && (
                    <Link href={step.lab} className={linkClass}>
                      Playground lab<span className="sr-only"> for {step.title}</span>
                    </Link>
                  )}
                  {step.notebook && (
                    <a href={step.notebook} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      Colab notebook<span className="sr-only"> for {step.title}</span>
                      <NewTabNote />
                    </a>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="current-year" className="mb-16">
        <SectionHeader id="current-year" title={`This year, ${current.year}`} count="posted after each meeting" />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...current.lessons].reverse().map((l, i) => (
            <li key={l.url} className="flex flex-col rounded-lg border border-rule bg-white p-5">
              <p className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                {l.number ? `Meeting ${l.number}` : "Meeting"}
                {i === 0 && <span className="rounded-full bg-accent px-2 py-0.5 font-sans text-[11px] font-medium text-white">Latest</span>}
              </p>
              <FileLink href={l.url} format={l.format} className="mt-2 text-lg leading-snug">
                {l.title}
              </FileLink>
            </li>
          ))}
        </ol>
        <CodeList code={current.code} headingLevel="h3" />
      </section>

      <LessonArchive years={past} />

      <aside className="mt-16 rounded-lg border border-rule bg-white p-6">
        <h2 className="font-bold tracking-tight text-ink">More reading</h2>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">
          The officers keep a Google Doc of AI tools, tutorials, and articles, split into technical and non-technical sections.{" "}
          <a href={resourcesDoc} target="_blank" rel="noopener noreferrer" className={linkClass}>Open the resources doc<NewTabNote /></a>
        </p>
      </aside>
    </div>
  );
}
