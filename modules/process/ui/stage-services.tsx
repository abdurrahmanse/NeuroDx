import Link from "next/link";
import { ArrowRight } from "@/shared/ui/arrows";
import { Icon } from "@/shared/ui/icon";
import { IconBadge } from "@/shared/ui/icon-badge";
import { Reveal } from "@/shared/ui/motion/reveal";

type Item = { id: string; title: string; summary: string };

/** The services that include this stage. */
export function StageServices({ services }: { services: Item[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <li key={service.id}>
          <Reveal delay={index * 0.08} className="h-full">
            <Link
              href={`/services/${service.id}`}
              className="group fx-sheen relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl bg-card p-6 surface transition hover:-translate-y-2"
            >
              <IconBadge tone="soft" className="size-14 rounded-2xl transition group-hover:rotate-12">
                <Icon name={service.id} className="size-6" />
              </IconBadge>
              <h3 className="text-xl display">{service.title}</h3>
              <p className="flex-1 text-sm text-muted-foreground">{service.summary}</p>
              <span className="flex items-center gap-2 text-sm text-accent">
                See the service
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
