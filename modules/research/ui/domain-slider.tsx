import { CoverflowSlider } from "@/shared/ui/sliders/coverflow-slider";
import type { ResearchArea } from "../domain/research-area.schema";
import { DomainCard } from "./domain-card";

export function DomainSlider({ areas }: { areas: ResearchArea[] }) {
  return (
    <CoverflowSlider
      slides={areas.map((area) => ({ id: area.slug, content: <DomainCard area={area} variant="poster" /> }))}
    />
  );
}
