import Link from "next/link";
import type { ReactNode } from "react";
import NewTabNote from "@/components/ui/NewTabNote";
import { buttonClass, type ButtonSize, type ButtonVariant } from "@/components/ui/buttonStyles";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  /**
   * A small arrow after the label. "arrow" points forward and suits a next
   * step on this site, like "Join the club". "external" points up and out, and
   * is the default for links that open a new tab, so people can see they're
   * leaving before they click.
   */
  icon?: "arrow" | "external" | "none";
  className?: string;
}

/** The arrow icons buttons use. Always visible, so touch screens get the cue too; it only nudges on hover. */
export function ButtonIcon({ kind }: { kind: "arrow" | "external" }) {
  const nudge =
    kind === "arrow"
      ? "group-hover/button:translate-x-0.5"
      : "group-hover/button:translate-x-px group-hover/button:-translate-y-px";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`-mr-0.5 h-3.5 w-3.5 shrink-0 transition-[translate] duration-200 ease-out motion-reduce:transition-none motion-reduce:group-hover/button:translate-none ${nudge}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "arrow" ? <path d="M3 8h10M9 4l4 4-4 4" /> : <path d="M5 11 11 5M6.5 5H11v4.5" />}
    </svg>
  );
}

/** The primary/secondary call-to-action link, styled as a button. */
export default function Button({ href, children, variant = "primary", size = "md", external = false, icon, className }: ButtonProps) {
  const classes = buttonClass(variant, size, className);
  const kind = icon ?? (external ? "external" : "none");
  const content = (
    <>
      {children}
      {kind !== "none" && <ButtonIcon kind={kind} />}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
        <NewTabNote />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
