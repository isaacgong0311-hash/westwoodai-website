import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How the Westwood AI Club website is built and tested for accessibility, what its known limits are, and how to report a problem.",
};

const EMAIL = "wwhs.aiexploration@gmail.com";

const CHECKS = [
  {
    title: "Automated checks",
    text: "We test pages with axe-core, an automated accessibility checker, at desktop, tablet, and phone widths, in both light and dark mode, whenever we change them.",
  },
  {
    title: "Keyboard",
    text: "Every link and control can be reached with the Tab key and shows a visible outline when it has focus. A “Skip to content” link is the first thing on every page.",
  },
  {
    title: "Color and text",
    text: "The site follows your device's light or dark setting. Text and buttons meet the WCAG contrast minimums in both, and links are underlined, so they don't rely on color alone.",
  },
  {
    title: "Without JavaScript",
    text: "Every page works with JavaScript turned off. Buttons that need it stay hidden until they can actually work.",
  },
  {
    title: "Motion",
    text: "Nothing on the site moves on its own. Buttons shrink slightly when you press them and cards rise a little on hover, and both effects turn off if your device is set to reduce motion.",
  },
  {
    title: "Pictures",
    text: "Photos have text descriptions. Pictures that are only decoration are hidden from screen readers, and the pixel pictures drawn by neural networks are described where they carry meaning.",
  },
];

const LIMITS = [
  "Meeting slides, notebooks, and docs open in Google Slides, Docs, Drive, and Colab. Those pages belong to Google, and how accessible each file is depends on how it was made. If you can't use one, email us and we'll send it in another format.",
  "The slide viewers (on the home page, each lesson's page, and event pages) and the interest form on the Join page are Google's too, shown inside this site. Each one also has a plain link that opens it in a new tab.",
  "The Playground labs are visual. Each one shows its numbers as text next to the picture, but some actions, like adding points to a plot, need a mouse or a touch screen.",
];

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <PageHeader
        title="Accessibility"
        description="Everyone at Westwood should be able to use the club's site. We aim for the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA."
      />

      <section aria-labelledby="checks" className="mb-16">
        <h2 id="checks" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          How we check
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
          with the page and what went wrong, and the webmaster will fix it. You can also tell any officer at a meeting.
        </p>
      </section>
    </div>
  );
}
