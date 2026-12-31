import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { ArrowRight } from "@/shared/ui/arrows";
import { Button } from "@/shared/ui/button";
import { Icon } from "@/shared/ui/icon";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Panel } from "@/shared/ui/panel";
import type { Service } from "../domain/service.schema";
import { ServiceVisual } from "./service-visual";

// Each position has its own shape, so no two neighbouring services look alike.
const layouts = [
  { span: "lg:col-span-4", row: true, visual: true, solid: false },
  { span: "lg:col-span-2", row: false, visual: false, solid: true },
  { span: "lg:col-span-2", row: false, visual: true, solid: false },
  { span: "lg:col-span-2", row: false, visual: true, solid: false },
  { span: "lg:col-span-2", row: false, visual: false, solid: false },
  { span: "lg:col-span-3", row: true, visual: true, solid: false },
  { span: "md:col-span-2 lg:col-span-3", row: true, visual: true, solid: false },
];

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
      {services.map((service, index) => {
        const { span, row, visual, solid } = layouts[index % layouts.length]!;
        return (
          <li key={service.id} id={service.id} className={cn("scroll-mt-24", span)}>
            <Reveal delay={(index % 3) * 0.08} className="h-full">
              <Panel
                className={cn(
                  "group flex h-full flex-col",
                  row && "md:flex-row",
                  solid && "bg-accent-fill text-accent-foreground",
                )}
              >
                {visual && (
                  <div className={cn(row && "grid items-center bg-muted/60 md:w-2/5")}>
                    <ServiceVisual name={service.visual} />
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <Icon
                    name={service.id}
                    className={cn(
                      "transition group-hover:scale-110",
                      visual ? "size-7" : "size-14",
                      !solid && "text-accent",
                    )}
                  />
                  <h3 className="text-xl display">
                    <Link href={`/services/${service.id}`} className="fx-link">
                      {service.title}
                    </Link>
                  </h3>
                  <p className={cn("text-sm", !solid && "text-muted-foreground")}>{service.summary}</p>
                  <ul className={cn("flex-1", row ? "flex flex-wrap content-start gap-2" : "space-y-2")}>
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className={cn(
                          "flex items-center gap-2 text-sm",
                          row && "h-fit rounded-full px-3 py-1.5",
                        )}
                      >
                        <Icon name="check" className={cn("size-3.5", !solid && "text-accent")} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/services/${service.id}`}>
                        View details <ArrowRight />
                      </Link>
                    </Button>
                    <Link
                      href={`/contact?service=${service.id}`}
                      className={cn("fx-link text-sm font-semibold", !solid && "text-accent")}
                    >
                      Request this
                    </Link>
                  </div>
                </div>
              </Panel>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
