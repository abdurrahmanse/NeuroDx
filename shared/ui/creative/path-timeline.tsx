"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { cn } from "@/shared/lib/cn";
import { Reveal } from "@/shared/ui/motion/reveal";

/** A zigzag whose centre line draws itself as you scroll. */
export function PathTimeline({ items }: { items: readonly string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <ol ref={ref} className="relative space-y-8">
      <span
        aria-hidden
        className="absolute inset-y-0 left-6 w-1 rounded-full bg-border md:left-1/2 md:-ml-0.5"
      />
      <motion.span
        aria-hidden
        style={{ scaleY }}
        className="absolute inset-y-0 left-6 w-1 origin-top rounded-full bg-accent md:left-1/2 md:-ml-0.5"
      />
      {items.map((item, index) => (
        <li
          key={item}
          className={cn("relative pl-16 md:w-1/2 md:pl-0", index % 2 ? "md:ml-auto md:pl-14" : "md:pr-14")}
        >
          <span
            className={cn(
              "absolute top-1/2 left-1 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-accent-fill text-sm font-semibold text-accent-foreground",
              index % 2 ? "md:-left-[1.375rem]" : "md:-right-[1.375rem] md:left-auto",
            )}
          >
            {index + 1}
          </span>
          <Reveal>
            <p className="rounded-2xl bg-card p-6 text-lg font-medium surface transition hover:-rotate-1">
              {item}
            </p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
