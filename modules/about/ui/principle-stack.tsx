"use client";

import { motion } from "motion/react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";

type Principle = { title: string; text: string; icon: string };

/** Each principle slides in from a side and stacks over the last one as you scroll. */
export function PrincipleStack({ principles }: { principles: Principle[] }) {
  return (
    <ol className="mx-auto max-w-4xl space-y-8">
      {principles.map((principle, index) => (
        <li key={principle.title} className="sticky" style={{ top: `${6 + index * 1.25}rem` }}>
          <motion.div
            initial={{ opacity: 0, x: index % 2 ? 120 : -120, rotate: index % 2 ? 3 : -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 90, damping: 18 }}
            className={cn(
              "flex min-h-52 flex-col gap-6 rounded-3xl p-8 surface-lift sm:flex-row sm:items-center sm:p-10",
              index % 2 ? "bg-primary text-primary-foreground sm:flex-row-reverse sm:text-right" : "bg-card",
            )}
          >
            <span className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-accent-fill text-accent-foreground">
              <Icon name={principle.icon} className="size-9" />
            </span>
            <span className="flex-1 space-y-2">
              <h3 className="text-3xl display">{principle.title}</h3>
              <p className="text-lg opacity-80">{principle.text}</p>
            </span>
            <span aria-hidden className="text-7xl display opacity-15">
              0{index + 1}
            </span>
          </motion.div>
        </li>
      ))}
    </ol>
  );
}
