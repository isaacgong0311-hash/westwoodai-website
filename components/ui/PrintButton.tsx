"use client";

import { buttonClass } from "@/components/ui/buttonStyles";
import { useHydrated } from "@/lib/useHydrated";

/** Opens the print dialog. Hidden until JavaScript runs, since it can't work without it. */
export default function PrintButton({ label = "Print this flyer" }: { label?: string }) {
  const hydrated = useHydrated();
  if (!hydrated) return null;
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={buttonClass("primary", "md")}
    >
      {label}
    </button>
  );
}
