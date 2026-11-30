# Refinement Pass (November 30, 2026)

**Why:** The owner asked for a more aesthetic site and for research on what makes a website look good. The identity pass gave the site character, but it overdid it. It used ten section styles, four font families, saturated copper and blue blocks, pixel art in six places, 41 bordered boxes, and 62 small gray mono labels. The research below says to keep the character and add restraint.

## What the research says (sources in the PR description)

- **Type:**
  - Use two families. Add a third only when it does a job the other two can't (Apple HIG, Google Fonts).
  - Wide or expanded faces work only for short display text. They hurt multi-line headings and phone layouts (Google Fonts glossary).
  - Headings take 1.05 to 1.15 line height and about -0.02em tracking (Butterick).
  - Keep body text to roughly 60 to 65 characters per line.
- **Color:**
  - Use roughly 60/30/10: neutral background, one secondary color, one accent (60-30-10 rule).
  - Use one accent per section. Every extra color competes for attention.
  - Treat dark bands as punctuation, with one or two per page.
- **Surfaces:**
  - Use fewer borders. Separate things with space, a background shade, or a soft two-part shadow (Refactoring UI, Josh Comeau).
  - Use one radius scale.
- **Labels:**
  - "Labels are a last resort" (Refactoring UI).
  - A small gray mono label above every heading is a common tell of a generated-looking site.
- **Photos:**
  - Use one or two aspect ratios and the same treatment on every photo, and drop weak shots (NN/g, BU).
  - Captions are read, so keep them short and real.
- **Motion:**
  - Keep hover feedback to 150 to 200ms with ease-out, animating only transform and opacity (NN/g, web.dev).
  - Under `prefers-reduced-motion`, drop the movement.
- **Signature elements:** A distinctive element works best used once, like Recurse Center's pixel logo. Repeating it everywhere turns it into noise.

## Changes

- [x] **Type:**
  - Archivo for headings at near-normal width: h1 112%, h2 106%, h3 100%. Only the home headline goes to 125%.
  - Inter for body text.
  - JetBrains Mono only for figure captions, dates, and data.
  - Silkscreen only in the wordmark.
  - Meeting numerals switch to Archivo.
- [x] **Color:**
  - Copper is the one accent, for links, buttons, and markers. `--color-accent` becomes copper-deep.
  - Cornflower is used only for data and the chart.
  - Navy is used for the header, the numbers band, and the closing band.
  - The copper closing band becomes navy with a copper button.
  - The pastel peach, blue, and lilac card fills are replaced with white surfaces.
- [x] **Pixel art:** keep the header ribbon, the one hero figure, the chart, and the officer badges. Remove it from page headers, the next-meeting card, the hero headline chip, and the "Poke around" tile.
- [x] **Surfaces:**
  - Cards become white with one soft two-part shadow (`shadow-card`), plus a 2px lift on hover (`lift`, 200ms ease-out, no movement under reduced motion).
  - Images lose their borders.
  - Borders stay on inputs, controls, and plots.
- [x] **Labels:**
  - Page-header eyebrows are gone.
  - Section "count" labels that were only decoration are gone. Counts that are data stay.
  - Hero facts switch to plain text.
- [x] **Layout:** "Poke around" changes from colored tiles to a ruled list.
- [x] **Photos:**
  - One gentle treatment on every club photo (`photo` utility: slightly lower saturation, slightly more contrast).
  - The home mosaic drops the dark, blurry lecture-hall shot and the two low-resolution images.
- [x] **Verify:**
  - lint, typecheck, and build
  - axe at 1280, 768, and 320px
  - JS-off check
  - Lighthouse
  - screenshots
