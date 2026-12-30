import { getMedia } from "@/shared/lib/media";
import { ExpandSlider } from "@/shared/ui/sliders/expand-slider";
import type { ResearchArea } from "../domain/research-area.schema";

export function RelatedDomains({ areas }: { areas: ResearchArea[] }) {
  return (
    <ExpandSlider
      items={areas.map((area) => ({
        id: area.slug,
        icon: area.slug,
        title: area.title,
        text: area.summary,
        image: getMedia(area.image).src,
        href: `/research/${area.slug}`,
      }))}
    />
  );
}
