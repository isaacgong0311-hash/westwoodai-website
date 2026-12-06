import NewTabNote from "@/components/ui/NewTabNote";
import type { FaqItem } from "@/lib/types";

/**
 * Questions that open and close. <details> works without any JavaScript, and
 * screen readers announce it as expandable. The first one starts open.
 */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details key={item.question} open={i === 0} className="group rounded-lg bg-white shadow-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-semibold tracking-tight text-ink [&::-webkit-details-marker]:hidden">
            <span className="font-display">{item.question}</span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper text-xl leading-none text-ink transition-transform group-open:rotate-45"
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
  );
}
