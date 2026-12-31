"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { ArrowRight } from "./arrows";
import { Icon } from "./icon";
import { Panel } from "./panel";
import { useRotation } from "./sliders/use-rotation";

export type Step = {
  id: string;
  title: string;
  text: string;
  points: readonly string[];
  outcome: string;
  href: string;
};

/** A rail of stage icons with the current stage opened below. */
export function Stepper({ steps }: { steps: Step[] }) {
  const { ref, active, setActive, hold } = useRotation(steps.length);
  const step = steps[active];

  return (
    <div ref={ref} {...hold} className="space-y-8">
      <div className="relative">
        <div aria-hidden className="absolute inset-x-[8%] top-7 h-0.5 bg-border">
          <motion.div
            className="h-full origin-left bg-accent"
            initial={false}
            animate={{ scaleX: active / (steps.length - 1) }}
          />
        </div>
        <ol className="relative grid grid-cols-3 gap-y-6 lg:grid-cols-6">
          {steps.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                aria-current={index === active ? "step" : undefined}
                onClick={() => setActive(index)}
                className="group flex w-full flex-col items-center gap-3 px-1 text-center text-sm font-medium"
              >
                <span
                  className={cn(
                    "flex size-14 items-center justify-center rounded-full bg-card transition group-hover:-translate-y-1",
                    index <= active && "bg-accent-fill text-accent-foreground",
                    index === active && "ring-4 ring-accent/20",
                  )}
                >
                  <Icon name={item.id} className="size-5" />
                </span>
                {item.title}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <Panel className="p-8 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="grid gap-8 md:grid-cols-[1fr_1.2fr]"
          >
            <div className="space-y-4">
              <Icon name={step.id} className="size-12 text-accent" />
              <h3 className="text-2xl display sm:text-3xl">{step.title}</h3>
              <p className="text-lg text-muted-foreground">{step.text}</p>
              <Link
                href={step.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                Open this stage <ArrowRight />
              </Link>
            </div>
            <div className="space-y-3">
              {step.points.map((point) => (
                <p key={point} className="flex items-center gap-3 rounded-lg bg-muted/60 p-4 text-sm">
                  <Icon name="check" className="size-4 shrink-0 text-accent" />
                  {point}
                </p>
              ))}
              <p className="flex items-center gap-3 rounded-lg bg-accent-soft p-4 text-sm font-medium">
                <Icon name="file" className="size-4 shrink-0 text-accent" />
                You get: {step.outcome}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </Panel>
    </div>
  );
}
