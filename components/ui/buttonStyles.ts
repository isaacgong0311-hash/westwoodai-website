import { cn } from "@/lib/cn";

// One look for every button and button-styled link on the site.
//
// - Capsule shape, 44px tall by default: Apple's minimum touch target and the
//   WCAG 2.2 AAA target size. The small size (36px) is for the header and the
//   Playground controls, where space is tight.
// - The main button is navy with a hairline of light along its top edge; the
//   secondary one is white with a thin outline. Hover only shifts the color.
// - Pressing shrinks the button to 97% for a moment, so a click feels
//   answered. That press is the only movement, and it's off under reduced
//   motion. `scale` and `translate` are separate CSS properties, so the press
//   and the arrow nudge never cancel each other out.

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "sm";

const base =
  "group/button inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-[-0.005em] transition-[background-color,box-shadow,color,scale] duration-150 ease-out active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none motion-reduce:active:scale-100";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(17_26_51/0.22)] hover:bg-ink-soft",
  secondary: "bg-white text-ink shadow-[0_1px_2px_rgb(17_26_51/0.06)] ring-1 ring-inset ring-ink/15 hover:ring-ink/35",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-[15px]",
  sm: "h-9 px-4 text-sm",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Toggle chips for filters and sorting: 32px capsules, navy when on. */
export function chipClass(pressed: boolean, className?: string) {
  return cn(
    "inline-flex h-8 items-center rounded-full px-3 text-[13px] transition-[background-color,box-shadow,color,scale] duration-150 ease-out active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100",
    pressed
      ? "bg-ink font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]"
      : "bg-white text-ink-muted ring-1 ring-inset ring-ink/15 hover:text-ink hover:ring-ink/35",
    className,
  );
}
