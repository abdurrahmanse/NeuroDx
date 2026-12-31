import { getMedia } from "@/shared/lib/media";
import { ExpandSlider } from "@/shared/ui/sliders/expand-slider";
import type { Service } from "../domain/service.schema";

export function RelatedServices({ services }: { services: Service[] }) {
  return (
    <ExpandSlider
      items={services.map((service) => ({
        id: service.id,
        icon: service.id,
        title: service.title,
        text: service.summary,
        image: getMedia(service.image as Parameters<typeof getMedia>[0]).src,
        href: `/services/${service.id}`,
      }))}
    />
  );
}
