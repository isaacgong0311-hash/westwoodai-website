import Link from "next/link";
import { lessonYears, talks } from "@/lib/content";

const lessons = lessonYears.reduce((n, y) => n + y.lessons.length, 0);
const notebooks = lessonYears.reduce((n, y) => n + y.code.length, 0);
// Oldest year on the left, like a timeline.
const years = [...lessonYears].reverse();

const NUMBERS = [
  { value: lessonYears.length, label: "school years" },
  { value: notebooks, label: "Colab notebooks and datasets" },
  { value: talks.length, label: "guest speakers" },
];

/**
 * Every meeting the club has posted slides for, one square each, stacked by
 * school year. The squares are decoration; the list under them says the same
 * thing for screen readers.
 */
export default function ClubNumbers() {
  return (
    <section aria-labelledby="numbers-title" className="bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:items-end lg:gap-16">
        <div>
          <p className="font-mono text-xs text-white/70">One square per slide deck</p>
          <h2 id="numbers-title" className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {lessons} slide decks since 2019, all still online.
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-white/75">
            Each square is one meeting&apos;s slides. Missed one? It&apos;s on the{" "}
            <Link href="/lessons" className="font-medium text-white underline underline-offset-4">Lessons page</Link>.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {NUMBERS.map((n) => (
              <div key={n.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm leading-snug text-white/70">{n.label}</dt>
                <dd className="font-display text-4xl font-bold tracking-tight text-white">{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <div aria-hidden="true" className="flex items-end justify-between gap-2 sm:gap-3">
            {years.map((y, i) => {
              const current = i === years.length - 1;
              return (
                <div key={y.year} className="flex flex-1 flex-col items-center">
                  <span className="mb-2 font-mono text-xs text-white/70">{y.lessons.length}</span>
                  <div className="grid w-full max-w-[2.25rem] grid-cols-2 gap-[3px]">
                    {y.lessons.map((l) => (
                      <span key={l.url + l.title} className={`aspect-square rounded-[2px] ${current ? "bg-copper" : "bg-cornflower"}`} />
                    ))}
                  </div>
                  <span className="mt-3 font-mono text-[11px] text-white/70">
                    <span className="hidden sm:inline">{y.year.slice(0, 2)}</span>
                    {y.year.slice(2)}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-5 flex items-center gap-4 font-mono text-xs text-white/70" aria-hidden="true">
            <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[2px] bg-cornflower" />past years</span>
            <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[2px] bg-copper" />this year, so far</span>
          </p>
          <ul className="sr-only">
            {years.map((y) => (
              <li key={y.year}>
                {y.year}: {y.lessons.length} slide decks
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
