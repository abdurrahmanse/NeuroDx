"use client";

import { motion, useScroll } from "motion/react";

/** A ring that fills as the page is read. */
export function ReadingRing() {
  const { scrollYProgress } = useScroll();
  return (
    <svg aria-hidden viewBox="0 0 36 36" className="size-9 -rotate-90 fill-none">
      <circle cx="18" cy="18" r="15" strokeWidth="4" className="stroke-muted" />
      <motion.circle
        cx="18"
        cy="18"
        r="15"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-accent"
        style={{ pathLength: scrollYProgress }}
      />
    </svg>
  );
}
