import Link from "next/link";
import type { ReactNode } from "react";
import NewTabNote from "@/components/ui/NewTabNote";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
}

const base = "inline-flex h-10 items-center justify-center gap-1.5 rounded-md px-4 text-sm font-medium transition-colors";
// Navy for the main call to action reads calm and clear; copper shows on hover.
const variants = {
  primary: "bg-ink font-semibold text-white hover:bg-copper-deep",
  secondary: "bg-white text-ink shadow-card ring-1 ring-ink/10 hover:ring-ink/30",
};

/** The primary/secondary call-to-action link, styled as a button. */
export default function Button({ href, children, variant = "primary", external = false, className = "" }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <NewTabNote />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
