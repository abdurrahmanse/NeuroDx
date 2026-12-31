"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { services } from "@/content/services";
import { cn } from "@/shared/lib/cn";
import { ArrowPill } from "@/shared/ui/arrow-pill";
import { Icon } from "@/shared/ui/icon";
import { useRotation } from "@/shared/ui/sliders/use-rotation";

/** A point on the ring, in percent of the square. */
const at = (index: number) => {
  const angle = (index / services.length) * Math.PI * 2 - Math.PI / 2;
  return { x: 50 + Math.cos(angle) * 41, y: 50 + Math.sin(angle) * 41 };
};

/** Everything the team does, as a wheel around one hub that turns through them. */
export function CapabilityMap() {
  const { ref, active, setActive, hold } = useRotation(services.length, 3500);
  const service = services[active];

  return (
    <div ref={ref} {...hold} className="grid items-center gap-10 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-lg">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
          <circle
            cx="50"
            cy="50"
            r="41"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.25"
            strokeDasharray="1 2"
          />
          {services.map((item, index) => (
            <motion.line
              key={item.id}
              x1="50"
              y1="50"
              x2={at(index).x}
              y2={at(index).y}
              stroke="var(--accent)"
              strokeWidth={index === active ? 1.2 : 0.3}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            />
          ))}
        </svg>
        <span className="absolute top-1/2 left-1/2 flex size-28 -translate-1/2 items-center justify-center rounded-full bg-primary text-center text-lg display text-primary-foreground surface-lift">
          NeuroDx
        </span>
        {services.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-label={item.title}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            onPointerEnter={() => setActive(index)}
            style={{ left: `${at(index).x}%`, top: `${at(index).y}%` }}
            className={cn(
              "absolute flex size-14 -translate-1/2 items-center justify-center rounded-full surface-lift transition duration-300 sm:size-16",
              index === active ? "scale-125 bg-accent-fill text-accent-foreground" : "bg-card text-accent",
            )}
          >
            <Icon name={item.id} className="size-6" />
          </button>
        ))}
      </div>
      <div className="min-h-64">
        <AnimatePresence mode="wait">
          <motion.div
            key={service.id}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
          >
            <p className="gradient-text text-6xl display">0{active + 1}</p>
            <h3 className="text-3xl display">{service.title}</h3>
            <p className="text-lg text-muted-foreground">{service.summary}</p>
            <ul className="flex flex-wrap gap-2">
              {service.deliverables.map((item) => (
                <li key={item} className="rounded-full bg-card px-4 py-2 text-sm surface-sm">
                  {item}
                </li>
              ))}
            </ul>
            <Link href={`/services/${service.id}`} className="group inline-block rounded-full">
              <ArrowPill>View details</ArrowPill>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
