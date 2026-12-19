import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono, Silkscreen } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import HackathonBanner from "@/components/layout/HackathonBanner";
import { SITE_URL } from "@/lib/site";
import { hackathon, siteLinks } from "@/lib/content";
import { hackathonPhase, shortDate } from "@/lib/hackathon";

// Body text: Inter, plain and easy to read at any size.
const body = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Headings: Archivo with its width axis, set wide and heavy in globals.css
// so titles read like a team poster.
const display = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Small labels, figure captions, and code-ish bits.
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  // Captions only, never the first thing on screen: don't let it compete
  // with the headline and photos for bandwidth.
  preload: false,
});

// The club wordmark and a few big numerals, to match the pixel art.
const pixel = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

// Phones tint their browser bar to match the page, in light and dark mode.
// Same values as --color-paper in app/globals.css.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1526" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Westwood AI Club", template: "%s | Westwood AI Club" },
  description:
    "Westwood High School's student-run AI club in Austin, TX. Meeting slides since 2019, guest talks, and an in-browser machine learning playground.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Westwood AI Club",
    description: "Westwood High School's student-run AI club in Austin, TX.",
    siteName: "Westwood AI Club",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${mono.variable} ${display.variable} ${pixel.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-4 focus-visible:z-[60] focus-visible:px-4 focus-visible:py-2 focus-visible:bg-ink focus-visible:text-paper focus-visible:rounded"
        >
          Skip to content
        </a>
        {hackathon && ["before", "open"].includes(hackathonPhase(hackathon)) && (
          <HackathonBanner
            name={hackathon.name}
            opens={shortDate(hackathon.submissionsOpen)}
            due={shortDate(hackathon.submissionsDue)}
            dueIso={hackathon.submissionsDue}
          />
        )}
        <Nav links={siteLinks().filter((l) => l.primary)} />
        <main id="main" className="flex-1 relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
