import Link from "next/link";

// What a meeting is actually like, taken from this year's slides (Meetings 3
// to 5): announcements, a short lesson, then something hands-on.
const STEPS = [
  {
    title: "Catch up",
    text: "Announcements first. Usually that's a competition worth signing up for or a guest speaker who's coming in.",
  },
  {
    title: "Learn one idea",
    text: "An officer teaches one idea, like how a neural network learns or how a computer spots a cat in a photo.",
  },
  {
    title: "Try it yourself",
    text: "Then the laptops come out. Some weeks it's a Colab notebook or Teachable Machine. Once it was a game of Hot and Cold to act out reinforcement learning.",
  },
  {
    title: "Build your own",
    text: "Over the year, members build their own projects and form competition teams, then show what they made at a meeting.",
  },
];

export default function MeetingFlow() {
  return (
    <section aria-labelledby="meeting-flow" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <h2 id="meeting-flow" className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          What happens at a meeting
        </h2>
        <p className="max-w-xl text-ink-muted lg:justify-self-end">
          An hour, right after school. Missed a few? Come anyway. The slides from every lesson are on the{" "}
          <Link href="/lessons" className="link">Lessons page</Link>.
        </p>
      </div>
      <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="border-t border-ink/80 pt-6">
            <span aria-hidden="true" className="font-display text-5xl font-bold leading-none tracking-tight text-copper-deep tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
