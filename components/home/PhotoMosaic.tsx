import Image from "next/image";
import type { Photo } from "@/lib/types";

// "Students sit in a lecture hall for an AI Club presentation." becomes
// "students sit in a lecture hall for an AI Club presentation", which reads
// as a figure caption.
const caption = (alt: string) => alt.charAt(0).toLowerCase() + alt.slice(1).replace(/\.$/, "");

/**
 * One big photo and four small ones, each with a "fig." caption like the
 * figures in a lab notebook. The caption is the description, so the image
 * itself has empty alt text and nothing is read twice.
 */
export default function PhotoMosaic({ photos, startAt = 1 }: { photos: Photo[]; startAt?: number }) {
  const [big, ...small] = photos;
  if (!big) return null;
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4">
      {[big, ...small.slice(0, 4)].map((p, i) => (
        <li key={p.src} className={i === 0 ? "col-span-2 md:row-span-2" : ""}>
          <figure className="flex h-full flex-col">
            <div className={`relative overflow-hidden rounded-lg border border-rule ${i === 0 ? "aspect-[4/3] md:aspect-auto md:flex-1" : "aspect-[4/3]"}`}>
              <Image
                src={p.src}
                alt=""
                fill
                sizes={i === 0 ? "(min-width: 768px) 560px, 100vw" : "(min-width: 768px) 270px, 50vw"}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 font-mono text-xs leading-snug text-ink-muted">
              fig. {startAt + i}, {caption(p.alt)}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
