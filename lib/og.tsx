// Shared renderer for the generated social share images (opengraph-image.tsx
// files). Satori only understands flexbox, so every multi-child div sets
// display: flex explicitly. It also can't read woff2 or variable fonts, which
// is why assets/fonts holds static .ttf files (Archivo is the 125% width cut).
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { ImageResponse } from "next/og";
import type { Photo } from "@/lib/types";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Same values as the tokens in app/globals.css.
// The misty blue band color (--color-sand), so link previews match the site.
const MIST = "#ebf0f7";
const INK = "#111a33";
const MUTED = "#536179";
const RULE = "#dbe2ec";
const WARM = "#a84d25";

const PHOTO_WIDTH = 440;

// Every path below starts with a fixed folder so the bundler only traces
// that folder, not the whole project.
const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
const publicFile = (src: string) => readFile(join(process.cwd(), "public", src));

async function dataUri(src: string) {
  const type = extname(src) === ".png" ? "image/png" : "image/jpeg";
  return `data:${type};base64,${(await publicFile(src)).toString("base64")}`;
}

interface OgImageProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** A club photo for the right-hand side. Without one the text spans the card. */
  photo?: Photo;
  /** CSS object-position for the photo crop, e.g. "right" to keep a speaker in frame. */
  photoPosition?: string;
}

export async function renderOgImage({ eyebrow, title, subtitle, photo, photoPosition = "center" }: OgImageProps) {
  const [logoSrc, photoSrc, display, regular, medium, pixel] = await Promise.all([
    dataUri("logo.png"),
    photo ? dataUri(photo.src) : undefined,
    font("ArchivoExpanded-ExtraBold.ttf"),
    font("Inter-Regular.ttf"),
    font("Inter-Medium.ttf"),
    font("Silkscreen-Regular.ttf"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: MIST, color: INK, fontFamily: "Inter" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 60px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> only */}
            <img src={logoSrc} width={52} height={52} alt="" style={{ borderRadius: 9999, backgroundColor: INK }} />
            <span style={{ fontFamily: "Silkscreen", fontSize: 24, letterSpacing: 1 }}>WESTWOOD AI CLUB</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 18px",
                  borderRadius: 9999,
                  border: `1px solid ${RULE}`,
                  backgroundColor: "#ffffff",
                  fontSize: 22,
                  fontWeight: 500,
                  color: MUTED,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: 9999, backgroundColor: WARM }} />
                {eyebrow}
              </div>
            </div>
            <span
              style={{
                fontFamily: "Archivo",
                fontSize: photo ? 54 : 68,
                lineHeight: 1.04,
                letterSpacing: -2,
                marginTop: 24,
              }}
            >
              {title}
            </span>
            <span style={{ fontSize: 27, lineHeight: 1.4, color: MUTED, marginTop: 20 }}>{subtitle}</span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, fontSize: 20, fontWeight: 500 }}>
            {["After school in Room E1307", "Free, no experience needed"].map((fact) => (
              <div
                key={fact}
                style={{ display: "flex", padding: "7px 15px", borderRadius: 9999, border: `1px solid ${RULE}`, backgroundColor: "#ffffff" }}
              >
                {fact}
              </div>
            ))}
          </div>
        </div>

        {photoSrc && (
          // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> only
          <img src={photoSrc} width={PHOTO_WIDTH} height={ogSize.height} alt="" style={{ objectFit: "cover", objectPosition: photoPosition, borderLeft: `1px solid ${RULE}` }} />
        )}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Archivo", data: display, weight: 800, style: "normal" },
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: medium, weight: 500, style: "normal" },
        { name: "Silkscreen", data: pixel, weight: 400, style: "normal" },
      ],
    },
  );
}
