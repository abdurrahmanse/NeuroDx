"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { engagementSteps } from "@/content/services";
import { cn } from "@/shared/lib/cn";
import { roman } from "@/shared/lib/roman";

/** Clickable stepper with a progress line. */
export function EngagementSteps() {
  const [active, setActive] = useState(0);
  const step = engagementSteps[active];
  return (
    <div>
      <ol className="relative grid grid-cols-5">
        <span aria-hidden className="absolute top-6 right-[10%] left-[10%] h-px bg-border" />
        <motion.span
          aria-hidden
          className="absolute top-6 left-[10%] h-px w-[80%] origin-left bg-accent"
          animate={{ scaleX: active / (engagementSteps.length - 1) }}
        />
        {engagementSteps.map((item, index) => (
          <li key={item.title} className="relative flex flex-col items-center gap-3 text-center">
            <button
              type="button"
              aria-pressed={index === active}
              aria-label={item.title}
              onClick={() => setActive(index)}
              className={cn(
                "size-12 rounded-full border bg-background display text-lg italic transition-colors",
                index <= active && "border-accent",
                index === active && "bg-accent text-background",
              )}
            >
              {roman(index)}
            </button>
            <span className="hidden label md:block">{item.title}</span>
          </li>
        ))}
      </ol>
      <div className="mt-10 min-h-48 rounded-2xl border bg-card p-8 text-center sm:p-12" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.title}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
          >
            <p className="display text-3xl sm:text-4xl">{step.title}</p>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">{step.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
