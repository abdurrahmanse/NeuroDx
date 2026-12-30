import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { getMedia } from "@/shared/lib/media";
import type { ResearchArea } from "../domain/research-area.schema";

function Row({ areas, reverse }: { areas: ResearchArea[]; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className={cn(
            "flex min-w-full shrink-0 animate-marquee justify-around gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {areas.map((area) => (
            <li key={area.slug}>
              <Link
                href={`/research/${area.slug}`}
                tabIndex={copy ? -1 : undefined}
                className="flex items-center gap-3 rounded-full border bg-card py-1.5 pr-6 pl-1.5 whitespace-nowrap hover:border-accent"
              >
                <span className="relative size-11 overflow-hidden rounded-full">
                  <Image src={getMedia(area.image).src} alt="" fill sizes="44px" className="object-cover" />
                </span>
                <span className="display text-xl">{area.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Two counter-moving rows of every domain. */
export function DomainTicker({ areas }: { areas: ResearchArea[] }) {
  const half = Math.ceil(areas.length / 2);
  return (
    <div className="space-y-3 border-b py-6">
      <Row areas={areas.slice(0, half)} />
      <Row areas={areas.slice(half)} reverse />
    </div>
  );
}
