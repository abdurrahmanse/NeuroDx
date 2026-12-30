"use client";

import { SliderControls } from "@/shared/ui/media/slider-controls";
import { useSlider } from "@/shared/ui/media/use-slider";
import type { ResearchArea } from "../domain/research-area.schema";
import { DomainCard } from "./domain-card";

export function RelatedSlider({ areas }: { areas: ResearchArea[] }) {
  const { viewport, ...slider } = useSlider({ delay: 3500 });
  return (
    <div className="space-y-6">
      <div ref={viewport} className="overflow-hidden">
        <ul className="-ml-4 flex">
          {areas.map((area) => (
            <li key={area.slug} className="min-w-0 shrink-0 grow-0 basis-4/5 pl-4 sm:basis-2/5 lg:basis-1/4">
              <DomainCard area={area} />
            </li>
          ))}
        </ul>
      </div>
      <SliderControls previous={slider.previous} next={slider.next} />
    </div>
  );
}
