"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

/** Counts up to `value` the first time it scrolls into view. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });

  useEffect(() => {
    if (!seen) return;
    const controls = animate(0, value, {
      duration: 1.4,
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = String(Math.round(n));
      },
    });
    return () => controls.stop();
  }, [seen, value]);

  // The real number is in the HTML, so it is right without JavaScript.
  return <span ref={ref}>{value}</span>;
}
