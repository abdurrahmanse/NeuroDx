import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Reveal } from "@/shared/ui/motion/reveal";
import { IndexLabel } from "@/shared/ui/index-label";
import type { Service } from "../domain/service.schema";
import { ServiceVisual } from "./service-visual";

/** Alternating detail rows for the services page. */
export function ServiceList({ services }: { services: Service[] }) {
  return (
    <ul>
      {services.map((service, index) => (
        <li key={service.id} id={service.id} className="group scroll-mt-24 border-t py-14 last:border-b">
          <Reveal className="grid items-center gap-10 md:grid-cols-2">
            <div className={cn("rounded-2xl border bg-card p-6", index % 2 && "md:order-2")}>
              <ServiceVisual name={service.visual} />
            </div>
            <div className="space-y-5">
              <IndexLabel index={index} />
              <h2 className="display text-4xl sm:text-5xl">{service.title}</h2>
              <p className="max-w-md text-muted-foreground">{service.summary}</p>
              <ul className="space-y-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="size-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline">
                <Link href={`/contact?service=${service.id}`}>
                  Request this <ArrowRight />
                </Link>
              </Button>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
