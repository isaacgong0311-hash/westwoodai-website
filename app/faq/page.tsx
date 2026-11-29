import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import { faq } from "@/lib/content";
import { LINKS } from "@/lib/site";
import NewTabNote from "@/components/ui/NewTabNote";

export const metadata: Metadata = {
  title: "FAQ",
  description: "How to join the Westwood AI Club, what you need to know beforehand (nothing), and why we use Python and Google Colab.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <PageHeader
        tone="peach"
        eyebrow="FAQ"
        title="Questions people ask before their first meeting"
        description="The short answer to most of these: yes, you can join, and no, you don't need to know how to code yet."
      />
      <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
        {/* <details> opens and closes without any JavaScript, and screen readers announce it as expandable. */}
        <div className="space-y-3">
          {faq.map((item, i) => (
            <details
              key={item.question}
              open={i === 0}
              className="group rounded-lg border border-rule bg-white open:border-ink/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-semibold tracking-tight text-ink [&::-webkit-details-marker]:hidden">
                <span className="font-display">{item.question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-peach-soft text-xl leading-none text-ink transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="px-5 pb-5 text-[15px] leading-relaxed text-ink-muted">
                {item.answer}
                {item.link && (
                  <>
                    {" "}
                    <a
                      href={item.link.href}
                      {...(item.link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      className="link"
                    >
                      {item.link.label}
                      {item.link.href.startsWith("http") && <NewTabNote />}
                    </a>
                  </>
                )}
              </div>
            </details>
          ))}
        </div>
        <aside className="self-start rounded-lg border border-rule bg-blue-soft p-6 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold tracking-tight text-ink">Ready to come to one?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            Fill out the interest form to get meeting reminders, then just show up to Room E1307. If you want a feel for what we
            cover first, try the <Link href="/playground" className="link">playground</Link>.
          </p>
          <Button href={LINKS.interestForm} external className="mt-5 w-full">
            Join the club
          </Button>
          <Link href="/calendar" className="mt-3 block text-center text-sm link">
            See the calendar
          </Link>
        </aside>
      </div>
    </div>
  );
}
