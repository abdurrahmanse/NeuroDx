import type { Proposal } from "../domain/proposal.schema";
import Image from "next/image";
import { cn } from "@/shared/lib/cn";
import { getMedia } from "@/shared/lib/media";
import { Progress } from "@/shared/ui/sliders/progress";

type Props = {
  proposals: Proposal[];
  active: number;
  playing: boolean;
  delay: number;
  onSelect: (index: number) => void;
};

/** One button per study, with the time left on the current one. */
export function ShowcaseSelector({ proposals, active, playing, delay, onSelect }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {proposals.map((item, index) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={index === active}
          onClick={() => onSelect(index)}
          className={cn(
            "fx-bloom flex items-center gap-4 rounded-2xl bg-card p-4 text-left transition",
            index === active ? "surface-lift" : "text-muted-foreground surface-sm hover:-translate-y-1",
          )}
        >
          <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
            <Image src={getMedia(item.visual.image).src} alt="" fill sizes="56px" className="object-cover" />
          </span>
          <span className="display">{item.title}</span>
          {index === active && (
            <Progress key={`${active}-${playing}`} delay={delay} playing={playing} className="h-1" />
          )}
        </button>
      ))}
    </div>
  );
}
