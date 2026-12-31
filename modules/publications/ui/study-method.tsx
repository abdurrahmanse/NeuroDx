"use client";

import { Watermark } from "@/shared/ui/watermark";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { useRotation } from "@/shared/ui/sliders/use-rotation";

type Step = { icon: string; title: string; text: string };

/** One step at a time on a sliding stage, with the whole path above it. */
export function StudyMethod({ steps }: { steps: Step[] }) {
  const { ref, active, setActive, hold } = useRotation(steps.length, 3500);
  const step = steps[active];
  if (!step) return null;

  return (
    <div ref={ref} {...hold} className="space-y-6">
      <ol className="relative flex justify-between">
        <span aria-hidden className="absolute inset-x-6 top-7 h-1 rounded-full bg-accent/20" />
        <span aria-hidden className="absolute inset-x-6 top-7 h-1">
          <motion.span
            className="block h-full origin-left rounded-full bg-accent"
            animate={{ scaleX: active / (steps.length - 1) }}
          />
        </span>
        {steps.map((item, index) => (
          <li key={item.title} className="relative">
            <button
              type="button"
              aria-label={item.title}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={cn(
                "flex size-14 items-center justify-center rounded-full surface-sm transition duration-300",
                index <= active ? "bg-accent-fill text-accent-foreground" : "bg-card text-accent",
                index === active && "scale-125 ring-4 ring-accent/25",
              )}
            >
              <Icon name={item.icon} className="size-6" />
            </button>
          </li>
        ))}
      </ol>
      <div className="relative min-h-64 overflow-hidden rounded-3xl bg-card surface-lift">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={step.title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-64 flex-col items-center justify-center gap-4 p-8 text-center"
          >
            <Watermark
              mark={`0${active + 1}`}
              className="absolute top-2 left-6 text-9xl display text-accent/10"
            />
            <Icon name={step.icon} className="size-20 text-accent" />
            <h3 className="text-4xl display">{step.title}</h3>
            <p className="max-w-md text-muted-foreground">{step.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
