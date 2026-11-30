import Link from "next/link";
import ModelField, { artStats } from "@/components/art/ModelField";

const ART = { dataset: "circle", seed: 21, cols: 30, rows: 22 } as const;
const stats = artStats(ART.dataset, ART.seed, ART.cols, ART.rows);

const WAYS = [
  {
    href: "/lessons",
    label: "Lessons",
    title: "Every meeting's slides since 2019",
    text: "Missed a meeting? Every deck is here, plus the Colab notebooks and a six-step path if you're starting from zero.",
    className: "bg-cornflower sm:col-span-2",
  },
  {
    href: "/events",
    label: "Events",
    title: "Guest speakers",
    text: "People from Arctic Wolf, Dell, IBM, and startups came to tell us how they use AI. Their slides are posted.",
    className: "bg-copper",
  },
  {
    href: "/projects",
    label: "Projects",
    title: "Build your own",
    text: "Train a model or dig into an AI idea, then show it at a meeting. The officers keep a list of topics.",
    className: "border border-ink bg-white",
  },
];

export default function StartHere() {
  return (
    <section aria-labelledby="ways-in" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 id="ways-in" className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Poke around
      </h2>
      <div className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_1.5fr]">
        <Link href="/playground" className="group flex flex-col overflow-hidden rounded-lg bg-night text-white">
          <ModelField {...ART} tone="dark" className="aspect-[30/22] w-full" />
          <div className="p-6">
            <p className="font-mono text-xs text-white/70">Playground</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-white group-hover:underline group-hover:underline-offset-4">
              Train a model in your browser
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Three small labs from our meetings. The picture above is a real {stats.hidden}-neuron network, trained when this
              page was built ({stats.accuracy}% right).
            </p>
          </div>
        </Link>
        <div className="grid gap-4 sm:grid-cols-2">
          {WAYS.map((w) => (
            <Link key={w.href} href={w.href} className={`group flex flex-col justify-between rounded-lg p-6 ${w.className}`}>
              <p className="font-mono text-xs text-ink">{w.label}</p>
              <div className="mt-10">
                <h3 className="text-2xl font-bold tracking-tight text-ink group-hover:underline group-hover:underline-offset-4">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">{w.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
