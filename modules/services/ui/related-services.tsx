import { getMedia } from "@/shared/lib/media";
import { RevealList } from "@/shared/ui/sliders/reveal-list";
import type { Service } from "../domain/service.schema";

export function RelatedServices({ services }: { services: Service[] }) {
  return (
    <RevealList
      items={services.map((service) => ({
        id: service.id,
        icon: service.id,
        title: service.title,
        text: service.summary,
        image: getMedia(service.image).src,
        href: `/services/${service.id}`,
      }))}
    />
  );
}
