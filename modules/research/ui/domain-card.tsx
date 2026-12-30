import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getMedia } from "@/shared/lib/media";
import type { ResearchArea } from "../domain/research-area.schema";

/** Photograph card; methods slide up on hover or focus. */
export function DomainCard({ area }: { area: ResearchArea }) {
  const { src, alt } = getMedia(area.image);
  return (
    <Link
      href={`/research/${area.slug}`}
      className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden text-white"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="-z-20 object-cover transition duration-700 group-hover:scale-110"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/45 to-transparent transition-colors duration-500 group-hover:via-black/75"
      />
      <ArrowUpRight className="absolute top-4 right-4 size-9 rounded-full border border-white/50 p-2 transition duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-black" />
      <div className="p-5">
        <p className="label text-white/70">{area.category}</p>
        <h3 className="mt-2 display text-2xl">{area.title}</h3>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-3 text-sm text-white/80">{area.summary}</p>
            <p className="pt-3 label text-white/60">{area.methods.join(" · ")}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
