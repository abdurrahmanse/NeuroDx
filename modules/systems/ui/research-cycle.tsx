"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { roman } from "@/shared/lib/roman";
import { polar } from "../domain/geometry";
import type { CycleStage } from "../domain/types";

const C = 200;
const R = 150;

/** The research process as a loop. It advances by itself until the reader takes over. */
export function ResearchCycle({ stages }: { stages: CycleStage[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const step = 360 / stages.length;

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % stages.length), 3200);
    return () => clearInterval(timer);
  }, [paused, reduced, stages.length]);

  const stage = stages[active];
  return (
    <div
      className="@container relative mx-auto aspect-square w-full max-w-lg"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <svg viewBox="0 0 400 400" aria-hidden className="absolute inset-0 size-full">
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--border)" />
        <circle cx={C} cy={C} r={R + 34} fill="none" stroke="var(--border)" strokeDasharray="1 7" />
        <motion.circle
          cx={C}
          cy={C}
          r={R}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          pathLength={1}
          strokeDasharray={`${1 / stages.length} 1`}
          animate={{ rotate: -90 + active * step - step }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          style={{ transformBox: "view-box", transformOrigin: "center" }}
        />
        <circle r="3" fill="var(--accent)" className="motion-reduce:hidden">
          <animateMotion dur="12s" repeatCount="indefinite" path={`M${C},${C - R}a${R},${R} 0 1 1 -0.1,0`} />
        </circle>
      </svg>

      {stages.map((item, index) => {
        const { x, y } = polar(-90 + index * step, C, C, R);
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.title}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            onFocus={() => setActive(index)}
            style={{ left: `${x / 4}%`, top: `${y / 4}%` }}
            className={cn(
              "absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-background font-serif italic transition-colors",
              index === active ? "border-accent bg-accent text-background" : "hover:border-foreground",
            )}
          >
            {roman(index)}
          </button>
        );
      })}

      <div
        className="absolute inset-[23%] flex flex-col items-center justify-center text-center"
        aria-live="polite"
      >
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <p className="display text-[6.2cqw]">{stage.title}</p>
          <p className="hidden text-[2.9cqw] text-muted-foreground @sm:block">{stage.summary}</p>
          <p className="hidden label text-accent @sm:block">{stage.output}</p>
        </motion.div>
      </div>
    </div>
  );
}
