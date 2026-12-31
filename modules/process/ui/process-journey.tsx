"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Step } from "../domain/to-steps";
import { JourneyCard } from "./journey-card";

/** Scrolling down walks sideways through the stages. Small screens swipe instead. */
export function ProcessJourney({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // From the first card flush left to the last card flush right.
  const x = useTransform(scrollYProgress, (p) => `calc(${-p * 100}% + ${p} * min(100vw - 2.5rem, 72rem))`);
  const pinned = !reduced;

  return (
    <div
      ref={ref}
      style={{ "--travel": `${steps.length * 45}vh` } as React.CSSProperties}
      className={pinned ? "lg:h-(--travel)" : undefined}
    >
      <div className={pinned ? "space-y-6 lg:sticky lg:top-24" : "space-y-6"}>
        <div className={pinned ? "max-lg:overflow-x-auto lg:overflow-hidden" : "overflow-x-auto"}>
          <motion.ol
            style={{ "--x": x } as never}
            className={`flex w-max gap-5 pt-4 pb-14 max-lg:snap-x ${pinned ? "lg:translate-x-(--x)" : ""}`}
          >
            {steps.map((step, index) => (
              <li key={step.id} className="w-[min(80vw,26rem)] shrink-0 snap-center">
                <JourneyCard step={step} number={index + 1} />
              </li>
            ))}
          </motion.ol>
        </div>
        <div aria-hidden className={`h-1.5 rounded-full bg-muted ${pinned ? "max-lg:hidden" : "hidden"}`}>
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full origin-left rounded-full bg-accent"
          />
        </div>
      </div>
    </div>
  );
}
