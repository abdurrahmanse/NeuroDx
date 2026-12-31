"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { MotionConfig, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      {/* Smooth scrolling on every page. A higher `lerp` follows the wheel more closely. */}
      {!reduced && <ReactLenis root options={{ anchors: true, lerp: 0.2 }} />}
      {children}
    </MotionConfig>
  );
}
