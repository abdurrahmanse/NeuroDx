"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";

type Stage = { id: string; title: string; output: string };

/** A live view of a project moving through the six stages. Illustrative. */
export function ResearchConsole({ stages }: { stages: Stage[] }) {
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(2);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setCurrent((i) => (i + 1) % (stages.length + 1)), 2400);
    return () => clearInterval(timer);
  }, [reduced, stages.length]);

  return (
    <figure className="overflow-hidden rounded-2xl bg-card surface-lift">
      <figcaption className="flex items-center justify-between bg-muted/60 px-5 py-3">
        <span className="text-sm font-semibold">How a project moves</span>
        <span className="text-xs text-muted-foreground">
          {current} of {stages.length} complete
        </span>
      </figcaption>
      <div className="h-1 bg-border">
        <motion.div
          className="h-full origin-left bg-accent"
          initial={false}
          animate={{ scaleX: current / stages.length }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <ol className="space-y-1 p-3">
        {stages.map((stage, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={stage.id}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-3 transition-colors",
                active && "bg-accent-soft",
              )}
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs",
                  done && "bg-accent-fill text-accent-foreground",
                  active && "text-accent",
                )}
              >
                <Icon
                  name={done ? "check" : stage.id}
                  className={cn("size-3.5", active && "animate-pulse")}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{stage.title}</span>
                <span className="block truncate text-xs text-muted-foreground">{stage.output}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
