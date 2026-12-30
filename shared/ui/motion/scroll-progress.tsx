"use client";

import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
