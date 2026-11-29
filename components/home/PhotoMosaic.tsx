import Image from "next/image";
import type { Photo } from "@/lib/types";

/** One big photo and four small ones, so the gallery has a focal point instead of six equal tiles. */
export default function PhotoMosaic({ photos }: { photos: Photo[] }) {
  const [big, ...small] = photos;
  if (!big) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
      <li className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-lg border border-rule md:row-span-2 md:aspect-auto">
        <Image src={big.src} alt={big.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
      </li>
      {small.slice(0, 4).map((p) => (
        <li key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-rule">
          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 270px, 50vw" className="object-cover" />
        </li>
      ))}
    </ul>
  );
}
