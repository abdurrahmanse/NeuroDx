"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Which item is showing. Rotates while on screen and not being used. */
export function useRotation(count: number, delay = 6000) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const playing = inView && !held && !reduced && count > 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % count), delay);
    return () => clearTimeout(timer);
  }, [playing, active, count, delay]);

  const hold = {
    onPointerEnter: () => setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };
  /** Move by `by` places, wrapping around the ends. */
  const step = (by: number) => setActive((i) => (i + by + count) % count);
  return { ref, active, setActive, step, playing, hold, delay };
}
