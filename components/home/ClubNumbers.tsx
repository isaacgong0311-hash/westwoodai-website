import { lessonYears, talks } from "@/lib/content";

const lessons = lessonYears.reduce((n, y) => n + y.lessons.length, 0);
const notebooks = lessonYears.reduce((n, y) => n + y.code.length, 0);

const NUMBERS = [
  { value: lessonYears.length, label: "years of meetings" },
  { value: lessons, label: "lessons with slides online" },
  { value: notebooks, label: "Colab notebooks and datasets" },
  { value: talks.length, label: "guest speakers from industry" },
];

/** A strip of real counts from the data files, right under the hero. */
export default function ClubNumbers() {
  return (
    <section aria-label="The club by the numbers" className="border-b border-rule bg-white">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4">
        {NUMBERS.map((n, i) => (
          <div
            key={n.label}
            className={`flex flex-col-reverse py-7 ${i % 2 === 1 ? "pl-6" : ""} ${i > 0 ? "md:border-l md:border-rule md:pl-8" : ""} ${i % 2 === 1 ? "border-l border-rule md:border-l" : ""}`}
          >
            <dt className="mt-1 text-sm text-ink-muted">{n.label}</dt>
            <dd className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">{n.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
