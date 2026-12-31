"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** A soft ring that follows the pointer and opens up over anything clickable. */
export function CursorTrail() {
  const reduced = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const left = useSpring(x, { stiffness: 1200, damping: 60, mass: 0.2 });
  const top = useSpring(y, { stiffness: 1200, damping: 60, mass: 0.2 });
  const [over, setOver] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setSeen(true);
      setOver(Boolean((event.target as Element).closest?.("a,button,summary,[role=tab]")));
    };
    const leave = () => setSeen(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduced, x, y]);

  if (!seen) return null;
  return (
    <motion.span
      aria-hidden
      style={{ x: left, y: top }}
      className="pointer-events-none fixed top-0 left-0 z-[60]"
    >
      <motion.span
        className="absolute size-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 ring-1 ring-accent/50"
        animate={{ scale: over ? 1.5 : 0.8 }}
      />
    </motion.span>
  );
}
