"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { Progress } from "./progress";
import { useRotation } from "./use-rotation";

type Slide = { id: string; label: string; content: ReactNode };

/** Icon tabs on top, one wide slide underneath. */
export function TabSlider({ slides }: { slides: Slide[] }) {
  const { ref, active, setActive, playing, hold, delay } = useRotation(slides.length);
  const slide = slides[active];
  if (!slide) return null;
  return (
    <div ref={ref} {...hold} className="space-y-5">
      <div className="grid gap-2 sm:grid-cols-3 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {slides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={cn(
              "fx-bloom flex items-center gap-3 rounded-xl bg-card p-4 text-left text-sm font-medium transition lg:flex-col lg:text-center",
              index === active ? "surface-lift" : "text-muted-foreground hover:-translate-y-0.5",
            )}
          >
            <span
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
                index === active ? "bg-accent-fill text-accent-foreground" : "bg-accent-soft text-accent",
              )}
            >
              <Icon name={item.id} className="size-5" />
            </span>
            {item.label}
            {index === active && (
              <motion.span layoutId="tab-glow" className="absolute inset-0 -z-10 bg-accent-soft" />
            )}
            {index === active && playing && <Progress delay={delay} />}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-2xl bg-card surface">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, clipPath: "inset(0 0 0 100%)", scale: 1.04 }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)", scale: 1 }}
            exit={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {slide.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
