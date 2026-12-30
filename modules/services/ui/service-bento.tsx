import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { Reveal } from "@/shared/ui/motion/reveal";
import type { Service } from "../domain/service.schema";
import { ServiceVisual } from "./service-visual";

/** Uneven tile grid: wide and narrow tiles alternate. */
const spans = [
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
];

export function ServiceBento({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {services.map((service, index) => (
        <li key={service.id} className={cn(spans[index % spans.length])}>
          <Reveal delay={(index % 2) * 0.1} className="h-full">
            <Link
              href={`/services#${service.id}`}
              className="group flex h-full flex-col rounded-2xl border bg-card p-3 transition-all duration-500 hover:-translate-y-1 hover:border-accent"
            >
              <ServiceVisual name={service.visual} />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="display text-3xl">{service.title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{service.summary}</p>
                <span className="mt-5 flex items-center gap-2 label text-accent">
                  Details <ArrowRight className="size-4 transition-transform group-hover:translate-x-2" />
                </span>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
