"use client";

import { useHydrated } from "@/lib/useHydrated";

/** Opens the print dialog. Hidden until JavaScript runs, since it can't work without it. */
export default function PrintButton({ label = "Print this flyer" }: { label?: string }) {
  const hydrated = useHydrated();
  if (!hydrated) return null;
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-10 items-center justify-center rounded-md bg-copper px-4 text-sm font-semibold text-ink transition-colors hover:bg-copper-deep hover:text-white"
    >
      {label}
    </button>
  );
}
