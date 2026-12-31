import { ArrowRight } from "@/shared/ui/arrows";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Icon } from "@/shared/ui/icon";
import { TabSlider } from "@/shared/ui/sliders/tab-slider";
import type { Service } from "../domain/service.schema";
import { ServiceVisual } from "./service-visual";

export function ServiceSlider({ services }: { services: Service[] }) {
  return (
    <TabSlider
      slides={services.map((service) => ({
        id: service.id,
        label: service.title,
        content: (
          <div className="grid md:grid-cols-2">
            <div className="grid items-center bg-muted/60 [&>div]:h-64 [&>div]:border-0 [&>div]:bg-transparent">
              <ServiceVisual name={service.visual} />
            </div>
            <div className="space-y-5 p-8">
              <h3 className="text-2xl display">
                <Link href={`/services/${service.id}`} className="hover:underline">
                  {service.title}
                </Link>
              </h3>
              <p className="text-muted-foreground">{service.summary}</p>
              <ul className="space-y-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <Icon name="check" className="size-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link href={`/services/${service.id}`}>
                    View details <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={`/contact?service=${service.id}`}>Request this</Link>
                </Button>
              </div>
            </div>
          </div>
        ),
      }))}
    />
  );
}
