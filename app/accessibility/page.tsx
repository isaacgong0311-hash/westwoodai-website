import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How the Westwood AI Club website is built and tested for accessibility, what its known limits are, and how to report a problem.",
};

const EMAIL = "wwhs.aiexploration@gmail.com";

const CHECKS = [
  {
    title: "Keyboard",
    text: "Every link, button, and field works with the keyboard and shows a visible outline when it has focus. A “Skip to content” link comes first on every page, and the header that stays at the top never covers what you're on. The phone menu closes with Escape.",
  },
  {
    title: "Screen readers",
    text: "Pages use real headings, lists, and landmarks. Every control has a name, and links that open a new tab say so. The calendar reads each event's full date and type, and the Playground labs say what changed after you press a button instead of reading every number while they train.",
  },
  {
    title: "Color and text",
    text: "The site follows your device's light or dark setting. Text, buttons, and the borders of text boxes meet the WCAG contrast minimums in both. Links are underlined, and calendar event types have their own shapes as well as colors, so nothing relies on color alone.",
  },
  {
    title: "Zoom and spacing",
    text: "Pages fit a phone screen and browser zoom up to 400 percent without sideways scrolling, and nothing gets cut off if you increase line, letter, or word spacing.",
  },
  {
    title: "Touch and mouse",
    text: "Buttons and links are at least 24 pixels across or spaced apart. Nothing needs dragging or a two-finger gesture, and in the Playground a point is added when your click or tap finishes, so you can slide off to cancel.",
  },
  {
    title: "Without JavaScript",
    text: "Every page works with JavaScript turned off. Buttons that need it stay hidden until they can actually work.",
  },
  {
    title: "Motion",
    text: "Nothing on the site moves on its own. The Playground labs only animate after you press Run or Train, and you can pause them. Buttons shrink slightly when you press them and cards rise a little on hover, and both effects turn off if your device is set to reduce motion.",
  },
  {
    title: "Pictures",
    text: "Photos have text descriptions. Pictures that are only decoration are hidden from screen readers, and the pixel pictures drawn by neural networks are described where they carry meaning.",
  },
];

const TESTS = [
  "axe-core, an automated checker, on every page at desktop, tablet, and phone widths, in light and dark mode.",
  "A script that tabs through every page and checks that focus is always visible and never hidden under the header.",
  "Checks for 24-pixel targets, zoom to 400 percent, and increased text spacing.",
  "Using the Playground with only a keyboard.",
];

const LIMITS = [
  "Meeting slides, notebooks, and docs open in Google Slides, Docs, Drive, and Colab. Those pages belong to Google, and how accessible each file is depends on how it was made. If you can't use one, email us and we'll send it in another format.",
  "The slide viewers (on the home page, each lesson's page, and event pages) and the interest form on the Join page are Google's too, shown inside this site. Each one also has a plain link that opens it in a new tab.",
  "In the neural network lab, the network's guess at each spot is shown as a blue or rust background. A screen reader gets the accuracy and the number of points, but not the shape of the boundary.",
  "The flyer page shows a picture of the printed flyer, so its text is small on a phone. Everything on it is also on the Join and About pages.",
];

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <PageHeader
        title="Accessibility"
        description="Everyone at Westwood should be able to use the club's site. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, which includes WCAG 2.1 AA, the standard the U.S. Justice Department's ADA rule sets for public schools' websites."
      />

      <section aria-labelledby="checks" className="mb-16">
        <h2 id="checks" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          What we do
        </h2>
        <ul className="mt-8 grid gap-x-10 gap-y-6 border-t border-ink/80 pt-6 sm:grid-cols-2">
          {CHECKS.map((c) => (
            <li key={c.title}>
              <h3 className="text-lg font-bold tracking-tight text-ink">{c.title}</h3>
              <p className="mt-1 max-w-prose leading-relaxed text-ink-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tests" className="mb-16">
        <h2 id="tests" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          How we test
        </h2>
        <p className="mt-4 max-w-prose leading-relaxed text-ink-muted">Our last full review, in December 2026, used:</p>
        <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 leading-relaxed text-ink-muted marker:text-copper-deep">
          {TESTS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="mt-4 max-w-prose leading-relaxed text-ink-muted">
          Between reviews, we run axe-core on the pages we change before they go live.
        </p>
      </section>

      <section aria-labelledby="limits" className="mb-16">
        <h2 id="limits" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Known limits
        </h2>
        <ul className="mt-6 max-w-prose list-disc space-y-3 pl-5 leading-relaxed text-ink-muted marker:text-copper-deep">
          {LIMITS.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="report" className="rounded-lg bg-white p-6 shadow-card sm:p-8">
        <h2 id="report" className="text-2xl font-bold tracking-tight text-ink">
          Something not working?
        </h2>
        <p className="mt-2 max-w-prose leading-relaxed text-ink-muted">
          Email{" "}
          <a href={`mailto:${EMAIL}`} className="link">
            {EMAIL}
          </a>{" "}
          with the page and what went wrong, and the webmaster will fix it. If you need something from the site in another
          format, like a slide deck as a document, ask the same way. You can also tell any officer at a meeting.
        </p>
      </section>
    </div>
  );
}
