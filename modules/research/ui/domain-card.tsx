import Image from "next/image";
import Link from "next/link";
import { getMedia } from "@/shared/lib/media";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { Panel } from "@/shared/ui/panel";
import type { ResearchArea } from "../domain/research-area.schema";

type Props = { area: ResearchArea; variant?: "cover" | "poster" | "brief" };

/** One domain, in three layouts so a grid never looks like a row of copies. */
export function DomainCard({ area, variant = "cover" }: Props) {
  const { src, alt } = getMedia(area.image);
  const poster = variant === "poster";
  const picture = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
      className="object-cover transition duration-700 group-hover:scale-105"
    />
  );
  const badge = (
    <span className="flex size-11 items-center justify-center rounded-xl bg-accent-fill text-accent-foreground surface transition group-hover:rotate-6">
      <Icon name={area.slug} className="size-5" />
    </span>
  );

  return (
    <Link href={`/research/${area.slug}`} className="group block h-full">
      <Panel
        className={cn(
          "flex h-full min-h-80 flex-col transition-transform duration-300 group-hover:-translate-y-1 group-hover:surface-lift",
          poster && "justify-end",
        )}
      >
        {variant === "cover" && <div className="relative h-44 overflow-hidden">{picture}</div>}
        {poster && (
          <>
            <div className="absolute inset-0 -z-10">{picture}</div>
          </>
        )}
        <div
          className={cn(
            "flex flex-col justify-end gap-3 p-6",
            poster ? "m-3 mt-32 rounded-xl glass" : "flex-1",
          )}
        >
          {badge}
          <h3 className="text-xl display">{area.title}</h3>
          <p className={"text-sm text-muted-foreground"}>{area.summary}</p>
          {variant === "brief" && (
            <ul className="mt-2 space-y-2 pt-4">
              {area.methods.slice(0, 3).map((method) => (
                <li key={method} className="flex items-center gap-2 text-sm">
                  <Icon name="flask" className="size-3.5 text-accent" />
                  {method}
                </li>
              ))}
            </ul>
          )}
          <p className={cn("flex items-center gap-2 text-xs font-medium", "text-muted-foreground")}>
            <Icon name={area.category} className="size-3.5" />
            {area.category}
          </p>
        </div>
      </Panel>
    </Link>
  );
}
