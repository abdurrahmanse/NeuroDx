import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import type { services } from "@/content/services";
import { ArrowPill } from "@/shared/ui/arrow-pill";

type Props = { service: (typeof services)[number]; number: number };

export function CapabilityDetail({ service, number }: Props) {
  return (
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
          <p className="gradient-text text-6xl display">0{number}</p>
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
  );
}
