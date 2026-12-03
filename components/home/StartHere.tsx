import Link from "next/link";

const WAYS = [
  {
    href: "/lessons",
    title: "Lessons",
    text: "Every meeting's slides since 2019, the Colab notebooks, and a six-step path if you're starting from zero.",
  },
  {
    href: "/playground",
    title: "Playground",
    text: "Four small labs from our meetings. Fit a line, find clusters, train a neural network, and see how chatbots read, right in your browser.",
  },
  {
    href: "/events",
    title: "Guest speakers",
    text: "People from Arctic Wolf, Dell, IBM, and startups came to tell us how they use AI. Their slides are posted.",
  },
  {
    href: "/projects",
    title: "Projects",
    text: "Train a model or dig into an AI idea, then show it at a meeting. The officers keep a list of topics.",
  },
];

/** The main places to go next, as a ruled list rather than another grid of cards. */
export default function StartHere() {
  return (
    <section aria-labelledby="ways-in" className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-24">
      <div>
        <h2 id="ways-in" className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Poke around
        </h2>
        <p className="mt-4 max-w-sm text-ink-muted">Everything the club has made is on this site. If you&apos;re new, start with one of these four.</p>
      </div>
      <ul className="border-t border-ink/80">
        {WAYS.map((w) => (
          <li key={w.href} className="border-b border-rule">
            <Link href={w.href} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 sm:grid-cols-[11rem_1fr_auto]">
              <h3 className="text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent">{w.title}</h3>
              <p className="col-start-1 text-[15px] leading-relaxed text-ink-muted sm:col-start-2 sm:row-start-1">{w.text}</p>
              <span
                aria-hidden="true"
                className="col-start-2 row-span-2 row-start-1 text-2xl text-ink transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:col-start-3 sm:row-span-1"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
