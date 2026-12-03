import type { Metadata } from "next";
import Image from "next/image";
import QRCode from "qrcode";
import ModelField from "@/components/art/ModelField";
import PrintButton from "@/components/ui/PrintButton";
import PageHeader from "@/components/ui/PageHeader";
import configData from "@/data/config.json";
import { photos } from "@/lib/content";
import { LINKS, SITE_URL } from "@/lib/site";
import type { SiteConfig } from "@/lib/types";

export const metadata: Metadata = {
  title: "Printable flyer",
  description: "A one-page Westwood AI Club flyer with QR codes for the interest form, Discord, and this website. Prints on letter paper.",
};

const config = configData as SiteConfig;
const group = photos.club.find((p) => p.alt.includes("pose together")) ?? photos.club[0];
const siteHost = new URL(SITE_URL).host;

const CODES = [
  { title: "Join the club", text: "Scan to get meeting emails.", url: LINKS.interestForm, label: "the interest form" },
  { title: "Discord", text: "Say hi and get reminders.", url: LINKS.discord, label: "the club Discord" },
  { title: "Website", text: "Slides from every meeting since 2019.", url: SITE_URL, label: "the club website" },
];

// Drawn on the server, so the page needs no JavaScript and no outside service.
async function qrSvg(url: string) {
  return QRCode.toString(url, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#111a33", light: "#ffffff" } });
}

export default async function FlyerPage() {
  const codes = await Promise.all(CODES.map(async (c) => ({ ...c, svg: await qrSvg(c.url) })));

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 print:p-0">
      {/* Letter paper with a small margin; only applies while printing this page. */}
      <style>{`@page { size: letter; margin: 0.4in; }`}</style>

      <div className="print:hidden">
        <PageHeader
          title="Printable flyer"
          description="One page for the club fair, classroom doors, and the library board. It prints on letter paper, and the QR codes go to the interest form, the Discord, and this website."
        />
        <div className="-mt-6 mb-10 flex flex-wrap items-center gap-4">
          <PrintButton />
          <p className="text-sm text-ink-muted">Or press Ctrl+P (Cmd+P on a Mac). Turn on &ldquo;Background graphics&rdquo; for the colors.</p>
        </div>
      </div>

      {/* The sheet is drawn at real size (8.5 by 11 inches) and zoomed down to fit smaller screens. */}
      <div className="flex justify-center">
        <article
          aria-label="Flyer preview"
          className="scheme-light flex h-[11in] w-[8.5in] shrink-0 flex-col bg-white p-[0.55in] text-ink shadow-card [print-color-adjust:exact] [zoom:0.34] min-[420px]:[zoom:0.45] sm:[zoom:0.68] md:[zoom:0.8] lg:[zoom:1] print:h-[10.2in] print:w-[7.7in] print:p-0 print:shadow-none print:[zoom:1]"
        >
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="" width={44} height={44} className="rounded-full" />
            <span className="font-pixel text-lg uppercase tracking-wide">Westwood AI Club</span>
          </div>

          <p className="display-wide mt-6 font-display text-[58px] font-bold leading-[1.02] tracking-tight">
            Hey! We&apos;re Westwood&apos;s AI club.
          </p>

          <div className="relative mt-6 h-[3.1in] overflow-hidden rounded-lg">
            <Image src={group.src} alt={group.alt} fill sizes="740px" className="photo object-cover object-[50%_35%]" />
          </div>

          <p className="mt-6 text-[19px] leading-relaxed">
            We meet after school to figure out how AI works: short lessons, hands-on notebooks, guest speakers from
            industry, and competitions. You don&apos;t need to know how to code, and it&apos;s free.
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-6 border-y border-ink/80 py-4">
            <div>
              <dt className="text-xs font-semibold text-copper-deep">When</dt>
              <dd className="mt-1 text-[15px] font-medium leading-snug">Mondays or Wednesdays, {config.nextMeeting.time} to 5:30 PM</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-copper-deep">Where</dt>
              <dd className="mt-1 text-[15px] font-medium leading-snug">
                Room {config.nextMeeting.room}, {config.nextMeeting.teacher}&apos;s room
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-copper-deep">Who</dt>
              <dd className="mt-1 text-[15px] font-medium leading-snug">Any Westwood student. No experience needed.</dd>
            </div>
          </dl>

          <ul className="mt-auto grid grid-cols-3 gap-6 pt-6">
            {codes.map((c) => (
              <li key={c.title}>
                <span
                  role="img"
                  aria-label={`QR code for ${c.label}`}
                  className="block h-[1.3in] w-[1.3in] [&>svg]:h-full [&>svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: c.svg }}
                />
                <p className="mt-3 font-display text-lg font-bold tracking-tight">{c.title}</p>
                <p className="text-[13px] leading-snug text-ink-muted">{c.text}</p>
                {c.url === SITE_URL && <p className="mt-1 font-mono text-[11px]">{siteHost}</p>}
              </li>
            ))}
          </ul>

          <ModelField dataset="spiral" seed={11} cols={120} rows={2} tone="dark" showPoints={false} className="mt-6 h-3 w-full rounded-sm" />
        </article>
      </div>
    </div>
  );
}
